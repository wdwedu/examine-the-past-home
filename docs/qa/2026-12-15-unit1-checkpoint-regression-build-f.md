# Build F — Unit 1 checkpoint regression and failure-resolution review (December 15, 2026)

## Findings from current Pull Request #9
- Before modifying tests, the latest completed build at commit `977909277d8de0765e6d534f33df6dbe9f82141a` passed its **Four Curricula Unit 1 Browser QA**. GitHub Actions run: https://github.com/wdwedu/examine-the-past-home/actions/runs/49574432041.
- Log output explicitly confirmed: **PASS 32 lesson-viewports and 8 checkpoint answer-key/reset checks; scoring, wrong-answer feedback and resets in Chromium.**
- There were **no checkpoint test failures** to repair. GitHub displayed only non-blocking Node.js deprecation warnings from checkout/setup actions; no lesson source or assessment engine changes were indicated.
- PR #9 remains an unmerged draft.

## Additional regression coverage in this build
Updated `scripts/check_four_curricula_unit1_browser.mjs` to check each formative unit checkpoint on both desktop-sized and mobile-sized Chromium:
1. All seven answered correctly => **7 of 7** score and working reset.
2. All seven answered, but first item deliberately incorrect => **6 of 7** score and **Review:** feedback on the first item.
3. Reset after incorrect attempt clears the result.

This tests every one of four Unit 1 formative checkpoint routes at two viewport sizes. No production lesson page, artwork, standards, historical source, public main branch, or assessment engine was changed.

## Release gate
- The augmented regression check requires its **own completed successful Actions run** before it is described as passed. Earlier successful runs do not apply to newly modified tests.
- Desktop/mobile-sized Chromium is not Safari/iOS, VoiceOver, NVDA, expert historical review or all source-licensing clearance.
- Unit 1 formative checkpoint success does not make the four courses commercially releasable, and end-of-unit summatives remain separately required.
- Final release blockers remain detailed in `docs/qa/2026-12-15-unit1-release-gate-build-e.md`; preserve completed Grade 5–12 work.

## Handoff
- Draft PR https://github.com/wdwedu/examine-the-past-home/pull/9
- Browser CI https://github.com/wdwedu/examine-the-past-home/actions/workflows/four-curricula-unit1-qa.yml
