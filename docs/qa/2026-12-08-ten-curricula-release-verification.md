# Examine the Past — Ten-Curriculum Release Verification Gate
**Audit date:** December 8, 2026  
**Status:** SOURCE/WORKFLOW RECONCILIATION COMPLETE; live end-to-end release acceptance **OPEN**.

## Scope
Core: Grade 5 Early American History, Grade 6 Ancient World History, Grade 7 World Cultures & Geography, Grade 8 Early U.S. History, Grade 9 U.S. History, Grade 10 Civics & Government, Grade 11 Modern World History, Grade 12 Social Studies Electives. Additional developed pathways: African History and African American History. Do not confuse separate planned AP/elective/regional cards with the ten developed courses.

## Inventory, not a rebuild
| Course | Expected lesson count | Source-level summary |
|---|---:|---|
| Grade 5 | 23 | One stand-alone approved reference lesson plus 22 JSON-driven lessons |
| Grade 6 | 20 | 20 data-driven lessons; SVG diagram data present |
| Grade 7 | 19 | 19 data-driven lessons; SVG diagram data present |
| Grade 8 | 31 | 31 data-driven lessons; SVG diagram data present |
| Grade 9 | 45 | 45 data-driven lessons; SVG diagram data present |
| Grade 10 | 31 | 31 data-driven lessons; SVG diagram data present |
| Grade 11 | 40 | 40 data-driven lessons; SVG diagram data present |
| Grade 12 | 20 | 20 data-driven lessons; SVG diagram data present |
| African History | 16 | 16 stand-alone authored lesson HTML pages |
| African American History | 16 | 16 stand-alone authored lesson HTML pages |
| **Total** | **261** | **229 Grade 5–12 + 32 Black History** |

These are the previously authored content inventories, NOT 261 independent classroom-verified lessons. Some course directories contain additional assessment routes and helper pages; directory HTML counts are not equal to lesson counts.

## Verified now — what the evidence actually means
1. **Published History Hub accessible** at https://examinethepast.com/lessons/; crawler showed all ten curriculum cards with course links. Its indexed text may lag the current repository; do not infer exact asset deployment from crawl text alone.
2. **Published deployment completed successfully** at GitHub Pages workflow run 48084370967, head SHA `40f98db53b8ae4dbecd5f181a0347a410ba595d2`, for the Grades 11–12 imagery build. This verifies the publishing workflow reported success, not on-page interaction.
3. **Overview source wording check: 10/10 course `index.html` files** have no occurrences of the production phrases `Interactive Draft Review`, `Lesson in Development`, `in instructional review`, `pending editorial review`, or `Coming Soon`. The term `preview` in the Grade 6 course overview is a legitimate instructional map-preview reference, not a release badge.
4. **Existing Black History release ledger:** `lessons/curriculum/BLACK-HISTORY-RELEASE-AUDIT.md` records 32/32 lessons with eight approved instructional headings, section navigation, and at least one external source link. AF1 case-claim checks have evidence; remaining units are not exhaustively authenticated. Black History assessment prompts and self-check/teacher-scoring sections are embedded within individual lesson HTML; separate assessment directories are not necessary proof of their presence.
5. **Existing automated checks, not current full E2E acceptance:** `audit/site-release-audit.md` reports 225 HTML files, 996 links, 1,948 asset references and zero local errors/warnings at its prior run. `audit/live-route-audit.md` reports 229/229 HTTP route smoke-test passes at a prior run. These reports don't establish current post-build browser acceptance for all 261 lessons or verify external archive image URLs.
6. **Existing high school assessment record:** `docs/qa/2026-11-24-grades9-12-final-release-audit.md` describes a successful 36-assessment desktop/mobile Chromium review in a November build, but flags publication mismatch at that time and lacks cross-browser, screen reader and exhaustive claim-by-claim coverage. Do not reproduce its past publication mismatch as a currently verified defect without current deployment tests.
7. **Current shared lesson loader** `assets/history-hub-lesson.js` differentiates the eight authored Grades 5–12 curricula from catalog-only preview lessons. Remaining preview text in the catalog fallback is appropriate only for genuinely unbuilt pathways and should not be indiscriminately removed.

## Explicit unresolved release gates (highest priority first)
- **P0:** Run latest *Live Website Route Audit* and *Full Site Release Audit* after publication of this report; compare timestamp and SHA. Their GitHub Actions workflows currently have `workflow_dispatch` triggers, but historical audit reports are not today's evidence.
- **P0:** Live-browser walk-through of a representative lesson and unit assessment for **each of ten courses**, including navigation, data load, scoring/reset, source links, images and failure states; then expand automated coverage. The accessible web crawl retrieved the main History Hub but did **not** provide reliable interaction access to individual lesson pages.
- **P0:** Verify the earlier Grades 9–12 public-vs-source assessment mismatch is resolved in deployed runtime using questions, evidence packet and graded written task comparisons—not only source file inspection.
- **P1:** Keyboard-only and screen-reader acceptance, focus transitions, live-region announcement, and WCAG contrast/reflow for phone/tablet/desktop; test Chrome, Safari/iOS, Firefox and Edge. Syntax checks alone do not pass this gate.
- **P1:** Historical source-to-claim verification at lesson level across the core curriculum and both Black History pathways; especially check dated source provenance and Indigenous perspectives; advanced Grade 11–12 primary/secondary interpretation tasks require specialist review.
- **P1:** Verify all ten recently added Grade 5–12 visual-source activities actually load and are historically accurate, adequately licensed, and accessible; the source image URLs and institutional rights advisories need live verification. Resolve the three Black History hero-image topical/chronological mismatches documented in `docs/qa/2026-12-06-black-history-imagery-inventory.md`.
- **P1:** Confirm all previously completed lessons display no outdated production labels under JS-disabled, JS-failed, and normal load scenarios. Preserve real student "draft writing" terminology and honest Coming Soon labels for future unbuilt courses.

## Do not rework
Avoid regenerating grade-level lesson content, assessment question banks, 206 SVG visual-data objects, 32 Black History lessons, existing imagery and banners solely to change status labels. Make fixes only against reproducible route/lesson failures with an explicit regression check.

## Release decision
**NOT YET CERTIFIED for all ten curricula.** Current evidence supports content presence, published hub, successful GitHub Pages deployment and earlier limited automated audit passes. The remaining functional, historical accuracy, accessibility and live acceptance gates are unverified. Do not claim full launch readiness until those gates are independently passed.
