# Unit 1 source-to-guided-practice and QA gate — Build D (December 15, 2026)

## Baseline verified before editing
- PR #9: draft review from `curricula/unit1-source-verification-2026-12-14` to `main`, no merge or production publish.
- On commit `ad4e5c94f97b6d25bf26298b25b205f60475190b`, `Four Curricula Unit 1 Browser QA` completed **successfully**, run https://github.com/wdwedu/examine-the-past-home/actions/runs/49552430409 . This test does not validate later Build D commits or non-Chromium browsers.
- Code audit of the 16 on-topic Unit 1 lessons in four curricula: **16/16** included `goals`, `introduction`, `guided`, `independent`, `assessment`, `closure`, `extensions`, `sources`. Assessment controls differ across preexisting versus expanded lessons; superficial ID differences do not prove failures.

## Five focused lesson edits (this build)
| Lesson | Guided document activity now names | Limits explicitly taught |
|---|---|---|
| Asian American / Migration Maps and Family Records | Ng Shee 1931 visa case (NARA), 2015 Census Bureau account of classification changes | Case vs population evidence; census blog secondary |
| Asian American / Pacific Islander Distinct Histories | Native Hawaiian anti-annexation petition (1897) and U.S. joint resolution (1898) | Competing sovereignty perspectives; Hawaii is not all Pacific Islander history |
| Native American / Treaties as Ongoing Relationships | Treaty of Canandaigua (1794) and Onondaga Nation interpretation | Treaty existence vs subsequent compliance |
| Latin American / Mapping Regions and Languages | William Gates historical Maya-language map (1934) and 2022 LOC interpretation of language maps | Production date vs period shown, generalization risk |
| Indian American / South Asia and Indian American Identities | Bharati Shah 1996 interview catalog (SAADA) | Catalog is not audio transcript; timestamps before quotation; no republication |

These are additive guided-practice paragraphs inserted before each lesson's historical-source reasoning question. The existing navigation, eight lesson sections, scores, reset controls, official art and source links are retained.

## Source corroboration
- LOC catalog confirms Gates map: https://www.loc.gov/item/2021668475/ .
- LOC catalog confirms *Map showing Indian reservations within the limits of the United States*: https://www.loc.gov/item/2009579467/ . Because catalog date is not fully inspected in this review, **verify the item's exact date in metadata before relying on the earlier '1892' attribution**; the historical map's role is government-era depiction, not nation-authored boundaries.
- National Archives page confirms Ng Shee visa application: https://www.archives.gov/boston/featured-documents/immigration-visa.html .
- LOC catalog confirms 1866 Cuba/Puerto Rico publication: https://www.loc.gov/item/21011755/ ; without reading full original Spanish text no substantive thesis is attributed to author.
- Some official catalog pages were available as web-search records but did not open reliably in this session. Metadata checking is **not** full review of the primary artifact.

## Remaining release gate
- Re-run 16 lesson/4 checkpoint Chromium QA at Build D HEAD; review actual results before merging.
- Check external-link availability with redirects and archived alternatives, licensing for images/mapped documents/oral history, keyboard navigation, Safari iOS and screen reader.
- Examine exact text/translation for historical printed Spanish texts; timestamp oral testimony before using quotations.
- Compare the Gates map with current community-authored Maya language sources; seek another distinctive Pacific Islander source (not just Hawaii).
- Document unit-specific final summatives and teaching rubrics separately from existing formative checkpoints.
- Do not claim launch readiness, historical source certification, or deployment until gates close.

## Change protection
No existing Grade 5–12 curricula, course-card artwork, lesson scaffolding, source recordings or public `main` branch changed in this build.
