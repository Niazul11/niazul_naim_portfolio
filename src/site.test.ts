import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { CONTENT, LINKS } from './content';
import { sectionForPath } from './sections';
import { NEGATIVE, PATIENTS, POSITIVE, SYMPTOMS, getLayout, isFilled, percent } from './study';

test('the study numbers match the published dataset', () => {
  assert.equal(PATIENTS, 1018);
  assert.equal(POSITIVE, 630);
  assert.equal(NEGATIVE, 388);
  const shares = Object.fromEntries(
    SYMPTOMS.map((s) => [s.id, [percent(s.positive, POSITIVE), percent(s.negative, NEGATIVE)]])
  );
  assert.deepEqual(shares, {
    fatigue: [99.7, 41],
    appetite: [99.2, 29.9],
    nausea: [98.7, 65.7],
    belly: [23.3, 56.2],
    rash: [21.1, 23.5],
    bleeding: [7.1, 2.8],
  });
});

test('there is one dot for every patient, and all of them fit on every screen', () => {
  for (const width of [280, 350, 699, 700, 1090]) {
    const layout = getLayout(width);
    for (const points of [layout.together, layout.grouped]) {
      assert.equal(points.length, PATIENTS);
      for (const { x, y } of points) {
        assert.ok(x >= 0 && x <= width, `x ${x} at width ${width}`);
        assert.ok(y >= 0 && y <= layout.height, `y ${y} at width ${width}`);
      }
    }
    const places = new Set(layout.grouped.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`));
    assert.equal(places.size, PATIENTS, 'no two dots share a place');
  }
});

test('choosing a symptom fills the right number of dots', () => {
  const all = Array.from({ length: PATIENTS }, (_, i) => i);
  assert.equal(all.filter((i) => isFilled(i, 'together')).length, PATIENTS);
  assert.equal(all.filter((i) => isFilled(i, 'result')).length, PATIENTS);
  for (const symptom of SYMPTOMS) {
    const filled = all.filter((i) => isFilled(i, symptom.id));
    assert.equal(filled.filter((i) => i < POSITIVE).length, symptom.positive);
    assert.equal(filled.filter((i) => i >= POSITIVE).length, symptom.negative);
  }
});

test('English and Bangla have the same parts', () => {
  const shape = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(shape);
    if (value && typeof value === 'object') {
      return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]));
    }
    return typeof value;
  };
  assert.deepEqual(shape(CONTENT.en), shape(CONTENT.bn));
});

test('links from the old pages open the right section', () => {
  assert.equal(sectionForPath('/'), null);
  assert.equal(sectionForPath('/work'), 'work');
  assert.equal(sectionForPath('/Projects/'), 'work');
  assert.equal(sectionForPath('/credentials'), 'about');
  assert.equal(sectionForPath('/journey'), 'about');
  assert.equal(sectionForPath('/contact/'), 'contact');
  assert.equal(sectionForPath('/something-else'), null);
});

test('every file the page shows is in the public folder', () => {
  const files = [
    LINKS.cv,
    '/assets/profile/portrait.jpg',
    ...[...CONTENT.en.work.main, ...CONTENT.en.work.more].map((project) => project.image),
    ...CONTENT.en.about.certificates.items.map((item) => item.file).filter(Boolean),
  ];
  for (const file of files) assert.ok(existsSync(`public${file}`), file);
});
