// Import explicitly reviewed captures without changing archived assets.
// node import-captures.mjs --review /absolute/path/to/review/manifest.json
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { parseArgs } from 'node:util';
import { runInNewContext } from 'node:vm';
const { values } = parseArgs({ options: { review: { type: 'string' } } });
if (!values.review) throw new Error('--review is required');
const root = dirname(fileURLToPath(import.meta.url));
const review = JSON.parse(readFileSync(values.review));
if (review.schemaVersion !== 1 || !/^[a-f0-9]{40}$/.test(review.sourceHead)) throw new Error('Invalid capture review');
if (review.sourceFreshness?.fresh === false) throw new Error('Review source is stale');
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const statePath = join(root, 'capture-assets.json');
const assets = existsSync(statePath) ? JSON.parse(readFileSync(statePath)) : {};
let imported = 0;
for (const row of review.rows) {
  if (row.status !== 'accepted') continue;
  const image = row.current;
  if (!image || image.visualReviewStatus !== 'reviewed' || image.sourceHead !== review.sourceHead || !/^[a-zA-Z0-9_-]+$/.test(row.id)) throw new Error(`Invalid accepted image ${row.id}`);
  if (image.appSourcePatchHash != null && !/^[a-f0-9]{64}$/.test(image.appSourcePatchHash)) throw new Error(`Invalid source patch for ${row.id}`);
  if (image.url !== `images/${row.id}.png`) throw new Error(`Invalid image URL ${row.id}`);
  const sourcePath = join(dirname(values.review), image.url);
  const bytes = readFileSync(sourcePath);
  if (hash(bytes) !== image.sha256) throw new Error(`Capture changed after review: ${row.id}`);
  const file = `img/captures/${image.sourceHead.slice(0, 9)}/${row.id}-${image.sha256.slice(0, 12)}.webp`;
  const target = join(root, file);
  mkdirSync(dirname(target), { recursive: true });
  if (!existsSync(target)) execFileSync('cwebp', ['-quiet', '-q', '88', sourcePath, '-o', target]);
  // Derive the small grid image from the reviewed PNG, never from the compressed full screen.
  const thumbnail = file.replace('.webp', '-516.webp');
  const preview = join(root, thumbnail);
  if (!existsSync(preview)) execFileSync('cwebp', ['-quiet', '-q', '86', '-resize', '516', '0', sourcePath, '-o', preview]);
  assets[row.id] = { file, thumbnail, thumbnailSha256: hash(readFileSync(preview)), sourceHead: image.sourceHead,
    ...(image.appSourcePatchHash ? { appSourcePatchHash: image.appSourcePatchHash } : {}),
    ...(image.localWorkingChanges === true ? { localWorkingChanges: true } : {}),
    stage: image.stage, actor: image.actorAlias,
    capturedAt: image.capturedAt, evidenceLevel: image.evidenceLevel, originalSha256: image.sha256,
    sha256: hash(readFileSync(target)), profile: review.profile, review: 'accepted' };
  imported++;
}
writeFileSync(statePath, JSON.stringify(assets, null, 2) + '\n');
// Keep full review metadata in JSON. The initial page only needs image paths and labels.
const display = Object.fromEntries(Object.entries(assets).map(([id, { file, thumbnail, sourceHead, profile }]) =>
  [id, { file, thumbnail, sourceHead, profile }]));
writeFileSync(join(root, 'capture-assets.js'), 'const CAPTURE_ASSETS = ' + JSON.stringify(display) + ';\n');
console.log(`Imported ${imported} reviewed captures from ${review.sourceHead.slice(0, 9)}`);

const html = readFileSync(join(root, 'index.html'), 'utf8');
const start = html.indexOf('const CHAPTERS = ');
const end = html.indexOf('\n];', start);
if (start < 0 || end < 0) throw new Error('Missing chapter inventory');
const chapters = runInNewContext(html.slice(start + 'const CHAPTERS = '.length, end + 2));
const previous = JSON.parse(readFileSync(join(root, 'current-captures.json')));
const manifest = { appearance: previous.appearance, data: previous.data };
manifest.screens = chapters.flatMap(chapter => chapter.shots.map(([id, title]) => {
  const capture = assets[id];
  const file = capture?.file ?? `img/oct26/${id}.webp`;
  const sha256 = hash(readFileSync(join(root, file)));
  if (capture && sha256 !== capture.sha256) throw new Error(`Published capture changed: ${id}`);
  return { n: 0, chapter: chapter.title, person: capture?.actor ?? chapter.person,
    title, file, source: `${id}.png`,
    status: !capture ? 'earlier-reference'
      : capture.profile?.startsWith('email-') ? 'reviewed-email-capture'
      : capture.profile?.split('-').includes('web') ? 'reviewed-web-capture' : 'reviewed-native-capture',
    ...(capture ? { capture } : {}), sha256 };
}));
manifest.screens.forEach((row, index) => row.n = index + 1);
manifest.count = manifest.screens.length;
const dates = manifest.screens.map(row => row.capture?.capturedAt).filter(Boolean);
manifest.capturedOn = dates.sort().at(-1)?.slice(0, 10) ?? previous.capturedOn;
manifest.appBase = 'The screens come from separate local player journeys. Each entry identifies its source and review status.';
manifest.freshReplacements = manifest.screens.filter(row => row.capture).length;
manifest.reviewedNativeCaptures = manifest.screens.filter(row => row.status === 'reviewed-native-capture').length;
manifest.reviewedEmailCaptures = manifest.screens.filter(row => row.status === 'reviewed-email-capture').length;
manifest.reviewedWebCaptures = manifest.screens.filter(row => row.status === 'reviewed-web-capture').length;
manifest.chapterCount = chapters.length;
// Use the captures in the published chapters, excluding assets kept for archives.
manifest.refreshSummary = {
  targetSourceHead: review.sourceHead,
  acceptedOnTarget: manifest.screens.filter(row => row.capture?.sourceHead === review.sourceHead).length,
  total: manifest.count,
  localWorkingChanges: manifest.screens.some(row => row.capture?.localWorkingChanges || row.capture?.appSourcePatchHash),
};
writeFileSync(join(root, 'current-captures.json'), JSON.stringify(manifest, null, 1) + '\n');
