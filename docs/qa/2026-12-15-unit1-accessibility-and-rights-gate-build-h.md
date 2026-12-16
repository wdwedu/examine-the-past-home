# Unit 1 release review — Build H (December 15, 2026)

## Already verified
- The exact prior branch-head commit `31b799fc3a41207424cb57558a1db846bebf7341` passed **Four Curricula Unit 1 Browser QA**, https://github.com/wdwedu/examine-the-past-home/actions/runs/49658721443.
- The source corrections in Build G did not break 32 Chromium lesson-viewport checks or 8 checkpoint scoring/reset scenarios (including intentionally incorrect responses).
- Four additional existing QA workflows (history pathways/sitemap/unit browser) also reported success on recent source-edit commits. GitHub PR #9 remains an **unmerged draft**.

## New accessibility smoke checks — Build H
- File modified: `scripts/check_four_curricula_unit1_browser.mjs`.
- On desktop and mobile-sized Chromium, for each of 16 lesson pages and 4 evidence checkpoints, assert exactly one main H1 and a programmatically associated label for each input, select or textarea (using HTML labels or aria-label/aria-labelledby).
- This explicitly detects common form-label omissions, but **does not** substitute for accessibility expert review, keyboard traversal across the whole page, NVDA/VoiceOver, contrast measurements or iOS Safari.
- **Verified PASS:** New source-code accessibility checks passed in Chromium on commit `c948166a91dd6f85144a436b553b0dbb766eca08` (both https://github.com/wdwedu/examine-the-past-home/actions/runs/49684606910 and run 49684598830 completed successfully). No input-label or main-heading defect was reported by this test. This does not constitute a full accessibility audit.

## Editorial provenance and content protection
- The colonial Caribbean map record is circa 1760, attributed to Thomas Jefferys, and cannot establish Indigenous territorial consent or enslaved persons' movements. https://www.loc.gov/item/74690949/
- William Gates's 1934 scholarly map reconstructs a much earlier c.1000–1500 Maya-language distribution; it cannot be used as a modern population census. https://www.loc.gov/item/2021668475/
- U.S. Indian reservations 1892 map is a federal administrative point of view; not nation-authored homeland evidence. https://www.loc.gov/item/2009579467/
- SAADA interview audio and archival digital objects have **not** been copied into lessons. Check SAADA and other institutional reproduction rules before any future embedding, commercial reuse, translations, maps or screenshots.
- External source links in lesson HTML currently undergo safe-href/text/rel **static checks**, not a conclusive remote availability or copyright review. Site owner must not interpret those tests as licensing approval.

## Remaining blocker classification
| Gate | Current basis | Status |
| --- | --- | --- |
| Functional lessons and assessment controls | Green CI on Build G | Passed |
| Form-label/main heading smoke check | New Build H Chromium CI | Passed on test-code commit |
| Expert historical source-to-claim review | Partial item-level ledger and caveats | Not certified |
| Primary source media licensing and commercial reuse | No bulk reuse made on branch | Not certified |
| Safari/iOS and NVDA/VoiceOver | Not simulated in this workflow | Not certified |
| End-of-unit summatives | Unit 1 formative checks in place | Still needed |

**Release decision:** Preserve Draft PR #9 and do not publish/merge until these gates have evidence. The correct next production step is a source-rights and accessibility review, then a controlled merge. Avoid revisiting completed grades 5–12 or changing established course artwork.
