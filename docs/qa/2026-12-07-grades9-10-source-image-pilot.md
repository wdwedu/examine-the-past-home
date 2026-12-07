# Grade 9–10 sourced historical imagery installation — December 7, 2026

## Scope
This is a bounded addition of two historic source-image inquiries to existing interactive lessons. No Grade 9–10 data schemas, assessment scoring, lesson structure, prior SVG diagrams, or approved course artwork were removed or replaced.

## Grade 9 — Women's Suffrage
- Route: `/lessons/curriculum/grade-9-united-states-history/women-s-suffrage/`
- Engine: `assets/grade9-grade5-matched-engine.js`
- Record: *Official Program — Woman Suffrage Procession*, March 3, 1913, Washington, D.C., Library of Congress item 94507639.
- Archival source: https://www.loc.gov/item/94507639/
- Image: https://tile.loc.gov/storage-services/service/pnp/ppmsca/12500/12512v.jpg
- Interpretation: the publication is **period promotional artwork**, not a photograph of the march. Students analyze political intent, represented ideals, whose experiences are missing, and the limits of using organizers' self-presentation.
- Rights caveat: review item-specific LOC rights/advisory before redistribution of images outside the site.

## Grade 10 — The Bill of Rights
- Route: `/lessons/curriculum/grade-10-civics-government/the-bill-of-rights/`
- Engine: `assets/grade10-grade5-matched-engine.js`
- Record: *Bill of Rights*, September 25, 1789, enrolled joint resolution proposing **twelve** amendments; NARA Identifier 1408042, Record Group 11.
- National Archives background: https://www.archives.gov/founding-docs/bill-of-rights
- National Archives teaching record: https://docsteach.org/document/bill-of-rights/
- Public-domain photograph sourced from a National Archives/Commons partnership: https://commons.wikimedia.org/wiki/File:Bill_of_Rights.jpg
- Web-sized image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Bill_of_Rights.jpg/960px-Bill_of_Rights.jpg
- Interpretation: distinguish proposals passed by Congress in 1789 from the ten amendments ratified in 1791; students should not conclude that all twelve original proposals were ratified immediately.
- Reuse: NARA / Commons record describes the primary image as United States public domain. Wikimedia site/page text licensing is separate.

## Source-level validation
- Confirmed source catalog descriptions and publicly served image files.
- Both scripts have exactly one new conditional image block, a caption, descriptive alt text, credit link, textual inquiry questions and fluid image sizing.
- `assets/history-hub-lesson.js` updated to load both engines with the new `?v=20261207-source-art` version.
- Re-read all three committed JS files and passed V8 JavaScript syntax checks.
- No lesson's core instructional activity or original diagram removed.

## Remaining QA
- Live published lesson page load, image fetch and layout, phone widths, contrast, keyboard/screen reader flow, and Safari must still be checked.
- A missing image should not block the lesson's historical textual prompt; current image onerror behavior hides only the failed image, leaving credit and text visible.
- Inspect source provenance, individual rights and interpretation before paid product redistribution or marking these images classroom release-verified.
- Grades 11–12 source imagery is the next targeted installation, subject to the same verification gates.
