# Build S — Unit 4 formative evidence checkpoints and full-unit release QA (December 29, 2026)

## Scope
Added four **Unit 4 formative evidence checkpoints**, one per curriculum, in existing draft PR #12. All 12 established Unit 4 lessons (four pre-existing plus eight built in Q/R) are preserved. Previously published Units 1–3, Grades 5–12, Black History and course artwork remain unchanged.

| Curriculum | Checkpoint page | Differentiated historical evidence |
|---|---|---|
| Native American | `lessons/curriculum/native-american-history/unit-4-evidence-check/` | 1851 Horse Creek vs 1868 Fort Laramie Treaty; land terms, signers, consent and federal obligations. [NARA 1868 treaty](https://www.archives.gov/milestone-documents/fort-laramie-treaty), [NMAI Horse Creek](https://americanindian.si.edu/nationtonation/horse-creek-treaty.html), [NARA Sioux Treaty 1868 teaching records](https://www.archives.gov/education/lessons/sioux-treaty). |
| Latin American | `lessons/curriculum/latin-american-history/unit-4-evidence-check/` | Eighteenth-century elite casta paintings versus Sor Juana's 1691 defense of intellectual learning. [Smarthistory](https://smarthistory.org/teaching-guide-sixteen-casta-paintings/), [New York Historical](https://wams.nyhistory.org/primary-source/casta-paintings), [Mexican Ministry of Education](https://bdchamakes.sep.gob.mx/epub-reader/respuestaSor.html). |
| Asian American | `lessons/curriculum/asian-american-history/unit-4-evidence-check/` | Little Tokyo temples, churches and businesses versus Japanese-language schools and [Farrington v. Tokushige (1927)](https://www.law.cornell.edu/supremecourt/text/273/284). [NPS Little Tokyo](https://www.nps.gov/places/little-tokyo-historic-district.htm), [Densho schools](https://encyclopedia.densho.org/Japanese_language_schools/). |
| Indian American | `lessons/curriculum/indian-american-history/unit-4-evidence-check/` | SAADA Bengali seamen/family networks prior to 1965 vs family and skills admission preferences after the [1965 reforms (USCIS)](https://www.uscis.gov/about-us/our-history/overview-of-ins-history/post-war-years), [U.S. House history](https://history.house.gov/Exhibitions-and-Publications/APA/Historical-Essays/Exclusion-to-Inclusion/Overturning-Exclusion-Limiting-Immigration/). |

## Pedagogy and functionality
Each checkpoint includes source investigation with provenance/date/claim/limitation, seven self-graded questions (two differentiated source reasoning, two differentiated vocabulary matches, three inquiry process stages), immediate feedback and reset via the shared existing `assets/etp-new-history-pathways-checks.js`, human-reviewed 0–8 point writing rubric, independent project, reflection and sources/rights notices. Formative, **not** final summative exam. No third-party archival images or copyrighted source scans uploaded.

All four course-map Unit 4 dropdowns now link the appropriate checkpoint. Total published+developing lesson counts **72** across four courses; checkpoint pages do not count as new lessons.

## Final whole-unit browser gate
Updated `scripts/check_four_curricula_unit4_browser.mjs` to cover **all 12 Unit 4 lessons** (four older seven-question engine and eight newer four-item engine), plus **four checkpoints**. Tests both desktop 1280px and mobile 390px viewports, with Chromium and WebKit: **32 viewport checks per engine / 64 total**. Checks map links, eight sections, evidence references, labels, correct scores, intentionally wrong feedback, reset and Tab to Reset. Run at script commit `472caed04566b9e8e4ae4d9e20c6334b5fe8b9b0`; **do not label passed without a green GitHub run**.

## Staged-release gate
- Require successful whole Unit 4 Chromium and WebKit browser run and clean Units 1–3 regression.
- Review named references for accuracy, live URL validity, historical nuance and item-level rights before release. No embedded third-party media in new pages.
- Human assistive technology screening (VoiceOver/NVDA, color contrast) and independent historical specialist review remain outstanding and cannot be certified by automated browser tests.
- Unit 4 remains draft until a defensible merge/release choice; **do not claim live publication from commits to this development branch**.
- QA and release: https://github.com/wdwedu/examine-the-past-home/pull/12 .
