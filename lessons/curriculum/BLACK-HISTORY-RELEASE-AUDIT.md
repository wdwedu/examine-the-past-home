# Black History Courses — Release Acceptance Ledger
**Audit date:** December 3, 2026
**Scope:** African History (16 lessons) and African American History (16 lessons).
**Purpose:** Track evidence of actual acceptance rather than repeatedly classifying code existence as classroom-ready.

## Verification summary

| Requirement | Result | Evidence / limitation |
|---|---|---|
| All 32 lesson files exist | **PASS** | 32 individual lesson HTML files fetched from current GitHub default branch. |
| Eight core instructional headings | **PASS (32/32)** | Goals for Learning, Introduction, Guided Practice, Independent / Group Practice, Assessment, Closure, Extensions, Sources found in every file. |
| Navigation section exists | **PASS (32/32)** | Each has `g5-bottom` lesson/course navigation. One mislabeled link corrected in `the-kingdom-of-kush-and-the-nile-valley`. |
| External source links present | **PASS for presence (32/32)** | Every lesson has external source hyperlinks. This does **not** prove every link or claim correct. |
| Historical source confirmation | **PARTIAL** | Checked Met Museum Taharqo object, UNESCO Gebel Barkal, and other pertinent institutional resources; site-wide source-to-claim verification remains. |
| Lesson-specific standards crosswalk | **NOT CERTIFIED** | Course pages still say 'Standards mapping in development'; C3 references in lessons are not yet a complete standard-by-objective crosswalk. |
| Assessment accuracy and scoring | **NOT CERTIFIED** | Section presence verified; every prompt, interaction, rubric and score must still be checked against cited evidence. |
| Live browser desktop/mobile QA | **NOT TESTED** | No live end-to-end browser interaction evidence recorded in this pass. |
| Accessible navigation, color contrast and keyboard interactions | **NOT CERTIFIED** | Static markup inspected, but accessibility audit not completed. |
| Adoption-ready release approval | **NOT APPROVED** | Requires all mandatory rows above to pass. |

## Lesson-level structural inspection

All rows below mean **structural PASS only**—not historically audited or classroom certified.

| Course | Lesson | Structure | Historical / sources | Standards | Live QA |
|---|---|---|---|---|---|
| African History | 01 · the kingdom of kush and the nile valley | PASS | Pending | Pending | Pending |
| African History | 02 · nubian leadership and the twenty fifth dynasty | PASS | Pending | Pending | Pending |
| African History | 03 · ancient aksum and african trade | PASS | Pending | Pending | Pending |
| African History | 04 · african civilizations beyond egypt | PASS | Pending | Pending | Pending |
| African History | 05 · the ghana empire and west african trade | PASS | Pending | Pending | Pending |
| African History | 06 · sundiata keita and the mali empire | PASS | Pending | Pending | Pending |
| African History | 07 · mansa musa and the global significance of mali | PASS | Pending | Pending | Pending |
| African History | 08 · great zimbabwe and southern african development | PASS | Pending | Pending | Pending |
| African History | 09 · trans saharan trade networks | PASS | Pending | Pending | Pending |
| African History | 10 · african intellectual traditions and timbuktu | PASS | Pending | Pending | Pending |
| African History | 11 · women and leadership in african history | PASS | Pending | Pending | Pending |
| African History | 12 · african art religion and cultural systems | PASS | Pending | Pending | Pending |
| African History | 13 · the scramble for africa | PASS | Pending | Pending | Pending |
| African History | 14 · african resistance to colonial rule | PASS | Pending | Pending | Pending |
| African History | 15 · independence and decolonization | PASS | Pending | Pending | Pending |
| African History | 16 · modern african nations and global influence | PASS | Pending | Pending | Pending |
| African American History | 01 · african societies before the atlantic slave trade | PASS | Pending | Pending | Pending |
| African American History | 02 · the transatlantic slave trade | PASS | Pending | Pending | Pending |
| African American History | 03 · enslavement and resistance in colonial america | PASS | Pending | Pending | Pending |
| African American History | 04 · african cultural survival and transformation | PASS | Pending | Pending | Pending |
| African American History | 05 · free and enslaved black americans in the early republic | PASS | Pending | Pending | Pending |
| African American History | 06 · abolitionism and the underground railroad | PASS | Pending | Pending | Pending |
| African American History | 07 · african americans in the civil war | PASS | Pending | Pending | Pending |
| African American History | 08 · reconstruction and the struggle for citizenship | PASS | Pending | Pending | Pending |
| African American History | 09 · black institutions and community leadership | PASS | Pending | Pending | Pending |
| African American History | 10 · the great migration | PASS | Pending | Pending | Pending |
| African American History | 11 · the harlem renaissance | PASS | Pending | Pending | Pending |
| African American History | 12 · the civil rights movement | PASS | Pending | Pending | Pending |
| African American History | 13 · african american political leadership | PASS | Pending | Pending | Pending |
| African American History | 14 · black innovation education and entrepreneurship | PASS | Pending | Pending | Pending |
| African American History | 15 · black arts music and cultural movements | PASS | Pending | Pending | Pending |
| African American History | 16 · modern movements for equality and justice | PASS | Pending | Pending | Pending |

## Source checks actually performed
- [Metropolitan Museum of Art: Shabti of Taharqo](https://www.metmuseum.org/art/collection/search/544883): museum entry establishes the Kushite ruler, date and object; useful for AF1 lesson source A.
- [UNESCO: Gebel Barkal and the Sites of the Napatan Region](https://whc.unesco.org/en/list/1073/): documents archaeological sites, sacred structures and the Napatan/Meroitic eras; useful for AF1.
- [UNESCO: Archaeological Sites of the Island of Meroe](https://whc.unesco.org/en/list/1336/): documents architecture and cross-cultural exchanges; useful for AF1.
- [Smithsonian NMAAHC: Transatlantic Slave Trade](https://www.searchablemuseum.com/1514-1866-the-transatlantic-slave-trade/): institutional resource relevant to African American History AA1.
- SlaveVoyages estimates link was retrievable but is dynamically rendered; page retrieval alone does not verify displayed numbers.

## Next targeted acceptance work
1. Check every first-unit source against the specific claims in the lessons, recording a link and a supporting passage or object.
2. Map measurable objectives and assessments to an explicit C3-based and applicable standards crosswalk; do not imply authorization or jurisdictional adoption.
3. Check every interactive answer, scoring threshold and fallback against the actual instructional content.
4. Test full lesson navigation, dropdowns, assessments, keyboard use, phone viewport, and loading failures on deployed pages.
5. Record **PASS** or a concrete **FIX** ticket per lesson. Mark release ready only after all required checks.

**Maintenance:** Do not rewrite passing lessons. Repair documented defects in their existing files and update this ledger.
