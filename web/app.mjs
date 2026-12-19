import {cases, reviewed, sources} from './cases.mjs';
import {choices, dateLabel, decade, filterCases, notes, references, rows, selection} from './model.mjs';

const $ = id => document.getElementById(id);
const node = (tag, text, cls) => {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (cls) el.className = cls;
  return el;
};
const heading = f => f.title + ' · ' + f.date.slice(0,4);
const route = files => '#' + files.map(f => f.id).join('/');
let selected = selection(cases, location.hash);

for (const era of choices(cases, decade)) $('era').add(new Option(era, era));
for (const kind of choices(cases, f => f.access)) $('kind').add(new Option(kind, kind));
const years = choices(cases, f => f.date.slice(0, 4));
$('edition').textContent = 'Selected reports, ' + years[0] + '–' + years.at(-1) + '. Sources reviewed ' + dateLabel(reviewed) + '.';

function sourceLink(key, label) {
  const a = node('a', label);
  a.href = sources[key].url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.title = sources[key].title + ' (opens in a new tab)';
  return a;
}

function renderFile(files) {
  const [file, other] = files;
  const refs = references(files);
  function paragraph([text, ...keys]) {
    const p = node('p', text);
    for (const key of keys) {
      const a = sourceLink(key, String(refs.indexOf(key) + 1));
      a.className = 'cite';
      a.setAttribute('aria-label', 'Source ' + a.textContent + ' · ' + a.title);
      p.append(' ', a);
    }
    return p;
  }

  const first = refs[0];
  $('lead-source').replaceChildren(sourceLink(first, sources[first].title + ' ↗'));
  $('jump').textContent = 'All sources (' + refs.length + ') ↓';
  $('region').textContent = file.region + '  /  ' + file.topic;
  $('case-title').textContent = file.title;
  $('case-date').dateTime = file.date;
  $('case-date').textContent = dateLabel(file.date);
  $('compare').replaceChildren(new Option('Single case', ''));
  for (const f of cases) if (f !== file) $('compare').add(new Option(heading(f), f.id));
  $('compare').value = other?.id || '';
  $('notice').textContent = '';
  $('comparison').hidden = !other;
  $('findings').hidden = !!other;
  $('findings').replaceChildren();
  $('comparison').replaceChildren();
  const pane = other ? $('comparison') : $('findings');
  if (other) {
    pane.append(node('h3', 'Comparing with ' + other.title + ' · ' + other.region + ' · ' + dateLabel(other.date), 'compare-title'));
  }
  for (const [key, label] of rows) {
    const section = node('section', '', 'row ' + key);
    section.append(node('h3', label));
    for (const f of files) {
      const cell = node('div');
      if (other) cell.append(node('strong', f.title));
      cell.append(key === 'question' ? node('p', f.question) : paragraph(f[key]));
      section.append(cell);
    }
    pane.append(section);
  }

  const records = $('records');
  records.replaceChildren();
  for (const f of files) {
    const timeline = node('ol', '', 'timeline');
    records.append(node('h3', other ? f.title + ' timeline' : 'Timeline'), timeline);
    for (const [date, ...description] of f.timeline) {
      const li = node('li');
      const when = node('time', dateLabel(date));
      when.dateTime = date;
      li.append(when, paragraph(description));
      timeline.append(li);
    }
  }
  const list = node('ol', '', 'sources');
  const sourceHeading = node('h3', 'Sources and scans · ' + refs.length);
  sourceHeading.id = 'source-heading';
  sourceHeading.tabIndex = -1;
  records.append(sourceHeading,
    node('p', 'Links open in a new tab. PDF numbers count from the first image in each file.', 'hint'), list);
  for (const key of refs) {
    const source = sources[key];
    const item = node('li');
    item.append(node('span', source.type, 'eyebrow'), sourceLink(key, source.title + ' ↗'), node('p', source.note));
    list.append(item);
  }
}

function render({filtering = false, focus = false} = {}) {
  const matches = filterCases(cases, {search: $('search').value, era: $('era').value, kind: $('kind').value});
  if (!matches.includes(selected[0]) && matches.length) selected = [matches[0]];
  if (filtering) {
    selected = selected.slice(0, 1);
    history.replaceState(null, '', route(selected));
  }
  $('files').replaceChildren();
  $('status').textContent = matches.length + ' of ' + cases.length;
  $('empty').hidden = matches.length > 0;
  $('dossier').hidden = !matches.length;
  for (const file of matches) {
    const link = node('a');
    link.href = route([file]);
    link.append(node('small', file.date.slice(0, 4) + ' / ' + file.code),
      node('strong', file.title), node('span', file.topic));
    if (selected[0] === file) link.setAttribute('aria-current', 'true');
    link.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      choose([file], true);
    });
    $('files').append(link);
  }
  if (matches.length) {
    renderFile(selected);
    if (focus) $('case-title').focus({preventScroll:true});
    const active = $('files').querySelector('[aria-current]');
    if ($('files').scrollWidth > $('files').clientWidth) {
      $('files').scrollLeft = active.offsetLeft - $('files').offsetLeft;
    }
    if (focus && ($('dossier').getBoundingClientRect().top < 0 || window.matchMedia('(max-width:825px)').matches)) $('dossier').scrollIntoView();
  }
}

function choose(files, focus = false) {
  selected = files;
  if (location.hash !== route(files)) history.pushState(null, '', route(files));
  render({focus});
}

function clear() {
  for (const id of ['search', 'era', 'kind']) $(id).value = '';
}
$('search').oninput = () => render({filtering:true});
$('kind').onchange = $('era').onchange = () => render({filtering:true});
$('clear').onclick = () => { clear(); choose([cases[0]]); $('search').focus(); };
$('compare').onchange = () => choose(selection(cases, selected[0].id + '/' + $('compare').value));
window.addEventListener('hashchange', () => {
  if (['#main', '#blue-book'].includes(location.hash)) return;
  clear();
  selected = selection(cases, location.hash);
  render();
});

$('jump').onclick = () => {
  $('source-heading').focus({preventScroll:true});
  $('source-heading').scrollIntoView();
};
for (const anchor of document.querySelectorAll('a[href="#main"]')) {
  anchor.onclick = event => {
    event.preventDefault();
    $('main').scrollIntoView();
    $('search').focus({preventScroll:true});
  };
}
const permalink = () => new URL(route(selected), location.href.split(/[?#]/)[0]).href;
$('copy').onclick = async () => {
  const url = permalink();
  try {
    await navigator.clipboard.writeText(url);
    $('notice').textContent = 'Link copied.';
  } catch {
    const input = node('input');
    input.value = url;
    input.readOnly = true;
    input.setAttribute('aria-label', 'Case link to copy');
    $('notice').replaceChildren('Copy this link ', input);
    input.select();
  }
};
$('save').onclick = () => {
  const blob = new Blob([notes(selected, sources, reviewed, permalink())], {type:'text/plain;charset=utf-8'});
  const a = node('a');
  a.href = URL.createObjectURL(blob);
  a.download = selected.map(f => f.id).join('-and-') + '.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
};
$('print').onclick = () => window.print();
render();
