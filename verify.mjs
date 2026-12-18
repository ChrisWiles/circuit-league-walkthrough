/** Validate the published tour without network access or extra dependencies. */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = file => readFileSync(new URL(file, import.meta.url));
const text = file => read(file).toString('utf8');
const json = file => JSON.parse(text(file));
const digest = file => createHash('sha256').update(read(file)).digest('hex');
const html = text('index.html');
const manifest = json('current-captures.json');
const assets = json('capture-assets.json');
const display = JSON.parse(text('capture-assets.js').trim().slice('const CAPTURE_ASSETS = '.length, -1));
const source = html.match(/const CURRENT_HEAD = '([0-9a-f]{40})'/)?.[1];
assert.ok(source, 'Missing app commit');
assert.equal(manifest.refreshSummary.targetSourceHead, source);

// The generator and the browser use the same inline chapter list.
const inventory = (content, name, end) => {
  const prefix = 'const ' + name + ' = ';
  const start = content.indexOf(prefix);
  const stop = content.indexOf(end, start);
  assert.ok(start >= 0 && stop > start, name);
  return runInNewContext(content.slice(start + prefix.length, stop + end.length), {}, { timeout: 1000 });
};
const chapters = inventory(html, 'CHAPTERS', '\n];');
const aliases = inventory(html, 'UPDATED_SHOTS', '\n]);');
const retired = inventory(html, 'DEC17_SHOTS', '\n]);');
const ids = new Set();
const sections = new Set();
let count = 0;
let current = 0;
for (const { id, title, shots } of chapters) {
  assert.ok(shots.length && !sections.has(id), id);
  sections.add(id);
  for (const [key, label, caption] of shots) {
    assert.ok(label && caption && !ids.has(key), key);
    ids.add(key);
    const asset = assets[key];
    const entry = manifest.screens[count++];
    assert.equal(entry.n, count);
    assert.equal(entry.chapter, title);
    assert.equal(entry.title, label);
    assert.equal(entry.source, key + '.png');
    assert.deepEqual(entry.capture, asset, key);
    assert.equal(entry.file, asset.file);
    assert.equal(entry.sha256, asset.sha256);
    assert.equal(asset.review, 'accepted');
    if (asset.sourceHead === source) current++;
    const { file, thumbnail, sourceHead, profile } = asset;
    assert.deepEqual(display[key], { file, thumbnail, sourceHead, profile }, key);
    const stem = 'img/captures/' + sourceHead.slice(0, 9) + '/' + key + '-' + asset.originalSha256.slice(0, 12);
    assert.equal(file, stem + '.webp');
    assert.equal(thumbnail, stem + '-516.webp');
    assert.equal(digest(file), asset.sha256, file);
    assert.equal(digest(thumbnail), asset.thumbnailSha256, thumbnail);
  }
}
assert.equal(sections.size, manifest.chapterCount);
assert.equal(count, manifest.count);
assert.equal(count, manifest.screens.length);
assert.equal(count, manifest.freshReplacements);
assert.equal(count, Object.keys(assets).length);
assert.equal(count, Object.keys(display).length);
assert.equal(current, manifest.refreshSummary.acceptedOnTarget);
assert.equal(count, manifest.refreshSummary.total);
for (const kind of ['Native', 'Web', 'Email']) {
  const total = manifest.screens.filter(entry => entry.status === 'reviewed-' + kind.toLowerCase() + '-capture').length;
  assert.equal(total, manifest['reviewed' + kind + 'Captures']);
}
assert.equal(count, manifest.reviewedNativeCaptures + manifest.reviewedWebCaptures + manifest.reviewedEmailCaptures);
const previous = json('archive-20261217-captures.json');
const oldChapters = inventory(text('archive-20261217.html'), 'CHAPTERS', '\n];');
const oldIds = new Set(oldChapters.flatMap(section => section.shots.map(row => row[0])));
const frozen = JSON.parse(text('archive-assets-20261217.js').trim().slice('const CAPTURE_ASSETS = '.length, -1));
for (const chapter of oldChapters) assert.ok(sections.has(chapter.id), chapter.id);
for (const [old, target] of aliases) {
  assert.ok(oldIds.has(old) && !ids.has(old) && ids.has(target), old);
}
for (const id of retired) assert.ok(oldIds.has(id) && !ids.has(id) && !aliases.has(id), id);
for (const entry of previous.screens) {
  const key = entry.source.replace(/\.png$/, '');
  assert.ok(oldIds.has(key), key);
  assert.ok(ids.has(key) || aliases.has(key) || retired.has(key), 'Unmapped link ' + key);
  assert.equal(frozen[key]?.file ?? 'img/oct26/' + key + '.webp', entry.file);
  assert.equal(digest(entry.file), entry.sha256, entry.file);
}
assert.equal(oldIds.size, previous.count);
for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (/^https?:/.test(link)) continue;
  if (!link.startsWith('#')) assert.ok(read(link.split(/[?#]/)[0]).length, link);
  else {
    const hash = link.slice(1);
    assert.ok(hash === 'finding-a-game' || sections.has(hash) || html.includes('id="' + hash + '"'), link);
  }
}
assert.ok(ids.has('dec15-home-league') && ids.has('dec16-bell-before'));
const media = html.match(/<video [^>]*src="([^"]+)"/)?.[1];
assert.ok(media && text('current-evidence.md').includes(digest(media)), 'Check video path and hash');
console.log(count, 'screens and previews in', sections.size, 'chapters,', current, 'on', source.slice(0, 9));
console.log(previous.count, 'previous screens verified,', aliases.size, 'updated links and', retired.size, 'archive links');
