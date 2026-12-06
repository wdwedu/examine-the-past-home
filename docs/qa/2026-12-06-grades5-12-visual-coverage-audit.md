# Grades 5–12 historical visual coverage audit — December 6, 2026

## Decision
**Preserve existing course artwork and SVG diagrams. Do not equate an authored diagram with a historical artifact, map, or photograph.** The scope of this build is a repository-source visual inventory and gap assessment, not a live-browser, source-rights, or image-quality certification.

## Existing lesson inventory
| Grade | Documented lessons | Lesson data with `visual` payload | Existing rendering model |
| --- | ---: | ---: | --- |
| 5 | 23 | Not applicable: 22 JSON entries plus the separately authored 5.1 reference lesson | Approved standalone lesson plus grade-5 lesson engine |
| 6 | 20 | 20 | Interactive SVG relationship diagram |
| 7 | 19 | 19 | Interactive SVG historical/geographic relationship diagram |
| 8 | 31 | 31 | Interactive SVG historical relationship diagram |
| 9 | 45 | 45 | Interactive SVG evidence diagram |
| 10 | 31 | 31 | Interactive SVG evidence diagram |
| 11 | 40 | 40 | Interactive SVG evidence diagram |
| 12 | 20 | 20 | Interactive SVG evidence diagram |
| **Total** | **229** | **206 of 206 (Grades 6–12)** | Grade 5 separately implemented |

The `visual` objects have `labels` and `descriptions`; they do **not** store an actual historical image file or automatically establish primary-source illustration. All seven Grades 6–12 lesson engines inspected contain authored SVG visual rendering logic; each script has a `<svg` diagram generator but no `<img` historical-image renderer.

The Grade 5 `assets/grade5-lessons-data.json` has 22 authored lesson entries. The separately authored `lessons/curriculum/grade-5-early-american-history/north-america-before-european-colonization/index.html` is the 23rd reference lesson. Grade 5's shared engine renders external book-cover images, which are not equivalent to course-specific historical source illustrations.

## Sample page-level observations
- Grade 5 North America Before European Colonization: standalone HTML contains two book-cover `<img>` tags, not a specific historical image asset.
- Grade 6 Ancient Egypt and the Nile: lesson HTML is a small loader shell. Its completed diagram comes from the JavaScript engine.
- Grade 9 Spanish-American War: HTML shell has no historical `<img>` or SVG; its interactive evidence diagram is injected by the grade-9 engine.
- Grade 12 Cultural Landscapes: loader shell has no historical `<img>` or SVG; its evidence diagram is injected by the upper-secondary engine.
- The eight grade-level History Hub course banners exist separately. They do not prove lesson-level image coverage.

## Historical source imagery gap
**A lesson-level artifact/photograph/map/image inventory remains necessary.** The 206 diagrams are not missing; the uncertain coverage is authentic or contextually appropriate visual evidence tied to an inquiry. No mass image-generation pass is warranted.

## Priority visual enrichments by grade
- **Grade 5:** start from the approved reference lesson. Add a properly attributed historic/geographic map or source artifact only if it supports the question and is accessible.
- **Grade 6:** use images of artifacts, sites, and responsibly scaled maps alongside diagrams of ancient societies and trade; distinguish later reconstructions from original objects.
- **Grade 7:** where relevant, add real geographic maps with legends, dates and scales to supplement deliberately unscaled relationship schematics.
- **Grade 8:** cite a dated document, engraving, map or other source when students are asked to make evidence-based claims about the early United States.
- **Grade 9:** prioritize verifiable sources for the Spanish-American War, Reconstruction, labor, suffrage, the two world wars and civil rights; never imply a modern diagram is period evidence.
- **Grade 10:** prioritize constitutional document facsimiles, official institutional diagrams, legislative records and election maps whose dates and provenance are clear.
- **Grade 11:** prioritize contrasting period maps, translated texts, artifacts and carefully labeled documentary images for global cases; corroborate visual claims.
- **Grade 12:** make methodological visuals meaningful by contrasting original records/datasets with interpretation, and require provenance, limits and alternative explanations.

## Specific documented risks from the companion Black History image inventory
See `docs/qa/2026-12-06-black-history-imagery-inventory.md`. All 32 Black History lesson heroes reference artwork; three deserve targeted content review for chronological or topical fit: Early Republic using Emancipation Proclamation, colonial North America using Haitian Revolution artwork, and Black Innovation using a generic Industrial Transformation illustration. Their use was left unchanged pending appropriate source selection.

## Rules for new additions
1. Do **not** overwrite finished lessons, diagrams, assessments, or approved course banners.
2. Provide title, maker/creator, date, original collection/item URL, reuse status, and meaningful accessible alternative/context for every source visual.
3. Keep authentic historical records distinct from AI-created interpretive art; do not label generated art as documentary evidence.
4. Check the published image itself, at desktop and phone widths, after each bounded change.
5. Maintain a visual source-to-claim ledger; additions should teach a concrete inquiry skill rather than fill space.

## Verification and limits
- **Pass:** 206/206 Grades 6–12 data records have `visual` metadata; SVG-rendering code identified in each corresponding engine; Grade 5's separate 23-lesson arrangement documented; eight History Hub banner references previously identified.
- **Not tested here:** exhaustive 229-lesson loaded browser images, browser console, image fetch success, attribution rights, source-to-image fidelity, color contrast, alt text within every visual, screen readers, Safari/iOS, actual deployment.
- **Publication status:** this report is an audit artifact only; no live-site visual assets were changed.
