# Unit 1 Build G — Confirmed Regression Pass and Source Accuracy (December 15, 2026)

## Automated verification
- **Run:** https://github.com/wdwedu/examine-the-past-home/actions/runs/49581322357
- **Head tested:** `7be832de44b2aad0bc7d443a2cdaa66eb9e04e42`.
- **Result:** success (including full unit1-browser job). Previous working suite includes 32 lesson viewport checks and 8 formative checkpoint correct/incorrect-answer, score, feedback and reset checks in Chromium, at desktop and mobile-sized widths. This run's exact test output and job status were inspected before concluding success.
- **Result of requested failure repair:** no checkpoint failure found; no grader or answer-key changes made, avoiding unnecessary risk.

## Two narrow source edits completed after the passing run
1. **Latin American: Caribbean Networks and Connections** — clarified Library of Congress item `74690949` date as approximately **1760**, map attributed to Thomas Jefferys; emphasized colonial cartographer viewpoint.
   https://www.loc.gov/item/74690949/
2. **Latin American: Mapping Regions and Languages** — clarified William Gates's map was made **circa 1934** but depicts a reconstructed Mayan-language/nation distribution for **roughly 1000–1500 CE**, parts of Mexico/Guatemala/western Honduras.
   https://www.loc.gov/item/2021668475/

These edits are documentary/contextual accuracy improvements, not functional lesson redesigns. Their commits trigger new Unit 1 QA. Do not claim the **new post-edit HEAD** passed until its workflow finishes.

## Release gate — still open
- Published production `main` was not modified in this build. Draft PR #9 remains the review location.
- Test suite is not an expert historical audit and cannot prove licensing, an accessible original transcription, iOS Safari behavior or assistive-technology support.
- Finish license audit for third-party graphics/oral histories; external primary-document link availability and attribution checks; a limited hands-on Safari/screen-reader check; full historic source-to-claim review; and formal end-of-unit summatives. Checkpoint passes are **formative**, not final summative validation.
- Preserve completed Grades 5–12 and existing course artwork. No duplicate lesson creation.

## Next production action
Verify the new Actions run after both source corrections. If successful, advance PR #9 to human/source-rights review without reopening completed lesson testing. Only merge and deploy when those remaining release gates are substantively cleared.
