# Unit 1 release gate — Build E (December 15, 2026)

## Confirmed existing build
- PR #9 remains an **unmerged draft**. Prior HEAD `67e2e351aa507b30aac3d90a962cb043006fae18` passed the dedicated Four Curricula Unit 1 Browser QA (GitHub Actions run 49567087932).
- 16/16 Unit 1 lessons have Goals, Introduction, Guided Practice, Independent/Group Practice, Assessment, Closure, Extensions and Sources.
- Grading, incorrect-answer feedback and resets were previously exercised by desktop/mobile-sized Chromium. The four unit evidence checkpoints were checked for route/structure, not comprehensively evaluated as final exams.

## Build E substantive verification
**1892 map's metadata resolved**: Library of Congress catalog, https://www.loc.gov/item/2009579467/ , lists **United States Office of Indian Affairs** and **T. J. (Thomas Jefferson) Morgan**, with place **Washington, D.C.**, publisher **Office of Indian Affairs**, year **1892**, LOC call number **G3701.G6 1892 .U5**. It displays reservation locations/names and insets for Alaska, Mission Indian Reservations in California, and Indian Territory. Source is a U.S. federal cartographic perspective, not a nation-authored history. LOC Rights & Access says its Geography and Map Division digitized collection material is free to use/reuse absent a contrary Rights Advisory; specific item advice must still be checked before commercial asset reuse. This clarifies the uncertainty carried in the Build D report without modifying the historic lesson date.

## Expanded QA guardrail added
Updated `scripts/check_four_curricula_unit1_browser.mjs` to assert for every lesson on desktop and mobile-sized Chromium:
1. Links inside Guided Practice, Sources and provenance sections have an allowed URL form and useful visible link text.
2. New-window links in those evidence areas have `rel=noopener noreferrer`.
3. Keyboard Tab advances from the assessment's Check button to Reset, so both are reachable in predictable sequence.
These are **automated test additions**, not yet a passed run on the new test-script commit.
4. Four formative Unit 1 checkpoint routes now receive actual correct-answer submission and reset checks at desktop and mobile-sized Chromium viewports (previously only route/form presence was checked). This is formative assessment QA and does not turn the checkpoints into final summative exams. If a failure appears, inspect it and correct either actual markup accessibility or test assumptions before merging.

## Remaining release gates — cannot yet certify commercial launch
- New script requires a passing Actions run at its current HEAD; programmatic keyboard Tab is a smoke check, not full screen-reader or accessible interaction assessment.
- Verify historical source-to-claim applicability for all 16 lessons; read and translate original Spanish texts before interpreting author positions, and avoid replacing Native or Afro-Latin primary perspective with U.S. government summaries alone.
- Confirm each external-source URL resolves; check record-level reproduction licenses and SAADA interview rights. No protected images or audio reproduced in Build E.
- Run mobile Safari/iOS, assistive technology and human review of long-form response rubrics.
- Unit 1 formative evidence checkpoints are not end-of-unit summative exams.
- Defer merge/publication until review, with Grade 5–12 lessons and established artworks untouched.

## Review
- Draft PR: https://github.com/wdwedu/examine-the-past-home/pull/9
- Unit 1 QA: https://github.com/wdwedu/examine-the-past-home/actions/workflows/four-curricula-unit1-qa.yml
