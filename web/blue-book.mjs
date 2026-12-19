// Search only catalogue titles. The separate case index holds the researched timelines.
const byId = id => document.getElementById(id);
const form = byId('book-filters');
const field = byId('book-search');
const year = byId('book-era');
const status = byId('book-count');
const list = byId('book-list');

const fold = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const yearIn = title => title.match(/\b19\d{2}\b/)?.[0] ?? '';

function show(data) {
  const entries = data.records.map(({title, id}) => ({
    title, id, date: yearIn(title), text: fold(title + ' ' + id)
  })).sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);
  for (const date of new Set(entries.map(e => e.date).filter(Boolean))) {
    year.add(new Option(date + ' (' + entries.filter(e => e.date === date).length + ')', date));
  }

  function results() {
    const terms = fold(field.value.trim()).split(/\s+/);
    const matches = entries.filter(e => (!year.value || year.value === e.date) &&
      terms.every(query => e.text.includes(query)));
    status.textContent = matches.length
      ? matches.length + ' of ' + entries.length + ' files · earliest year first'
      : 'No matching files. Try part of a place name or reset the filters.';
    list.hidden = !matches.length;
    list.replaceChildren(...matches.map(({id,title}) => {
      const item = document.createElement('li');
      const anchor = document.createElement('a');
      anchor.href = 'https://catalog.archives.gov/id/' + id;
      anchor.rel = 'noreferrer';
      anchor.target = '_blank';
      const tag = document.createElement('small');
      tag.textContent = 'NAID ' + id + ' ↗';
      anchor.append(title, tag);
      item.append(anchor);
      return item;
    }));
    list.scrollTop = 0;
  }
  field.oninput = year.onchange = results;
  form.onsubmit = e => e.preventDefault();
  form.onreset = event => {
    event.preventDefault();
    field.value = year.value = "";
    results();
    field.focus();
  };
  byId('book-checked').textContent = 'Catalogue titles last verified ' + data.checkedAt.slice(0,10) + ' UTC.';
  form.hidden = false;
  results();
}

async function load() {
  const response = await fetch('./api-sample.json');
  if (!response.ok) throw Error();
  const data = await response.json();
  if (!data.count || data.count !== data.records.length || data.series !== 597821) throw Error();
  show(data);
  if (location.hash === '#blue-book') byId('blue-book').scrollIntoView();
  const check = await fetch('./api-health.json');
  const [latest] = await check.json();
  if (latest.status !== 'ok') byId('book-checked').append(' The latest update failed. Showing the saved titles.');
}
load().catch(() => {
  if (form.hidden) status.prepend('The saved index could not be loaded. ');
  else byId('book-checked').append(' Update status unavailable.');
});
