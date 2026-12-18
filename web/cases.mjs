// Dates in ISO order. Links use viewer page numbers, which differ from paper folios.
export const reviewed = '2026-12-18';
const nrc = 'https://realufo.org/api/file/CANADA-NRC-UAR-N-';
const sky = 'https://ised-isde.canada.ca/site/science/en/office-chief-science-advisor/sky-canada-project/management-public-reporting-unidentified-aerial-phenomena-canada';
const trent = 'https://digitalcollections.trentu.ca/_flysystem/fedora/2022-04/A_History_of_Canada_s_UFO_Investigation_1950_1995.pdf';

function scan(file, page, title, locator) {
  return {
    type: 'Archive scan', title, url: nrc + file + '#page=' + page,
    note: 'National Research Council · RG 77 · UAR/N/' + file + ' · ' + locator + ' · PDF copy via RealUFO.'
  };
}

export const sources = {
  signal: scan('116-125', 10, 'Halifax rescue centre message', '5 Oct 1967, p. 10'),
  memo: scan('116-125', 11, 'National Defence memo on Lower Wood Harbour', '6 Oct 1967, p. 11'),
  dive: scan('116-125', 17, 'Maritime Command search update', '8 Oct 1967, p. 17'),
  end: scan('116-125', 18, 'Maritime Command closing message', '8 Oct 1967, p. 18'),
  list: {
    type: 'Finding aid', title: 'Shag Harbour research list',
    url: 'https://recherche-research.bac-lac.gc.ca/eng/public/list/43130',
    note: 'Library and Archives Canada · list 43130 · 26 Sep 2024. Item 8 identifies the wider series, reference R1207-31-X-E. Some entries have no online copy.'
  },
  history: {
    type: 'Later study', title: 'A history of Canada’s UFO investigation, 1950–1995',
    url: trent + '#page=188',
    note: 'Trent University · 2019 dissertation · printed pp. 179–182, especially note 345 on the 2013 account. PDF.'
  },
  falcon: scan('215-225', 5, 'Falcon Lake report in a briefing', '1967 file, pp. 5–6'),
  tests: scan('215-225', 7, 'Findings on clothing and soil', '1967 file, p. 7'),
  field: {
    type: 'Later study', title: 'Reconstruction of the Falcon Lake inquiry',
    url: trent + '#page=177',
    note: 'Trent University · 2019 dissertation · printed pp. 168–171. Note 328 cites the 26 May 1967 Falcon Beach report, RG 24, box 7523, file 3800-10-1, part 1. PDF.'
  },
  radar: scan('215-225', 13, 'Winnipeg radar return', '1967 file, p. 13, section e(1)'),
  kenora: scan('215-225', 14, 'Kenora radar and investigation summary', '1967 file, p. 14, sections e(2) and (3)'),
  survey: {
    type: 'Federal review', title: 'Sky Canada’s five historical cases',
    url: sky + '#d-2',
    note: 'Office of the Chief Science Advisor · June 2025 · section D, “UAP sightings in the media and the public”. A retrospective summary.'
  },
  clar: {
    type: 'Commemoration', title: 'The Clarenville Event',
    url: 'https://www.mint.ca/en/shop/coins/2020/1-oz-pure-silver-glow-in-the-dark-coin-canadas-unexplained-phenomena-the-clarenville-event',
    note: 'Royal Canadian Mint · 2020 issue · story and artist’s design. The illustration is a reconstruction.'
  },
  mtl: {
    type: 'Commemoration', title: 'The Montréal Incident',
    url: 'https://www.mint.ca/en-us/shopping/archives/2019-03e21684/1-oz.-pure-silver-glow-in-the-dark-coin--canadas-unexplained-phenomena-the-montreal-incident--mi',
    note: 'Royal Canadian Mint · 2021 issue · artist’s view from the hotel pool and an account of the evening.'
  },
  fox: {
    type: 'Commemoration', title: 'The Yukon Encounter',
    url: 'https://www.mint.ca/en-us/shopping/archives/2021/1-oz-pure-silver-glow-in-the-dark-coin-canada-s-unexplained-phenomena-the-yukon-encounter-',
    note: 'Royal Canadian Mint · 2022 issue · interpretation of two roadside observations near Fox Lake.'
  },
  statement: {
    type: 'Official statement', title: 'First description of the Yukon object',
    url: 'https://www.canada.ca/en/department-national-defence/news/2023/02/minister-anandprovides-an-important-national-security-update.html',
    note: 'Minister of National Defence · posted 12 Feb 2023 · remarks on the interception and the initial uncertainties.'
  },
  recovery: {
    type: 'Official briefing', title: 'Recovery operations in central Yukon',
    url: 'https://www.canada.ca/en/department-national-defence/corporate/reports-publications/proactive-disclosure/nddn-7-march-23/key-issues.html#toc3',
    note: 'National Defence · briefing for 7 Mar 2023 · see “Recovery Operations” and the subsection on central Yukon.'
  },
  intro: {
    type: 'Federal review', title: 'Sky Canada on the February interceptions',
    url: sky + '#a',
    note: 'Office of the Chief Science Advisor · June 2025 · section A. The introduction distinguishes four North American incidents.'
  }
};

// Each source key after a sentence is a citation. The last question is editorial.
export const cases = [
  {
    id: 'shag-harbour', title: 'Shag Harbour', region: 'Nova Scotia', code: 'NS', date: '1967-10-04',
    topic: 'Lights over water', access: 'Archive scan',
    report: ['Witnesses described four white lights descending off Lower Woods Harbour, a flash, then one light on the water.', 'signal', 'memo'],
    record: ['A Coast Guard lifeboat and local boats searched the area. Maritime Command sent divers and later reported that the search ended without a find.', 'signal', 'dive', 'end'],
    later: ['A historian traces the detail about yellow foam on the water to a 2013 account. Neither the rescue message nor the defence memo mentions it.', 'history', 'signal', 'memo'],
    question: 'What produced the lights? The search records establish the response. They leave the identity of the source unresolved.',
    timeline: [
      ['1967-10-04', 'The defence memo places the sighting late on 4 October, local time. The rescue centre uses a 5 October time in UTC.', 'memo', 'signal'],
      ['1967-10-05', 'Halifax relays the account and outlines checks for aircraft and flares. The message uses the name Lower Woods Harbour.', 'signal'],
      ['1967-10-06', 'A defence memo records the request for a Maritime Command investigation and describes the diving team on scene.', 'memo'],
      ['1967-10-08', 'An update describes two days of diving. A second message records the end of the search at 2130 UTC. The receipt stamp reads 9 October.', 'dive', 'end'],
      ['2024-09-26', 'Library and Archives Canada publishes a guide that puts archival references alongside books and recordings.', 'list'],
      ['2025-06', 'Sky Canada summarizes the initial concern about a plane crash and the absence of wreckage.', 'survey']
    ]
  },
  {
    id: 'falcon-lake', title: 'Falcon Lake', region: 'Manitoba', code: 'MB', date: '1967-05-20',
    topic: 'Reported landing', access: 'Archive scan',
    report: ['A prospector said he saw two objects near the lake, approached one on the ground and felt a blast of heat.', 'falcon', 'survey'],
    record: ['The briefing describes damage to clothing and a small area of radioactive soil. It leaves the cause of each observation unresolved.', 'tests'],
    later: ['A historical study reconstructs attempts to locate the site. The federal review condenses the story to the reported encounter and injury.', 'field', 'survey'],
    question: 'Can the samples be tied to the reported encounter? The tests alone cannot establish how the material arrived at the site.',
    timeline: [
      ['1967-05-20', 'The account places the encounter east of Winnipeg during a prospecting trip.', 'falcon'],
      ['1967-05-23', 'Police interview the witness at home. The historian traces this visit to a report dated 26 May.', 'field'],
      ['1967', 'The file includes a briefing on the laboratory work and the limits of the investigation. These pages give no precise test date.', 'tests'],
      ['2019', 'The Trent study examines how investigators tried to match landmarks to the original account.', 'field'],
      ['2025-06', 'The federal review includes Falcon Lake among five well-known reports.', 'survey']
    ]
  },
  {
    id: 'winnipeg-kenora', title: 'Winnipeg & Kenora', region: 'Manitoba and Ontario', code: 'MB / ON', date: '1967-07-07',
    topic: 'Radar returns', access: 'Archive scan',
    report: ['Controllers and technicians reported an unusual return east of Winnipeg. Kenora also recorded an unexplained radar track that morning in UTC.', 'radar', 'kenora'],
    record: ['A defence briefing records seven sweeps near Winnipeg and describes about 29 minutes of tracking at Kenora. The inquiry left the returns unexplained.', 'radar', 'kenora'],
    later: ['The briefing groups the reports together. Its two paragraphs distinguish the locations and times. Neither paragraph supplies a continuous track between them.', 'radar', 'kenora'],
    question: 'Did the stations track the same thing? Establishing that link would require more than the two descriptions in the briefing.',
    timeline: [
      ['1967-07-07', 'At 01:00 GMT, the first report places a radar target about 70 miles east of Winnipeg.', 'radar'],
      ['1967-07-07', 'The Kenora account begins more than two hours later. It describes returns near two Air Canada flights with an interruption in between.', 'kenora'],
      ['1967', 'The investigation summary records no explanation. The page does not date the conclusion separately.', 'kenora']
    ]
  },
  {
    id: 'clarenville', title: 'Clarenville', region: 'Newfoundland and Labrador', code: 'NL', date: '1978-10-26',
    topic: 'Lights over water', access: 'Later accounts',
    report: ['Several people, including an RCMP constable, described an oval shape over the harbour.', 'survey'],
    record: ['Sky Canada reports no physical evidence. The linked sources are retrospective. Neither provides the original police log.', 'survey', 'clar'],
    later: ['The Mint’s story adds a view through binoculars near Random Island. Its artist places a police cruiser by the water at Random Sound.', 'clar'],
    question: 'Which details were recorded that night? The original call and observation notes would help separate first impressions from later recollections.',
    timeline: [
      ['1978-10-26', 'The federal summary dates the sighting to 26 October. The Mint places the officer’s arrival at 1:45 a.m.', 'survey', 'clar'],
      ['2020', 'The Mint commemorates the scene with artwork showing the coast and an illuminated oval.', 'clar'],
      ['2025-06', 'The Canadian review identifies the witnesses by role and summarizes the limits of the evidence.', 'survey']
    ]
  },
  {
    id: 'montreal', title: 'Montréal', region: 'Quebec', code: 'QC', date: '1990-11-07',
    topic: 'Rooftop lights', access: 'Later accounts',
    report: ['About forty people, including police officers and journalists, reportedly saw a luminous oval above the rooftop pool at the Bonaventure Hotel.', 'survey'],
    record: ['The federal review says controllers saw no radar activity in the area. It provides no raw radar plot for readers to examine.', 'survey'],
    later: ['The Mint’s account describes coloured beams above the hotel. The coin shows the scene from the pool deck, a perspective chosen by the artist.', 'mtl'],
    question: 'What could the radar have detected from that position? The summary gives no instrument settings, coverage limits or measured distance to the lights.',
    timeline: [
      ['1990-11-07', 'The Mint places the start of the poolside account at 7:20 p.m. Sky Canada confirms the date and evening setting.', 'mtl', 'survey'],
      ['2021', 'The Mint illustrates the sighting in the fourth issue of its series.', 'mtl'],
      ['2025-06', 'The federal review pairs the witness estimate with the account from air traffic control.', 'survey']
    ]
  },
  {
    id: 'fox-lake', title: 'Fox Lake', region: 'Yukon', code: 'YT', date: '1996-12-11',
    topic: 'Row of lights', access: 'Later accounts',
    report: ['People in four areas of Yukon described lights in a line. One later account places a motorist near Fox Lake on the Klondike Highway.', 'survey', 'fox'],
    record: ['Sky Canada gives a minimum of 31 observers. The summary provides no synchronized bearings from which to calculate height, size or distance.', 'survey'],
    later: ['The coin presents one continuous shape above the highway. The design combines witness accounts in a single illustration.', 'fox'],
    question: 'Were the lights connected? A row of visible points gives no direct measurement of a surface between them.',
    timeline: [
      ['1996-12-11', 'The Yukon reports span several locations. Fox Lake represents one part of the wider event.', 'survey', 'fox'],
      ['2022', 'The fifth Mint design places two motorists beside the highway near Fox Lake.', 'fox'],
      ['2025-06', 'The federal report summarizes the descriptions from the four areas.', 'survey']
    ]
  },
  {
    id: 'central-yukon', title: 'Central Yukon', region: 'Yukon', code: 'YT', date: '2023-02-11',
    topic: 'Aerial interception', access: 'Official response',
    report: ['NORAD detected a high-altitude object and sent aircraft to inspect it. The minister initially described a small cylindrical object.', 'statement'],
    record: ['A fighter brought it down over central Yukon. National Defence says the RCMP ended extraordinary recovery efforts after a search of the most likely area.', 'recovery'],
    later: ['Sky Canada calls it a smaller balloon. The initial statement left its origin and purpose open. The later summary does not explain the basis of that label.', 'intro', 'statement'],
    question: 'What supported the later classification? The cited pages provide no recovered-material analysis identifying an operator or purpose.',
    timeline: [
      ['2023-02-11', 'A US F-22 operating under NORAD command intercepts the object in Canadian airspace.', 'recovery'],
      ['2023-02-12', 'Canada posts the minister’s remarks describing the object and announcing recovery efforts.', 'statement'],
      ['2023-03-07', 'Briefing notes for Parliament describe the decision to discontinue the extraordinary search.', 'recovery'],
      ['2025-06', 'The review describes the Yukon object separately from the earlier balloon downed off the US coast.', 'intro']
    ]
  }
];
