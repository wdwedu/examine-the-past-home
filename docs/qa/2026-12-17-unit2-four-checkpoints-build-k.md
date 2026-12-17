# Build K — Unit 2 Four-Curricula Formative Evidence Checkpoints (December 17, 2026)

## Scope and preservation
- Added **four complete Unit 2 formative checkpoints** (one per course) on existing Unit 2 development branch, dependent on draft PR #9. This does not modify the live site, completed grades 5–12, original artwork or Unit 1 history material.
- Each checkpoint links from the relevant Unit 2 course-map dropdown; all existing Unit 2 lesson links preserved.
- **These are formative, not final summative examinations.** The seven machine-checked items give immediate feedback; extended writing uses a transparent human-reviewed 0–8 rubric.

| Course | Unit 2 checkpoint route | Core historical evidence |
| --- | --- | --- |
| Native American History | `lessons/curriculum/native-american-history/unit-2-evidence-check/` | Onondaga Nation Two Row Wampum; Smithsonian Haudenosaunee leadership; Cornell language revival |
| Latin American History | `lessons/curriculum/latin-american-history/unit-2-evidence-check/` | Smithsonian Inka administrative road and khipu; Met Mesoamerican ballgame |
| Asian American History | `lessons/curriculum/asian-american-history/unit-2-evidence-check/` | NPS Chinese railroad camp archaeology; NARA Butte boycott affidavit/flyers; LOC 1867 strike |
| Indian American History | `lessons/curriculum/indian-american-history/unit-2-evidence-check/` | SAADA named 1913 arrival investigation; Stockton Gurdwara community history; SAADA Punjabi-Mexican family material |

## Checkpoint content and pedagogy
- Source inquiry with named records and creator/date/evidence/limitations chart.
- Seven auto-checked items: **two historical reasoning items, two vocabulary matching items, three ordered inquiry stages**. Choices are course-specific rather than generic duplicate questions.
- Original evidence-based historical argument and 0–8 human-review rubric; independent three-source exhibit; reflection.
- Scoring and feedback reuse the existing `assets/etp-new-history-pathways-checks.js` engine, without inventing a new scoring architecture.
- Rights caveat: only external links, no third-party primary audio, photos, maps, or copied transcripts embedded in new pages.
- External source content authenticity, licensing, and page availability have not been certified by the browser tests. Distinguish modern interpretation from original historical evidence.

## Browser verification
- Extended `scripts/check_four_curricula_unit2_browser.mjs` to test the four new checkpoint routes on **1280px desktop and 390px mobile-sized Chromium**, alongside the eight existing Unit 2 lessons.
- Tests Unit 2 dropdown link, seven-question structure, source references, form labels, writing prompt, all-correct result **7 of 7**, incorrect result **6 of 7** with explanatory feedback, reset, and keyboard navigation.
- **Confirmed PASS:** Unit 2 QA completed successfully on test-script commit `256e5298d907bcbaadcfab92ea48af925005a782`: https://github.com/wdwedu/examine-the-past-home/actions/runs/50142582759 . Its job log explicitly reports `PASS 24 Unit 2 lesson and checkpoint viewports; course links, sources, sections, labels, correct/incorrect grading, feedback, reset and tab order.` An earlier attempt on `d69d9ef4` failed because the newly added QA script escaped its Unit 2 heading match incorrectly; corrected in `256e5298` and passed in two separate runs. This was a test selector bug, not a missing course-map link. The passing run does not certify primary source factual accuracy or external reuse permissions.

## Gate to production
- Unit 1 PR #9 and Unit 2 PR #10 remain draft/unmerged. Hold live publication until qualified historical content and rights review, remaining accessibility checks, browser QA and release decision.
- The checkpoints are a staged pedagogical milestone; Unit 2 curriculum work and final summative assessment development remain separate.
