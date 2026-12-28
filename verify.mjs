/** Validate the published tour without network access or extra dependencies. */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { runInNewContext, Script } from 'node:vm';

const read = file => readFileSync(new URL(file, import.meta.url));
const text = file => read(file).toString('utf8');
const json = file => JSON.parse(text(file));
const digest = file => createHash('sha256').update(read(file)).digest('hex');
const html = text('index.html');
const manifest = json('current-captures.json');
const assets = json('capture-assets.json');
const display = JSON.parse(text('capture-assets.js').trim().slice('const CAPTURE_ASSETS = '.length, -1));
// The generator and the browser use the same inline chapter list.
const inventory = (content, name, end) => {
  const prefix = 'const ' + name + ' = ';
  const start = content.indexOf(prefix);
  const stop = content.indexOf(end, start);
  assert.ok(start >= 0 && stop > start, name);
  return runInNewContext(content.slice(start + prefix.length, stop + end.length), {}, { timeout: 1000 });
};
const EMPTY_FILE = createHash('sha256').update('').digest('hex');
const chapters = inventory(html, 'CHAPTERS', '\n];');
const aliases = inventory(html, 'UPDATED_SHOTS', '\n]);');
const retired = inventory(html, 'DEC17_SHOTS', '\n]);');
const refreshed = inventory(html, 'REFRESH_SOURCES', '\n];');
const source = manifest.refreshSummary.targetSourceHead;
assert.equal(refreshed[0], source);
// This refresh ran past midnight UTC, so it covers every capture since its first day.
const REFRESH_FROM = '2026-12-24';
assert.deepEqual(new Set(refreshed), new Set(manifest.screens
  .filter(row => row.capture.capturedAt.slice(0, 10) >= REFRESH_FROM)
  .map(row => row.capture.sourceHead)));
const ids = new Set();
const sections = new Set();
let count = 0;
let current = 0;
let updated = 0;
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
    if (refreshed.includes(asset.sourceHead)) updated++;
    const { file, thumbnail, sourceHead, profile } = asset;
    assert.deepEqual(display[key], { file, thumbnail, sourceHead, profile }, key);
    const stem = 'img/captures/' + sourceHead.slice(0, 9) + '/' + key + '-' + asset.originalSha256.slice(0, 12);
    assert.equal(file, stem + '.webp');
    assert.equal(thumbnail, stem + '-516.webp');
    assert.equal(digest(file), asset.sha256, file);
    assert.equal(digest(thumbnail), asset.thumbnailSha256, thumbnail);
    assert.ok(![asset.sha256, asset.thumbnailSha256].includes(EMPTY_FILE), 'Empty image: ' + key);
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
// A removed feature's chapter may go once every one of its screens is retired.
for (const chapter of oldChapters) {
  assert.ok(sections.has(chapter.id) || chapter.shots.every(row => retired.has(row[0])), chapter.id);
}
for (const [old, target] of aliases) {
  // The December 20 season story was replaced after the archive, so its links map to the new slides.
  assert.ok((oldIds.has(old) || old.startsWith('dec20-story-')) && !ids.has(old) && ids.has(target), old);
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
// A link shared from a caption, the README or the capture notes must open a real destination.
const targetExists = hash => hash.startsWith('shot-')
  ? ids.has(hash.slice(5))
  : hash === 'finding-a-game' || sections.has(hash) || html.includes('id="' + hash + '"');
for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (/^https?:/.test(link)) continue;
  if (!link.startsWith('#')) {
    const file = link.split(/[?#]/)[0];
    assert.ok(read(file.endsWith('/') ? file + 'index.html' : file).length, link);
  } else {
    assert.ok(targetExists(link.slice(1)), link);
  }
}
for (const [id, [link, label]] of inventory(html, 'relatedLinks', '\n]);')) {
  assert.ok(ids.has(id) && label && link.startsWith('#') && targetExists(link.slice(1)), id + ' → ' + link);
}
const root = new URL(html.match(/<link rel="canonical" href="([^"]+)"/)[1]);
for (const file of ['README.md', 'current-evidence.md']) {
  const doc = text(file);
  assert.ok(doc.includes(count + ' screens in ' + sections.size + ' chapters'), file + ' totals');
  for (const [, href] of doc.matchAll(/\]\(([^)]+)\)/g)) {
    const link = new URL(href, root);
    if (!link.hash || link.origin !== root.origin) continue;
    if (link.pathname === root.pathname || link.pathname === root.pathname + 'index.html') {
      assert.ok(targetExists(link.hash.slice(1)), file + ' → ' + link.hash);
    }
  }
}
for (const revision of refreshed) {
  assert.match(revision, /^[0-9a-f]{40}$/, 'Invalid app revision');
  assert.ok(text('current-evidence.md').includes(revision), 'Document each app revision used for the refresh');
}
assert.ok(text('current-evidence.md').includes(updated + ' screens marked **Updated**'), 'Update the capture notes');
assert.ok(text('README.md').includes('Browse ' + updated + ' updated screens'), 'Update the refresh count');
for (const path of ['season.js', 'tour.js', 'badges/badges.js']) new Script(text(path), { filename: path });
for (const [, body] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Script(body, { filename: 'index.html' });
const media = html.match(/<video [^>]*src="([^"]+)"/)?.[1];
assert.ok(media && text('current-evidence.md').includes(digest(media)), 'Check video path and hash');
// Every screen that plays needs its own video, listed with its hash in the capture notes.
for (const [id, file] of inventory(html, 'MOTION', '\n]);')) {
  assert.ok(ids.has(id) && text('current-evidence.md').includes(digest(file)), id + ' video');
}

// These local examples belong to the interactive demo, outside the screenshot inventory.
const demo = text('year-in-review/index.html');
const { examples, photos } = runInNewContext(
  text('year-in-review/examples.js') + '\n;({ examples, photos })',
  {},
  { timeout: 1000 },
);
for (const name of [...Object.values(photos), 'story.css', 'story.js', 'every-game.js', 'circuit.png']) {
  assert.ok(read('year-in-review/' + name).length, name);
}
assert.ok(text('tour.js').includes("id: 'year-in-review'") && html.includes('id="year-in-review"'));
assert.ok(demo.includes('id="inbox"') && demo.includes('id="phone-viewer"'));
// The preview has its own captures. Keep the main tour and its archived links separate.
const gallery = 'year-in-review/screens/';
const galleryPage = text(gallery + 'index.html');
const galleryFiles = json(gallery + 'captures.json').captures;
assert.ok(html.includes('href="year-in-review/screens/"') && demo.includes('href="screens/"'));
for (const item of ['screens.css', 'screens.js']) {
  assert.ok(galleryPage.includes('"' + item + '"') && read(gallery + item).length, item);
}
assert.deepEqual(galleryFiles.map(c => c.topic), [
  ...Array(6).fill('story'), ...Array(3).fill('players'), ...Array(3).fill('alerts'), ...Array(6).fill('email'),
]);
const imageNames = new Set();
for (const capture of galleryFiles) {
  const { topic, file, thumb, originalSha256, sha256, thumbSha256 } = capture;
  assert.match(originalSha256, /^[a-f0-9]{64}$/);
  assert.ok(!imageNames.has(file) && /^[a-z-]+\.webp$/.test(file), file);
  imageNames.add(file);
  assert.equal(digest(gallery + 'images/' + file), sha256, file);
  assert.ok(galleryPage.includes('href="images/' + file + '"'), file);
  assert.ok(galleryPage.includes('src="images/' + (thumb || file) + '"'), file);
  assert.ok(galleryPage.includes('href="#' + topic + '"') && galleryPage.includes('data-group="' + topic + '"'), topic);
  if (topic !== 'email') {
    assert.equal(thumb, file.replace('.webp', '-516.webp'));
    assert.equal(digest(gallery + 'images/' + thumb), thumbSha256, thumb);
  }
}
assert.equal((galleryPage.match(/class="frame"/g) ?? []).length, galleryFiles.length);
console.log('Verified', galleryFiles.length, 'Year in Review captures and their previews.');
const cases = {
  both: [142, 150, true], league: [60, 63, true], events: [46, 51, true],
  close: [18, 18, true], one: [1, 1, false], none: [0, 0, false],
};
assert.deepEqual(Object.keys(examples).sort(), Object.keys(cases).sort());
for (const [key, [atCutoff, fullYear, invited]] of Object.entries(cases)) {
  const profile = examples[key];
  assert.equal(profile.eligible, invited, key);
  assert.deepEqual(Array.from(profile.versions, state => state.games), [atCutoff, fullYear], key);
  for (const state of profile.versions) {
    assert.equal(state.leagueByMonth.length, 12);
    assert.equal(state.tournamentByMonth.length, 12);
    assert.ok(state.monthly.every(n => Number.isInteger(n) && n >= 0));
    assert.equal(state.monthly.reduce((sum, n) => sum + n, 0), state.games);
    assert.ok(state.quick <= state.tournaments && state.leagueMatches <= state.leagueGames);
    assert.equal(state.leagueWins + state.leagueLosses, state.leagueGames);
    assert.ok(state.podiums <= state.divisions && state.divisions >= state.tournaments);
    if (state.tournamentWins !== null) assert.ok(state.tournamentWins + state.tournamentLosses <= state.tournamentGames);
    if (profile.closeGames) assert.ok(profile.closeWins <= profile.closeGames && profile.closeGames <= state.games);
  }
}
assert.equal(examples.close.versions[0].podiums, 0);
assert.deepEqual(
  Array.from(examples.both.versions[0].monthly),
  [6, 11, 9, 13, 18, 6, 14, 9, 25, 9, 16, 6],
);
assert.equal(examples.both.versions[1].monthly[11], 14);
// The month by month bars draw single scores, which must add up to each example's own totals.
for (const { versions, closeGames, closeWins } of Object.values(examples)) for (const state of versions) {
  if (state.games < 2) continue;
  const games = state.everyGame.flatMap(month => Array.from(month.games));
  const close = games.filter(([own, other]) => Math.abs(own - other) < 3);
  assert.deepEqual(state.everyGame.map(month => month.games.length).join(), state.monthly.filter(Boolean).join());
  assert.equal(games.filter(game => game[2]).length, state.leagueWins + state.tournamentGameWins);
  assert.deepEqual([close.length, close.filter(game => game[2]).length], [closeGames, closeWins]);
}
assert.equal(examples.close.closeGames, 7);
assert.equal(examples.close.closeWins, 3);
assert.equal(examples.league.versions[0].monthly[6], examples.league.versions[0].monthly[7]);
console.log('Verified six fictional Year in Review examples at both dates.');
console.log(count, 'screens and previews in', sections.size, 'chapters,', updated, 'updated,', current, 'on', source.slice(0, 9));
console.log(previous.count, 'previous screens verified,', aliases.size, 'updated links and', retired.size, 'archive links');

const catalog = {};
runInNewContext(text('badges/catalog.min.js'), catalog);
const groups = [{ id: 'league', sections: [] }, { id: 'tournaments', sections: [{ id: 'hosting', families: [] }] }];
const catalogCounts = catalog.CircuitCatalog.extend(groups);
assert.equal(catalogCounts.league, 10);
assert.equal(catalogCounts.tournament, 15);
assert.equal(catalogCounts.session, 9);
const additions = groups.flatMap(group => group.sections.flatMap(section => section.families.flatMap(f => f.badges)));
assert.equal(additions.length, 57);
const sameDay = groups[1].sections.find(s => s.id === 'same-day');
assert.deepEqual(Array.from(sameDay.families, f => f.name), ['Double Duty', 'Triple Threat', 'Tournament Hopper', 'Tournament Tour', 'Double Hardware', 'Heavy Metal', 'Double Gold', 'Golden Hat Trick']);
assert.equal(new Set(additions.map(b => b.id)).size, additions.length);
const performance = groups[0].sections.find(s => s.id === 'performance');
assert.equal(performance.families.length, 7);
for (const family of performance.families) {
  assert.deepEqual(Array.from(family.badges, b => b.short), ['Bronze', 'Silver', 'Gold', 'Diamond']);
}
for (const name of ['session-moving-up', 'session-close-finish', 'league-giant-slayer-bronze', 'league-top-ten', 'league-podium']) {
  assert.ok(additions.some(b => b.id === name), name);
}
for (const { id, title, text: rule, medal } of additions) {
  assert.ok(title && rule && medal.layers({ id, accent: '#ffffff', face: '#111111' }).length, id);
  if (!id.startsWith('session-') || id === 'session-right-four') assert.ok(medal.motion && medal.backdrop, id);
}
assert.ok(text('badges/badges.js').includes('CircuitCatalog.extend('));
assert.ok(text('badges/index.html').includes('src="catalog.min.js?v=20261228-day"'));
