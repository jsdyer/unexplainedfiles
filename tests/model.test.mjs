import test from 'node:test';
import assert from 'node:assert/strict';
import {cases, reviewed, sources} from '../web/cases.mjs';
import {choices, dateLabel, decade, filterCases, notes, references, selection} from '../web/model.mjs';

test('every file has a stable link, complete timeline and resolvable references', () => {
  assert.equal(new Set(cases.map(f => f.id)).size, cases.length);
  for (const f of cases) {
    assert.match(f.id, /^[a-z0-9-]+$/);
    assert.equal(selection(cases, '#' + f.id)[0], f);
    assert.equal(f.timeline[0][0], f.date);
    assert.equal(new Date(f.date + 'T00:00Z').toISOString().slice(0,10), f.date);
    assert.ok(f.timeline.length >= 2);
    assert.ok(f.question.includes('?'));
    for (const [text, ...keys] of [f.report, f.record, f.later, ...f.timeline.map(row => row.slice(1))]) {
      assert.ok(text.length && keys.length);
      for (const key of keys) {
        const source = sources[key];
        assert.ok(source.title && source.type && source.note);
        assert.equal(new URL(source.url).protocol, 'https:');
      }
    }
  }
  assert.deepEqual(new Set(references(cases)), new Set(Object.keys(sources)));
});

test('Shag Harbour distinguishes the local incident from the later reporting date', () => {
  const [f] = selection(cases, '#shag-harbour');
  assert.equal(dateLabel(f.date), '4 October 1967');
  assert.equal(f.timeline[1][0], '1967-10-05');
  assert.equal(dateLabel('2025-06'), 'June 2025');
  assert.equal(dateLabel('1967'), '1967');
  assert.match(sources.signal.url, /116-125#page=10$/);
  assert.match(sources.end.url, /116-125#page=18$/);
  assert.match(sources.list.url, /list\/43130$/);
  assert.ok(f.later.includes('history'));
});

test('filters combine and search accents, descriptions, partial dates and keywords', () => {
  assert.deepEqual(filterCases(cases, {search:'montreal HOTEL'}).map(f => f.title), ['Montréal']);
  assert.deepEqual(filterCases(cases, {search:'1996', era:'2020s'}), []);
  assert.equal(filterCases(cases, {kind:'Archive scan', search:'divers'}).at(0).id, 'shag-harbour');
  assert.ok(filterCases(cases, {search:'Yukon'}).length >= 2);
  assert.deepEqual(filterCases(cases, {search:'<script>'}), []);
});

test('case links ignore unknown, unsafe and duplicate identifiers', () => {
  assert.deepEqual(selection(cases, '#not-real/falcon-lake'), [cases[0]]);
  assert.deepEqual(selection(cases, '#%7Bbad'), [cases[0]]);
  assert.deepEqual(selection(cases, '#falcon-lake/falcon-lake').map(f => f.id), ['falcon-lake']);
});

test('saved comparison keeps sources aligned and deduplicates shared works', () => {
  const files = selection(cases, '#shag-harbour/falcon-lake');
  const text = notes(files, sources, reviewed, 'https://example.org/#shag-harbour/falcon-lake');
  assert.ok(text.includes('Falcon Lake') && text.includes('Shag Harbour'));
  assert.equal(text.split(sources.survey.url).length, 2);
  references(files).forEach((key, i) => assert.ok(text.includes('[' + (i + 1) + '] ' + sources[key].title)));
  assert.ok(!text.includes('[0]') && !text.includes('undefined'));
});

test('adding a file automatically extends filter choices and deep links', () => {
  const fixture = {...cases[0], id:'fixture', date:'1948-11-03', access:'Test source'};
  const files = [...cases, fixture];
  assert.ok(choices(files, decade).includes('1940s'));
  assert.ok(choices(files, f => f.access).includes('Test source'));
  assert.deepEqual(filterCases(files, {era:'1940s', kind:'Test source'}), [fixture]);
  assert.deepEqual(selection(files, '#fixture'), [fixture]);
});
