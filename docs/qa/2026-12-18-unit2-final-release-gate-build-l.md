# Unit 2 final instructional-quality and staged-release gate — Build L (December 18, 2026)

## Scope and preservation
Audit includes **13 current Unit 2 lessons** (Native American 4; Latin American 3; Asian American 3; Indian American 3), plus **4 formative Unit 2 checkpoints**. Five earlier Unit 2 lessons were built before this review branch and eight were added across Builds I/J. The Unit 2 checkpoint pages were added in Build K. This build leaves all completed Grade 5–12, Black History, Unit 1 lesson content and approved course illustrations unchanged.

## Confirmed regression baseline before this build
- Unit 1 QA and Unit 2 QA both **passed at prior PR #10 head** `e0a2540346085bb58a2212ddc0e03cd4ca1752de`, respectively:
  - https://github.com/wdwedu/examine-the-past-home/actions/runs/50142918704
  - https://github.com/wdwedu/examine-the-past-home/actions/runs/50142918561
- Earlier Unit 2 QA log: **24 viewports** (8 new lessons + 4 checkpoints, desktop/mobile), testing working scoring, incorrect-answer feedback, resets, links, form labels, keyboard tab to Reset. No claim of iOS Safari/screen-reader compliance.

## Corrected primary catalog reference
The Latin American Unit 2 formative checkpoint previously linked a historic Smithsonian exhibition view; it now links directly to the Smithsonian NMAI **Quipu/Counting record**, catalog ID `NMAI_154591`, no. `14/3866`:
https://americanindian.si.edu/collections-search/object/NMAI_154591

Item metadata: **probably Inka**, AD **1450–1532**, knotted **cotton cord/cordage and dyes**, place **Chulpaca, Ica region, Peru**. Cultural attribution is qualified, not certain. Smithsonian item metadata is listed **CC0**, but the associated **image has usage restrictions**; no image was copied or embedded. The page cautions against inventing a knot-by-knot translation.
Source record also accessible at https://www.si.edu/object/quipucounting-record%3ANMAI_154591.

## Evidence audit — source versus claim
| Curriculum | Representative item-level or community-led evidence | Carefully limited interpretation |
| --- | --- | --- |
| Native American | Onondaga Nation's Two Row Wampum explanation; Smithsonian Haudenosaunee Guide; Cornell language-resurgence partnership | Nation-authored present-day interpretation must not be passed off as verbatim 1613 testimony; academic program description cannot report all nations' exact fluency. |
| Latin American | Smithsonian khipu catalog and Inka Road, NMAI Maya-attributed ballgame vessel, Met's Mesoamerican analysis | Catalog establishes artifact metadata, not an exact message. Inka and Mesoamerican contexts are distinct; ballgame rules vary across sites/periods. |
| Asian American | NARA Chinese merchants' affidavit and boycott leaflets from Butte; NPS Chinese railroad camp archaeology; LOC 1867 strike review | Anti-Chinese boycott leaflets are partisan artifacts, not impartial community descriptions. Material archaeology does not supply workers' unrecorded speech. |
| Indian American | SAADA's 1913 Sowan Singh immigration case; Stockton Gurdwara's institution-authored history and UC Davis community archive | Arrival inspection does not prove admission, residence or citizenship; the Gurdwara's story does not represent every Indian American or religion. |

**Selected official source URLs checked in this build:** 
- https://www.archives.gov/education/lessons/chinese-boycott
- https://www.stocktongurdwara.org/history
- https://punjabidiaspora.ucdavis.edu/contributions/religion/stockton-temple/
- https://www.saada.org/explore/archive/items/20131101-3296
- https://americanindian.si.edu/collections-search/object/NMAI_262212
- https://www.metmuseum.org/essays/the-mesoamerican-ballgame
- https://einhorn.cornell.edu/recipient/supporting-the-resurgence-of-haudenosaunee-languages/
- https://americanindian.si.edu/nk360/resources/Haudenosaunee-Guide-for-Educators.cshtml

This spot audit validates selected official/community source pages and their relation to lesson statements. It is **not** independent primary-document transcription or a complete institutional rights review.

## Full Unit 2 browser coverage added
Expanded `scripts/check_four_curricula_unit2_browser.mjs` to exercise **all 13 Unit 2 lesson routes** plus all **four Unit 2 formative checkpoints**, at 1280px and 390px Chromium viewports; total expected **34 viewport checks**:
- Unit 2 outline links, eight traditional lesson sections, headings, source link count and labels.
- Existing five legacy Unit 2 lessons: seven correct responses (7/7), intentionally one incorrect (6/7), review feedback, reset and Tab to Reset.
- Eight new Unit 2 lessons: four correct responses (4/4), wrong-answer feedback, reset, keyboard focus.
- Four Unit 2 formative checkpoints: seven right answers and one deliberately wrong, feedback, reset, labels and links.

**Verified PASS:** Full expanded Unit 2 test at script commit `d64029c18bf6024f1804bf10ed1a9c760553dc1e` completed successfully: https://github.com/wdwedu/examine-the-past-home/actions/runs/50288441901 . The job log explicitly states: `PASS 34 Unit 2 lesson and checkpoint viewports; course links, sources, sections, labels, correct/incorrect grading, feedback, reset and tab order.` This verifies code behavior in Chromium viewport simulations—not the remote source permissions or human historical review.

## Rubric and editorial differentiation
- All four formative checkpoints use two source-reasoning tasks, two matching exercises and three **inquiry sequence** items (not three dates in a chronological history test). Unit-specific examples cover different societies and distinct evidence types.
- Each asks for an independent source project and a written evidence-based claim with 0–8 point teacher-reviewed rubric; machine score measures practice answers only.
- Formative checkpoints are **not final summative exams**, do not award formal grades/credits, and are not proof a two-semester course is fully complete.

## Publication recommendation — controlled stages
1. Await a green run on the expanded Unit 2 test; repair failures if any. Verify regression on Unit 1.
2. Conduct a defined editorial clearance pass for **each externally linked document and its exact lesson claim**; check that media are not copied under restrictive licenses. Use community-authorized sources when describing living nations, and guard historical slurs from uncontextualized presentation.
3. Perform **real iOS Safari, screen-reader and contrast/keyboard** tests on representative lessons/checkpoints; automated Chromium does not substitute.
4. Seek a human review of extended writing rubrics and final summatives, then record approval for publication.
5. Review draft PR #9 first, then draft dependent PR #10; merge in order only after release gates are supported by evidence. Neither development branch should be described as live until merged and production deployment verified.

## Links
- Draft Unit 1 PR: https://github.com/wdwedu/examine-the-past-home/pull/9
- Draft Unit 2 PR: https://github.com/wdwedu/examine-the-past-home/pull/10
- QA dashboard: https://github.com/wdwedu/examine-the-past-home/actions/workflows/four-curricula-unit2-qa.yml
