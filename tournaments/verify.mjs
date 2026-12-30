/** Check the tournament guides without network access: every screen has a caption and real image files, and every page link resolves. */
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const path = file => new URL(file, import.meta.url);
const text = file => readFileSync(path(file), 'utf8');
const load = (file, name) => runInNewContext(`${text(file)};${name}`, {}, { timeout: 1000 });
const tour = load('tour-data.js', 'TOUR');
const captures = load('captures.js', 'CAPTURES');
const used = new Set();
for (const [id, guide] of Object.entries(tour)) {
  assert.ok(existsSync(path(`${id}/index.html`)), id);
  assert.ok(guide.title && guide.lede && captures[guide.cover], `${id} cover`);
  const guideScreens = new Set();
  const pageIds = new Set([...text(`${id}/index.html`).matchAll(/ id="([^"]+)"/g)].map(match => match[1]));
  for (const chapter of guide.parts.flatMap(part => part.chapters)) {
    assert.ok(!pageIds.has(chapter.id), `id used twice: ${id}#${chapter.id}`);
    pageIds.add(chapter.id);
    assert.ok(chapter.title && chapter.lede && chapter.shots.length, chapter.id);
    for (const [key, title, caption] of chapter.shots) {
      assert.ok(title && caption && !used.has(key) && captures[key], key);
      used.add(key);
      guideScreens.add(key);
    }
  }
  for (const [key, target] of Object.entries(guide.aliases ?? {})) {
    assert.ok(!captures[key] && guideScreens.has(target), `invalid screen alias: ${key} → ${target}`);
  }
  for (const [, anchor] of text(`${id}/index.html`).matchAll(/href="#([^"]+)"/g)) {
    assert.ok(pageIds.has(anchor), `missing chapter: ${id}#${anchor}`);
  }
}
assert.deepEqual(new Set(Object.keys(captures)), used);
for (const [key, video] of Object.entries(load('tour-data.js', 'MOTION'))) assert.ok(used.has(key) && existsSync(path(video)), video);
const files = new Set();
for (const [key, { file, thumbnail, view, width, height }] of Object.entries(captures)) {
  assert.ok(['desk', 'phone', 'iphone', 'email'].includes(view) && width && height, key);
  for (const image of [file, thumbnail]) { assert.ok(existsSync(path(image)), image); files.add(image); }
}
assert.deepEqual(new Set(readdirSync(path('img')).map(name => 'img/' + name)), files, 'unused image');
for (const page of ['index.html', ...['organizer', 'player', 'spectator'].map(id => `${id}/index.html`)]) {
  for (const [, link] of text(page).matchAll(/(?:href|src)="(?!https?:|#)([^"]+)"/g)) {
    const target = new URL(link, path(page));
    assert.ok(existsSync(target), `${page}: ${link}`);
  }
}
console.log(`${used.size} screens in ${Object.keys(tour).length} guides verified`);
