export const rows = [
  ['report', 'What people reported'],
  ['record', 'What the record establishes'],
  ['later', 'Reading later accounts'],
  ['question', 'Open question']
];

export function dateLabel(date) {
  if (date.length === 4) return date;
  const month = date.length === 7;
  const d = new Date((month ? date + '-01' : date) + 'T00:00:00Z');
  const name = d.toLocaleString('en-CA', {month: 'long', timeZone: 'UTC'});
  return (month ? '' : d.getUTCDate() + ' ') + name + ' ' + d.getUTCFullYear();
}

const fold = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
export const decade = file => file.date.slice(0, 3) + '0s';
export const choices = (files, field) => [...new Set(files.map(field))].sort();

export function filterCases(files, {search = '', era = '', kind = ''}) {
  const words = fold(search.trim()).split(/\s+/);
  return files.filter(f => {
    if ((era && era !== decade(f)) || (kind && kind !== f.access)) return false;
    const combined = fold([f.title, f.region, f.code, f.date, dateLabel(f.date), f.topic, f.access,
      ...rows.map(([key]) => key === 'question' ? f[key] : f[key][0]),
      ...f.timeline.map(([date, text]) => text)].join(' '));
    return words.every(w => combined.includes(w));
  });
}

export function selection(files, hash) {
  const [a, b] = hash.replace(/^#/, '').split('/');
  const primary = files.find(f => f.id === a);
  if (!primary) return [files[0]];
  const second = files.find(f => f.id === b && b !== a);
  return second ? [primary, second] : [primary];
}

export function references(files) {
  const keys = files.flatMap(f => [
    ...f.report.slice(1), ...f.record.slice(1), ...f.later.slice(1),
    ...f.timeline.flatMap(event => event.slice(2))
  ]);
  return [...new Set(keys)];
}

export function notes(files, sources, reviewed, url) {
  const refs = references(files);
  const line = ([text, ...keys]) => text + ' ' + keys.map(k => '[' + (refs.indexOf(k) + 1) + ']').join(' ');
  return ['Unexplained Files · CoolCode.ca', url, 'Sources reviewed ' + dateLabel(reviewed), '',
    ...files.flatMap(f => [
      f.title + ' · ' + f.region + ' · ' + dateLabel(f.date), '',
      ...rows.flatMap(([key, label]) => [label, key === 'question' ? f[key] : line(f[key]), '']),
      'Timeline', ...f.timeline.map(([date, ...entry]) => dateLabel(date) + ' — ' + line(entry)), ''
    ]),
    'Sources', ...refs.flatMap((key, i) => {
      const s = sources[key];
      return ['[' + (i + 1) + '] ' + s.title, s.note, s.url, ''];
    })
  ].join('\n');
}
