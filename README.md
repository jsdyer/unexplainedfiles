# Unexplained Files

[Open the Canadian casebook](https://coolcode.ca/unexplainedfiles/) · [Compare Shag Harbour and Falcon Lake](https://coolcode.ca/unexplainedfiles/#shag-harbour/falcon-lake)

<!-- coolcode:guide -->
Open Shag Harbour and follow the numbered links from the rescue report to the final diving message. Compare a second case, then save both timelines and their citations in a text file. Search Project Blue Book for Halifax and open the March 1965 file.
<!-- /coolcode:guide -->

## Try a case

Search for a place, observation year or keyword. The case index follows your filters. Select another file under **Compare with** to see the reports, findings, later accounts and open questions side by side. The second file can come from any decade. Changing a filter returns to one case. Each numbered link opens the cited source in a new tab. The source list identifies the publisher, page and type of evidence.

Use **Copy link** to share the selected case or pair. **Save notes** exports a plain text file with the same citations and links. **Print** includes the timelines and source addresses.

## Scope and evidence

The initial selection covers seven Canadian files between 1967 and 2023. It includes Shag Harbour, Falcon Lake, radar reports around Winnipeg and Kenora, Clarenville, Montréal, Fox Lake and the 2023 central Yukon interception. These reports do not measure national frequency. An unexplained observation alone cannot establish a cause.

- For Shag Harbour, see the [Library and Archives Canada research list](https://recherche-research.bac-lac.gc.ca/eng/public/list/43130) and [National Research Council file UAR/N/116-125, RG 77, volume 310](https://realufo.org/api/file/CANADA-NRC-UAR-N-116-125#page=10). Viewer pages 10, 11, 17 and 18 cover the initial message, defence memo and search updates. The local event date is 4 October 1967. Message dates can differ because of UTC, transmission and receipt times.
- [File UAR/N/215-225, volume 311](https://realufo.org/api/file/CANADA-NRC-UAR-N-215-225#page=5) includes the Falcon Lake briefing on viewer pages 5–7 and radar reports on pages 13–14. RealUFO hosts third-party copies of both archival PDFs. Read the page images, as automated transcription can misread times. If a browser ignores the PDF fragment, enter the page number manually.
- [Trent University’s 2019 historical study](https://digitalcollections.trentu.ca/_flysystem/fedora/2022-04/A_History_of_Canada_s_UFO_Investigation_1950_1995.pdf#page=188) traces reports to archival files and distinguishes later retellings. The [2025 Sky Canada report](https://ised-isde.canada.ca/site/science/en/office-chief-science-advisor/sky-canada-project/management-public-reporting-unidentified-aerial-phenomena-canada#d-2) summarizes five historical cases. The Royal Canadian Mint links document how three of those events were commemorated. The artwork is interpretive.
- For central Yukon, compare the initial description, [recovery briefing](https://www.canada.ca/en/department-national-defence/corporate/reports-publications/proactive-disclosure/nddn-7-march-23/key-issues.html#toc3) and terminology in the later federal review.

Dates in the timeline may describe a report, subsequent investigation or later publication. Year-only or month-only entries retain the available precision. The source review date applies to this selection. The questions are editorial prompts. Accounts repeated by several publishers may have a single origin. The skyline is original decorative artwork. This repository contains no scans.

## Privacy

The browser filters the bundled case index locally. The app does not store searches or send them to the catalogue. Only known case slugs and section names enter the address fragment. CoolCode’s standard navigation and aggregate visit counter load on the public site. A source link takes you to another host without a referrer. Copy and download actions run on request.

## Expand or customize

1. Edit the source registry and cases array in [web/cases.mjs](web/cases.mjs). Keep a stable lowercase case ID, region, code, topic, access type and ISO observation date. The first entry opens by default. Search, dates, counts, compare choices and filters derive from the records.
2. Supply a title, source type, HTTPS address and precise page or section for each reference. Attach source keys after the text in each report, record and later account. Add a separate open question. Each timeline row contains a date, sentence and source keys. Use year, year-month or year-month-day at the precision the source supports.
3. Open and check each new link. For archival copies verify the printed reference and the PDF viewer page. Keep original reports distinct from retrospective accounts, avoid personal details and preserve existing links to earlier evidence. Update the review date only after checking the selection. Update this coverage note with any changes.
4. Run the following commands from the repository root. The standard build needs no API key, remote data or scheduled collection. Browser tests require the test-only Playwright dependency.

```sh
node --test tests/*.test.mjs
python3 -m unittest discover -s tests -v
python3 scripts/build.py
python3 -m pip install -r tests/browser-requirements.txt
python3 -m playwright install chromium
python3 tests/browser_smoke.py
python3 -m http.server 8000 --directory dist
```

Review the local site at [localhost](http://localhost:8000/). Commit the reviewed source changes, leaving the generated dist folder out. Push to main to trigger checks and GitHub Pages publication. Verify the live single case, comparison, citations and download. Follow the [CoolCode lifecycle](https://github.com/jsdyer/jsdyer.github.io/blob/main/docs/tool-lifecycle.md) for catalogue registration, guide synchronization, sitemap, audit and monitoring checks. The casebook is curated. The separate Blue Book title index has a daily collector.

## Canada in Project Blue Book

[Browse files](https://coolcode.ca/unexplainedfiles/#blue-book). The 5 October 2026 [U.S. National Archives export of series 597821](https://catalog.archives.gov/medialz/bulk-downloads/uaps/JSON/catalog-export-597821.json) contains 10,622 file units. The index selects 74 unrestricted titles with the standalone word “Canada”. Some titles name only a town or province and fall outside this selection. Year filters read the title only. A file unit can describe several reports or overlap other files.

To check the reviewed identifiers against the [official bulk edition](https://www.archives.gov/research/catalog/catalog-bulk-downloads/uap-bulk-download), run <code>python3 scripts/check_blue_book.py /path/to/catalog-export-597821.json</code>. The script checks a file hash before restoring one missing comma between complete records in memory. Review any changed export manually. The daily job rechecks all identifiers in blue-book.json against series 597821 using the [National Archives Catalog API](https://www.archives.gov/research/catalog/help/api), requires unrestricted access and use, and republishes only NAIDs and catalogue titles. This product uses the National Archives Catalog API but is not endorsed or certified by the National Archives and Records Administration.

## Daily API checks

Add the server-side `NARA_API_KEY` repository secret in Settings → Secrets and variables → Actions. Run **Refresh API sample** on main. The same collector runs daily. Only the collection step receives this key. Run `python3 scripts/api.py` in a private environment to reproduce a check. The offline site build requires no credentials.

An unsuccessful check preserves the last successful sample. The workflow records a public status in `api-health.json`, requests a Pages rebuild and fails its final step. Review the last successful check independently of the latest attempt. After correcting access, rerun the workflow. Secret values and upstream error bodies stay out of the status and samples.
