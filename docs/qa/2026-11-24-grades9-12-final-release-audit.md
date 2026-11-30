# Examine the Past — Grades 9–12 Final Release Audit
**Audit date:** November 24, 2026
**Overall decision: EDITORIAL AND REPOSITORY STATIC QA PASSED; FULL CLASSROOM RELEASE NOT CERTIFIED.**

The word "final" means this is the final consolidated audit after the Grade 12 editorial build, **not** that unresolved source, accessibility, Maryland indicator mapping or live-browser gates have passed.

## Follow-up build · November 24, 2026

- All 16 Grade 11–12 units now have six Part A questions each (66 Grade 11, 30 Grade 12). The three added questions per unit assess interpretation, application or evidence selection. Previous response positions and answer keys carry over.
- The 12-point teacher rubric now describes the evidence for each score level. Parts B and C are assessed separately from the automatic Part A score. Grade 12 retains the documented senior research product.
- Static validation passed for 96 distinct prompts and answer keys. A simulated-DOM test exercised scoring, feedback, saved responses, copying and clearing across all 16 units. Desktop and mobile classroom acceptance and assistive-technology testing remain release gates.
- The source ledger records four passage- or record-level findings. The scarcity lesson now links the relevant opportunity-cost textbook section. The Maryland crosswalk identifies four exact objectives and the evidence still needed for full alignment.
- The four courses remain interactive drafts. Full source verification, official alignment review, accessibility, and summative validity remain open.

### Source verification and browser follow-up · November 24, 2026

- Reviewed nine additional claims. Eight are supported at the scope described in the [source ledger](2026-11-24-grades9-12-source-to-claim-ledger.md). The Soviet Union row is partial because the departure chronology is documented and the evidence needed to compare economic and political causes is incomplete.
- Added item-level readings to four lessons. These cover the 1938 Fair Labor Standards Act, the Versailles treaty clauses, the market equilibrium model and the demographic balancing equation.
- In public desktop Chromium, Grade 9 Unit 9.9 and Grade 10 Unit 10.7 rendered their forms and reported incomplete submissions with a pending total. The Grade 11 picker moved from 11.10 to 11.11 and updated the address. These checks used the current deployment.
- Added a Playwright check for the review branch covering assessment scoring and reset across 36 units at desktop and mobile widths, plus saved responses, unit isolation and desktop clipboard for Grades 11–12. All 36 unit assessments passed at both viewport settings in [GitHub Actions run 45517830828](https://github.com/wdwedu/examine-the-past-home/actions/runs/45517830828) on the review build. It does not cover iOS Safari, screen readers, or lesson reading accessibility.

### Maryland alignment follow-up · November 24, 2026

Grade 11 Units 11.8–11.10 (World War I through the Cold War) now connect 12 lessons to 11 specific objectives in the Maryland Modern World History Framework. The Standards and Objectives panels name what students are expected to learn. Closure asks them to demonstrate it. The three unit assessments add a written argument and guidance for teachers on what to look for. The [standards crosswalk](2026-11-24-grades9-12-maryland-standards-crosswalk-queue.md) identifies the cases assessed and the ones still needed.

The [browser check](https://github.com/wdwedu/examine-the-past-home/actions/runs/45519906121) passed at desktop and phone widths on the review build. It verified that the 12 lesson pages display the Maryland objectives and exit tickets and that the three unit assessments display the new writing prompts, source links and teacher guidance. The 36 assessment behavior checks also passed.

This update does not close the Maryland release gate. The 28 other Grade 11 lessons and the remaining Grades 9, 10 and 12 objectives still need lesson-level review. That includes district or local elective expectations where appropriate.

### Maryland alignment follow-up · November 25, 2026

Units 11.5–11.7 and 11.11 add 15 Grade 11 lesson maps, each with a Maryland objective and a matching student task. Four unit assessments add focused written arguments. The running total is 27 of 40 Grade 11 lessons and seven of 11 Grade 11 unit assessments. The [standards crosswalk](2026-11-24-grades9-12-maryland-standards-crosswalk-queue.md#progress-and-remaining-work--november-25-2026) lists the 13 remaining Grade 11 lessons by unit, exact work by grade, and the course-level coverage gaps to check after lesson mapping.

The [desktop and phone-width browser checks](https://github.com/wdwedu/examine-the-past-home/actions/runs/45613777281) passed for all 36 unit assessments and the objectives and closing tasks in all 27 mapped Grade 11 lessons. The written arguments and teacher guidance were also checked in all seven mapped units.

The source ledger currently has 123 open claims, five partly verified claims, and eight supported claims. This mapping batch supplements the lesson readings. Full source verification remains open.

### Grade 11 lesson mapping completed · November 25, 2026

The final Grade 11 batch covers 13 lessons in Units 11.1–11.4, with four topic-specific unit writing tasks and teacher guidance. Across Grade 11, 36 lessons use specific Maryland history objectives and four use Standard 6.0 inquiry skills. All 40 have closing tasks and success criteria. The [tracker](2026-11-24-grades9-12-maryland-standards-crosswalk-queue.md#progress-and-remaining-work--november-25-2026) identifies the outstanding course-level coverage review, including omitted content objectives and named cases.

The [browser checks](https://github.com/wdwedu/examine-the-past-home/actions/runs/45619611080) passed for all 36 unit assessments and the objectives and closing tasks on all 40 Grade 11 lesson pages at desktop and phone widths. They also checked the writing tasks and teacher guidance for all 11 Grade 11 units. The course coverage inventory links 30 of the 83 state content objectives to a designated task and identifies 53 for follow-up. Some linked objectives still require additional named cases.

### Grade 11 coverage expansion · November 25, 2026

Eight case studies expand the course on six lesson pages. Seven previously unlinked objectives now have a student task and review criteria. A five-power Atlantic comparison adds depth to MWH.1.2.a. The tracker now shows 37 of 83 numbered objectives with a designated task, including all nine in Section 1. Course-level coverage for all named regions and cases remains open.

The source ledger adds two supported claims and one partly verified claim. It now records 120 open claims, six partly verified claims, and ten supported claims.

The [browser checks](https://github.com/wdwedu/examine-the-past-home/actions/runs/45708010891) passed at desktop and phone widths. They covered the 40 Grade 11 lesson pages, all 36 high-school unit assessments, and navigation, reading content, source links, and editable response fields for all eight new case studies. The link checks confirmed the destinations listed on the pages. They do not establish external source availability on school networks or assistive-technology conformance.

### Grade 11 industrialization, imperialism, and nationalism · November 25, 2026

Twelve new case studies give the previously unlinked Section 2 objectives a designated student task. Grade 11 now links 49 of 83 content objectives to a task, including all 34 numbered objectives in Sections 1 and 2. The [Maryland tracker](2026-11-24-grades9-12-maryland-standards-crosswalk-queue.md#grade-11-course-coverage-by-maryland-objective) lists 21 objectives still open in Section 3 and 13 in Section 4. A designated task can cover only part of an objective.

The source ledger now records 118 open claims, six partly verified claims, and 12 supported claims.

The [browser run](https://github.com/wdwedu/examine-the-past-home/actions/runs/45728795760) passed at desktop and phone widths for all 40 Grade 11 lessons, all 20 case studies, and all 36 high-school unit assessments. For the case studies, it checked in-page navigation, visible reading and prompt text, the displayed source destinations, and editable response fields.

### Grade 11 world wars, independence, and the Cold War · November 25

The draft adds 21 Grade 11 Guided Practice case studies across 11 lessons. All 32 Maryland Section 3 objectives now have a designated student task, bringing the course total to 70 of 83. A designated task can cover only part of the objective. The [Maryland tracker](2026-11-24-grades9-12-maryland-standards-crosswalk-queue.md#grade-11-course-coverage-by-maryland-objective) lists all 13 unlinked Section 4 objectives and records the location of each new case study.

The [browser run](https://github.com/wdwedu/examine-the-past-home/actions/runs/45732611621) passed for 40 Grade 11 lessons, 41 case studies, and 36 unit assessments at desktop and phone widths in Chromium. Case-study checks covered navigation, displayed readings and prompts, source destinations, and editable response fields.

Three Grade 11 claims gained supporting passages in the source ledger. The ledger now records 115 open claims, six partly verified claims, and 15 supported claims.

### Grade 11 globalization and human rights · November 25

This build adds 13 case studies to six Grade 11 lessons. All 17 Maryland Section 4 objectives have a designated student task, and the course links all 83 numbered content objectives to tasks. The [Maryland tracker](2026-11-24-grades9-12-maryland-standards-crosswalk-queue.md#grade-11-course-coverage-by-maryland-objective) lists where students respond and identifies named cases and skills that require a fuller review.

The source ledger adds supporting passages for the United Nations and the Universal Declaration of Human Rights. It now records 115 open claims, four partly verified claims, and 17 supported claims.

The [desktop and phone-width Chromium run](https://github.com/wdwedu/examine-the-past-home/actions/runs/45738369604) passed for all 40 Grade 11 lesson pages, 54 case studies, and 36 high-school unit assessments. It checked in-page navigation, displayed readings and source destinations, and editable response fields. Safari, assistive technology, and public deployment acceptance remain open.

### Grade 9 Reconstruction review, Gilded Age, and Progressivism · November 26

Nine Grade 9 lesson pages now show a Maryland framework objective and a matching exit ticket with linked sources and criteria. The opening eight lessons cover Units 9.1 and 9.2. The ninth compares Mendez and Brown in Unit 9.9. Reconstruction is labeled as prior-grade review, Big Business as a bridge-unit match, and the other seven as high-school content matches. Thirty-six Grade 9 lesson mappings remain. Three Grade 9 claims gained supporting evidence. The ledger now records 112 open, four partly verified, and 20 supported claims.

The [desktop and phone-width Chromium run](https://github.com/wdwedu/examine-the-past-home/actions/runs/45813111861) passed for the nine updated Grade 9 lessons, all 40 Grade 11 lesson pages and 54 case studies, and all 36 high-school unit assessments. The Grade 9 checks covered framework and source destinations, the link to Closure, the Mendez–Brown reading, and editable exit tickets.

### Grade 9 Imperialism and Expansion · November 26

Unit 9.3 adds Maryland objectives USH.1.2.a–d to all three lessons. The guided readings and exit tickets cover motives for expansion, causes and outcomes of the war with Spain, Hawaiʻi and the Philippines, and U.S. involvement in Panama, China, and Japan. The unit assessment now asks students to interpret the territorial terms of the Treaty of Paris and compare consequences across cases. The final-assessment links in all Grade 9 lessons now open their scored assessment pages. This brings Grade 9 to 12 of 45 mapped lessons. The source ledger records 109 open, four partly verified, and 23 supported claims.

### Grade 9 World War I · November 26

Unit 9.4 now addresses USH.2.1.a–g through three source-linked exit tickets and a revised scored assessment. The July Crisis lesson compares two 1914 diplomatic reports and establishes the international context. The updated assessment examines neutrality, the 1918 Allied offensive, mobilization, restrictions on dissent, constitutional change and League membership. The Red Scare case introduces immigration enforcement and repression. Course-level review still needs evidence of surveillance and effects across more groups. Grade 9 now has 15 of 45 lessons with exact mappings. The source ledger records 106 open, four partly verified, and 26 supported claims.

### Grade 9 The Roaring Twenties · November 26

Unit 9.5 adds four source-linked readings and exit tickets addressing USH.2.2.a–g. Topics include women’s changing roles, the Scopes trial, Black cultural and political organizing, citizenship and immigration, Prohibition’s results, and the car market. The revised scored assessment includes three primary statutes and a historical estimate of drinking during Prohibition. The USH.2.2.e task uses selected cases. Broader effects across groups remain open. Grade 9 now has 19 of 45 lessons with exact mappings. The source ledger records 102 open, four partly verified, and 30 supported claims.

### Grade 9 Great Depression and New Deal · November 27

Unit 9.6 adds four focused readings and exit tickets addressing USH.2.3.a–d. Students distinguish the market crash from later banking panics, compare the effects of unemployment, drought and discrimination, and use dated evidence to evaluate who benefited from New Deal programs and when. The scored assessment includes the original Wagner Act and a bank-suspension data source. Grade 9 now has 23 of 45 lessons with exact mappings. The source ledger records 99 open, four partly verified, and 33 supported claims.

### Grade 9 World War II · November 27

Unit 9.7 adds source-linked readings and exit tickets to the five existing lessons and maps USH.2.4.a–f and USH.2.5.a–c. It compares prewar expansion, U.S. entry, the Holocaust and U.S. rescue policy, home-front mobilization and incarceration, and military decisions and postwar institutions. The assessment adds the United States Holocaust Memorial Museum’s refugee-policy history to the packet. The home-front task uses Japanese American incarceration as its Asian American case. The postwar task checks the institutions’ distinct roles and early examples. Broader impact evaluation remains open. Grade 9 now has 28 of 45 lessons with documented mappings. The source ledger records 94 open, four partly verified, and 38 supported claims.

### Grade 9 Cold War · November 27

Unit 9.8 adds source-linked readings and exit tickets to all four existing lessons. It addresses USH.3.2.a–f and selected Vietnam objectives in USH.3.4. New evidence includes opposing diplomatic views, the Korean armistice, U.S. loyalty policy, civil-defense material, a Cuban diplomatic perspective, and Vietnam-era student protest. Broader antiwar effects, Korean firsthand perspectives, and Vietnam–Watergate reform links remain open. The revised assessment uses a Cuban Missile Crisis document and a written comparison of containment in different regions. Grade 9 now has 32 of 45 lessons with documented mappings. The source ledger records 90 open, four partly verified, and 42 supported claims.

### Grade 9 Civil Rights and Social Change · November 27

Unit 9.9 retains the Brown and Mendez comparison, corrects the signing date of Executive Order 10730, and adds four source-linked exit tickets. The five lessons cover selected cases for seven USH.3.3 objectives. The revised assessment tests evidence of organizing, implementation, and voter registration. Further coverage across freedom movements and the broader outcomes of Great Society and immigration policy remains open. Grade 9 now has 36 of 45 lessons with documented mappings. The source ledger records 86 open, four partly verified, and 46 supported claims.

### Grade 9 America in the Late Twentieth Century · November 27

Unit 9.10 adds source-linked exit tickets across the four existing lessons. They address selected cases for ten Maryland objectives. The scored assessment retains its 27-point structure and asks students to weigh evidence from the Nixon tape and federal Census data alongside the other documents. Grade 9 now has 40 of 45 lessons with documented mappings. The source ledger records 82 open, four partly verified, and 50 supported claims. The Maryland tracker records the remaining scope of the unit’s composite objectives.

### Grade 9 The United States in the Twenty-First Century · November 28

Unit 9.11 adds source-linked exit tickets across the four existing lessons. The lessons address selected cases for six Maryland objectives. The 27-point assessment uses a congressional authorization, federal survey results, a Supreme Court ruling, and the Paris Agreement. All 11 Grade 9 units have been reviewed. Grade 9 now has 44 of 45 lessons with documented mappings. The July Crisis lesson serves as background for U.S. entry into World War I. The crosswalk lists outstanding objective coverage and evidence breadth. The source ledger records 78 open, four partly verified, and 54 supported claims.

### Grade 10 Foundations of Democracy · November 28

Unit 10.1 adds three revised lessons and source-based exit tickets about founding arguments and political participation. The 27-point assessment incorporates the 1777 Massachusetts petition for freedom and the Seventeenth Amendment as primary evidence. The Grade 10 crosswalk now has four documented lesson matches, including the earlier partial elections match. The source ledger records 75 open, four partly verified, and 57 supported claims. The next unit takes up the Articles of Confederation and the Constitution.

### Grade 10 The Constitution · November 28

Unit 10.2 refines four lessons with source-specific readings, exit tickets and teacher review criteria. Cases cover federal taxing power, apportionment, federalism, vetoes, judicial review and amendments. The 27-point assessment uses the Articles of Confederation, Constitution, Tenth Amendment and Marbury. The source ledger now records 71 open, four partly verified, and 61 supported claims. The next unit is 10.3 on the legislative branch.

### Grade 10 The Legislative Branch · November 28

Unit 10.3 connects three existing lessons and their exit tickets to legislative organization, procedure, and oversight. It compares congressional, Maryland, and Charles County legislative responsibilities. The 27-point assessment uses H.R. 3076 committee and voting records, the enacted statute, and a postal inspector general audit. The Grade 10 tracker now records ten lesson tasks across Units 10.1–10.3 and the earlier partial elections match. The source ledger records 68 open, four partly verified, and 64 supported claims.

### Grade 10 U.S. Civics and Government · November 30

The course now presents its own learning goals, evidence tasks, and teacher notes. All 31 lessons have an objective, a source-linked exit ticket, and success criteria. The six assessments in Units 10.4–10.9 use primary and institutional records tied to their civic tasks. The approved lesson sequence and the 27-point scoring model remain in place. The ledger documents one checked claim per Grade 10 lesson. Across Grades 9–12 it records 48 open, four partly verified, and 84 supported claims. Public deployment and classroom implementation are separate review steps.

The scorecard and gates below record the original audit baseline.

## Executive scorecard
| Grade | Lessons | Units | Distinct lesson checks | Source records | Mean context-panel reading |
|---|---:|---:|---:|---:|---:|
| 9 US History | 45 | 11 | 135 | 101 | 178 words |
| 10 Civics/Government | 31 | 9 | 93 | 108 | 185 words |
| 11 Modern World | 40 | 11 | 120 | 132 | 218 words |
| 12 Social Studies Electives | 20 | 5 | 60 | 65 | 220 words |
| **TOTAL** | **136** | **36** | **408** | **406** | — |

**Unique reference URL strings across all four grades:** 209. This is the count of distinct link strings, NOT 209 links confirmed live and NOT 209 item-level source passages verified.

### Static pass (confirmed from the committed repository)
- 136/136 lessons have three narrative panels, three investigation steps, three check questions and at least one attributed source record.
- 408/408 lesson-check prompts are unique within each grade; all have three distinct options, numeric answer index 0–2 and no detected duplicate response options.
- All 406 source records contain title, creator, date or dating note, source type and an HTTPS URL. This is metadata completeness, not documentary accuracy.
- Shared upper-secondary lesson loader, formal assessment loader, and history-hub loader parse as JavaScript. Grade 11 unit ordering for 11.10 and 11.11 was corrected earlier.
- Grade 12 gained 20 individualized historical/social-science reading sets and 60 distinct knowledge checks, rather than templated explanations, plus 700–1,000-word extended inquiry expectation (or an equivalent documented product), source dossier, alternate explanation and revision.
- Formal Grade 12 assessments now ask for **three** attributed records from at least two independent origins; teacher review remains mandatory.

## Release gate 1: Exact source-to-claim verification — **OPEN / NOT CERTIFIED**
Tracking document: `docs/qa/2026-11-24-grades9-12-source-to-claim-ledger.md`, with **136 lesson-specific review rows**.

A machine check can confirm metadata and link syntax, not that an original passage supports a lesson claim. Each row needs:
1. Original item-level page / document / statute section / treaty article or dataset code;
2. Original creator, date, translation/edition and accurate source genre;
3. Passage or record identity that supports the specific claim, not only related general background;
4. A second independently produced source or explanation for corroboration and diverse perspectives;
5. Usable student link, image/text alternative and copyright/reuse assessment;
6. An editor's dated decision with correction where required.

**Limited actual public source spot checks:** 
- U.S. National Archives *Brown v. Board of Education* page displays May 17, 1954, original opinion and explicit Fourteenth Amendment reasoning. This corroborates a Grade 9 claim about the decision. It does not establish immediate compliance across every district.
- National Archives Amendments 11–27 page contains the Twelfth Amendment and its June 15, 1804 ratification. It corroborates the Grade 10 correction regarding elector balloting, but not current election administration.
- United Nations Charter page and a Founders Online Abigail Adams record could not be fetched via the available public web retrieval method (403 or restricted). This is **unverified access**, not proof the links are broken.
- World Bank indicator NY.GDP.PCAP.KD is *GDP per capita in constant 2015 US$*, and therefore is **not a purchasing-power-parity series** or an individual income distribution. Grade 12 claims must not conflate them.
- Museum collections, research portals, translated historical texts and documentary guides still need item-level checking before classroom publication as primary records.

**Decision:** BLOCKED pending exact source-level signoff; the source ledger is an actionable queue, not an assertion that all 136 claims were validated.

## Release gate 2: Reading level and accessibility — **PARTIAL / OPEN**
- Distinct depth expectations are in the reading tasks: Grades 9–10 guided evidence and knowledge building; Grade 11 competing interpretations and corroboration; Grade 12 independent investigation, method critique and longer written argument.
- Narrative context panel length by grade is 178, 185, 218 and 220 words on average respectively. The context panels **are not intended to be the total assigned historical reading**.
- Grade 12's higher rigor resides in primary/secondary readings and capstone tasks, **not merely its word count**. No Lexile, comprehension study or controlled student usability study has been done.
- A full WCAG 2.2 AA check has **not** been performed. Test keyboard-only completion, visible focus, logical headings, form labels, fieldset/legend grouping, error announcements, timer accessibility, zoom/reflow at 200% and 400%, contrast, alt text, captions and mobile screen-reader navigation.
- The site's JavaScript generates fieldsets, labels and status regions in some assessment components; this is a positive static indication, **not** WCAG conformance proof.
- Sensitive Holocaust, slavery, forced migration, racism and war materials need age-appropriate excerpts and safe, accurate presentation.

**Decision:** OPEN for independent reader/accessibility and live device tests.

## Release gate 3: Maryland standard-by-standard alignment — **PARTIAL / OPEN**
Tracking document: `docs/qa/2026-11-24-grades9-12-maryland-standards-crosswalk-queue.md`, with **136 proposed domain rows**.

Relevant official sources:
- Maryland Social Studies standards page: `https://msde.maryland.gov/academics-0/curriculum-academic-standards/social-studies`.
- Maryland Curriculum & Academic Standards includes the **2025 social studies frameworks**, including high-school Modern World History.
- Maryland grades 9–12 disciplinary literacy: `https://marylandpublicschools.org/programs/documents/ela/disciplinaryliteracystandards/grades9-12disciplinaryliteracyframeworkreadinghistorysocialstudies.pdf`.
- Common Core RH.11–12 / WHST.11–12 define independent source reading, evaluation of conflicting claims and evidence-based writing.

The crosswalk currently offers **broad topical domains only** (History, Civics, Geography, Economics, Skills and Processes). **No claim of exact indicator-by-indicator state or Charles County approval** is made. The Grade 12 elective structure may need local-course expectations rather than being treated as one statewide stand-alone Grade 12 curriculum.

**Decision:** OPEN until each objective and assessment is mapped to a verified current framework indicator and teacher/district approver signs off.

## Release gate 4: Browser functionality — **PARTIAL PUBLIC REACHABILITY; INTERACTIVE QA OPEN**
Direct public web retrieval results:
- `https://examinethepast.com/` loads as the home page.
- Grade 9 course page `https://examinethepast.com/lessons/curriculum/grade-9-united-states-history/` loads, listing 11 units and 45 lessons.
- The individual Spanish-American War lesson HTML loads, but the retrieved output says **'Enable JavaScript to view the complete learning objectives and lesson navigation.'** The web retrieval method did not execute the interactive app.
- A Grade 9 assessment page responds with a loading shell only via the crawler.
- Direct public retrieval of the Grade 10/11/12 course paths and upper-secondary assessment paths failed in this environment; this is not sufficient evidence of 404 or a working browser page.
- Therefore **no real end-to-end user interaction, score validation, storage persistence, touch/mobile or keyboard acceptance test has been completed**. Do not claim these have passed.

Required manual/Cloud Browser acceptance script, executed for **each of Grades 9–12**:
1. Open course page; navigate first, middle and last lesson and unit using header, back, forward and course directory.
2. Confirm three panels, sources, vocabulary, visuals, timing, tasks, answer selection and feedback load without console or network errors.
3. In assessment center, select first, middle and last unit; check that 11.10 and 11.11 appear in correct order.
4. Enter known correct and incorrect multiple-choice answers; verify feedback and score, and confirm writing is NOT automatically scored as teacher-level mastery.
5. Save, refresh, revisit, copy and reset answers; check persistence in the same browser and nonpersistence in a new browser profile.
6. Test desktop Chrome, mobile Chrome and Safari, keyboard-only, screen reader, text scaling, landscape and reduced-motion settings.
7. Open at least two real external source links per sampled unit and test alternate access for blocked institutions.
8. Exercise home/course/lesson/back navigation and all page transition effects at normal and reduced motion.

**Decision:** BROWSER RELEASE BLOCKER — runtime interactions not independently verified.

## Release gate 5: Assessments — **STATIC PASS; CONTENT AND RUNTIME ACCEPTANCE OPEN**
- Grade 9: 135 distinct embedded lesson checks; 11 unit assessment entry points are linked on the public course directory, but their full end-to-end question coverage and score behavior were not exhaustively tested in this audit.
- Grade 10: nine formal unit assessments with six MCQs each (**54**), three source-match prompts each, inquiry and supported-conclusion tasks. Source packet count corrected from fictional four items to actual three attributed mixed-type records.
- Grade 11: 11 formal units with **three** unique summative MCQs each (**33**), then source investigation and teacher-reviewed writing.
- Grade 12: five formal units with **three** MCQs each (**15**), plus 3-source dossier and a documented senior argument. This is **too few automatically scored questions per unit for a reliable stand-alone summative judgment**. The written/research rubric is central, not optional; future version should broaden content coverage or use a defensible performance-assessment scoring model.
- Grade 11 also needs more extensive formal assessment item coverage or validated written rubrics to judge mastery reliably.
- Automated answer-key structure passed for all 54 Grade 10, 33 Grade 11 and 15 Grade 12 formal MCQs. This is **not an independent test of every item's content validity or browser scoring**.
- For all grades, verify distractor plausibility, differing difficulty, standards distribution, scoring security, copy/save/reset, keyboard access, teacher rubric usability and any disabled controls.

**Decision:** OPEN for summative validity, content review, live scoring and consistency.

## Practical prioritized corrections before a certified classroom release
**P0 / required:** complete source-to-claim ledger, correct sources that are merely gateways or irrelevant; fix any live console/score failures and navigation errors; certify rights, accessibility and sensitive-material handling.
**P1 / academic:** exact Maryland indicator mapping; expand 11–12 unit assessment coverage and calibrate performance rubrics; review 9–10 lesson text complexity with authentic source excerpts.
**P2 / enrichment:** verify Grade 11/12 video placeholders and additional media; check print/download opportunities and long-form study aids.

## What was NOT established by this audit
- No 209-link live URL crawl with HTTP outcomes.
- No 136-lesson independent professional historical fact check.
- No officially approved Maryland/Charles County curriculum certification.
- No WCAG 2.2 AA certification.
- No successful end-to-end deployed Chrome/Safari/mobile browser acceptance test.

## Release recommendation
**Content revision: complete for Grades 9–12. Repository static QA: pass. Public release certification: HOLD pending P0 and P1 gates.** The web page can remain publicly accessible as an *interactive draft pending review* with no representation that it is error-free, officially aligned or independently validated.
