# Examine the Past — New Regional History and Independent Advanced Study Build
**Date:** December 9, 2026
**Status:** First lessons and full course maps committed; remaining lessons and formal browser QA outstanding.

## Course-development decisions
- Preserve the completed Grades 5–12, African History and African American History curricula and their release QA process. No duplicate work.
- For new independent-history electives, use accessible student text at approximately Grades 6–8 reading, but let any age group pursue more demanding historical reasoning.
- Two semesters per new cultural/history pathway. Each course map lists four units per semester, **eight units per course**.
- Each *completed* lesson includes eight instructional sections: Goals for Learning, Introduction, Guided Practice, Independent/Group Practice, Assessment, Closure, Extensions, Sources.
- Include assessments **during** lesson writing, not as an afterthought. Automatic scoring is limited to objectively checkable concept/matching/sequencing/evidence items. Written argument requires a human-reviewed rubric.
- Advanced independent exam skills differ from the general electives: accessible scaffolding, but genuinely high-school/introductory-college reasoning and original examination-style writing tasks.

## New course maps (4 × 8 = 32 planned units)
1. `/lessons/curriculum/native-american-history/` — Native nations of present-day United States, nation-specific perspectives, sovereignty, histories and continuity.
2. `/lessons/curriculum/latin-american-history/` — Latin America and Caribbean histories across distinctive countries, including Indigenous and Afro-Latin American perspectives.
3. `/lessons/curriculum/asian-american-history/` — Asian American community histories, immigration and exclusion, war and refuge, law, cultural expression and the present.
4. `/lessons/curriculum/indian-american-history/` — new separate course, focused on Americans connected to India through family or migration. **Indian American is not interchangeable with Native American**. This more focused course can share authenticated source records with Asian American history without cloning its lessons.

Existing `indigenous-histories-of-the-americas` and `hispanic-american-history` are separate outlines with different geographic or diaspora scopes and were not overwritten.

## First completed independent inquiry lessons (4)
- `/lessons/curriculum/native-american-history/living-native-nations-and-sovereignty/`
  - Smithsonian National Museum of the American Indian, Native Knowledge 360°.
- `/lessons/curriculum/latin-american-history/independence-and-whose-freedom/`
  - National Park Service, Sister Revolutions; Digital Public Library of America, Latin American Revolutionaries.
- `/lessons/curriculum/asian-american-history/immigration-laws-and-community-response/`
  - National Archives, immigration from Asia and Pacific; Smithsonian Asian Pacific American Center.
- `/lessons/curriculum/indian-american-history/bhagat-singh-thind-and-citizenship/`
  - National Park Service, Bhagat Singh Thind; Cornell Legal Information Institute, `United States v. Bhagat Singh Thind`.

Each first lesson has a unique historical reading and task, seven autoscorable checks (one multiple-choice, two matching, three sequencing, one supported conclusion), an evidence-comparison activity, and a 4-point argument rubric. The questions are not duplicated across courses. The shared client script `assets/etp-new-history-pathways-checks.js` provides accessible feedback and reset without grading historical writing automatically.

After an initial grade-level screening flagged overly complex sentences, the four first student readings were rewritten for better access. A rough mechanical Flesch-Kincaid spot-check now estimates ~5–6 for their guided prose; that estimate is not a formal or independently tested readability certification. Other sections still have specialist terms and are scaffolded with sources and questions. The user target remains Grades 6–8, not a fixed student age.

## Independent advanced exam-skills track (3)
- AP U.S. History preparation: `/lessons/curriculum/ap-us-history-preparation/writing-historical-arguments/`
- AP World History: Modern preparation: `/lessons/curriculum/ap-world-history-preparation/historical-comparison/`
- AP U.S. Government and Politics preparation: `/lessons/curriculum/ap-government-preparation/civic-argument/`

Each former placeholder is now an original, complete **practice module**: identified historical/constitutional sources, context, concept self-check, evidence matrix, three-part short-answer, extended argument, six-point original rubric, and extension. Their parent page links now label them `Complete Practice Lesson`; other unfinished lesson links correctly remain in development.

### IMPORTANT AP legal/educational boundary
The College Board only permits schools to label courses “AP” after official authorization through AP Course Audit. Independent Examine the Past materials **must not advertise themselves as authorized AP classes, a source of credit, an official College Board exam or an exam score prediction**. Its AP-named course pages now explicitly call themselves independent *exam skills preparation* and link to College Board requirements.
- https://apcentral.collegeboard.org/courses/ap-course-audit/about
- https://apcentral.collegeboard.org/courses/ap-united-states-history/exam
- https://apcentral.collegeboard.org/courses/ap-world-history/exam
- https://apcentral.collegeboard.org/courses/ap-united-states-government-and-politics/exam
The College Board announced short-answer and long-essay updates to History exams beginning May 2027. Recheck format before subsequent advanced product revisions.

## Validation completed
- Re-fetched all seven lesson files: **8/8 instructional sections present in each**.
- Every lesson contains an assessment form and loads the shared check script.
- General electives contain **7 scoreable exercises each**; advanced modules contain an original self-check, short-answer and extended writing rubric.
- Shared assessment JavaScript parses successfully.
- The four new course overviews contain **eight planned units each** and link to their actual completed introductory lessons.
- Main History Hub now links to all four new course maps and three advanced practice examples.
- Existing course cards may still say Coming Soon for the **complete** curriculum, which is accurate. The new lesson samples must not be described as 32 finished units or eight finished courses.

## Remaining development and QA
1. Complete research, readings, diverse activities, assessments and source-specific visual evidence for every *remaining planned lesson* across these four elective pathways.
2. Extend advanced preparation beyond the three first practice modules with authenticated data/court comparisons and updated original item formats.
3. Test all seven new lessons in deployed Chrome mobile/desktop, scoring/reset, focus, navigation, source links and reading accessibility. Source-level checks do not prove live browser functionality.
4. Perform source-to-claim verification, specialist sensitivity/review for Indigenous and migration topics, image rights and sales/product QA before a curriculum is marked for purchase.
5. Preserve prior ten curricula as developed with outstanding release QA; do not rework without reproduced defects.

## Release decision
**This build delivers four complete introductory lessons, 32 planned course units, and three complete advanced practice modules. It does not deliver four sale-ready full courses or authorized AP coursework.** No manual review is required of the user for further development; all remaining technical and research QA feasible through tools should continue automatically in subsequent builds.
