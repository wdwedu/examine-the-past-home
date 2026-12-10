# Examine the Past — Eighth Lesson Build / Four Cultural-History Pathways
**Date:** 2026-12-10

## Deliverables
Four fully authored independent historical inquiry lesson pages, with individual source choices, student readings, guided and independent analysis, seven objectively scorable items each, and a written argument with an original 4-point human-scored rubric.

| Curriculum | New Lesson 8 | Unit map |
|---|---|---|
| Native American History | `alcatraz-occupation-and-native-self-determination/` | Unit 7: Self-Government, Legal Change and Activism |
| Latin American History | `chile-1988-plebiscite-and-return-to-democracy/` | Unit 8: Modern Latin America, Environment, Culture and Democracy |
| Asian American History | `third-world-liberation-front-and-ethnic-studies/` | Unit 7: Coalitions, Activism and Cultural Expression |
| Indian American History | `first-days-oral-histories-and-indian-american-identity/` | Unit 8: Indian American Voices, Differences and Contemporary Debates |

All lessons have the standard eight instructional sections, including Goals, Introduction, Guided Practice, Independent/Group Practice, Assessment, Closure, Extensions, and Historical References. They are linked from the appropriate course maps.

## Historian's framing / source boundaries
- **Alcatraz (1969–1971):** distinguish protest goals, the occupation and its legacy. The nineteen-month occupation began Nov. 20, 1969 and ended June 1971; preceding brief occupation attempts existed. Source: NPS Alcatraz histories:
  https://www.nps.gov/alca/learn/historyculture/we-hold-the-rock.htm
  https://www.nps.gov/goga/learn/historyculture/alcatraz-occupation.htm
  https://www.nps.gov/articles/000/redpower50.htm
- **Chile (1988 plebiscite):** about 55% voted 'No' to extending Pinochet's rule on Oct. 5, 1988, followed by an election in 1989 and a civilian president in March 1990. Distinguish a vote from full democratic transition. Sources:
  https://guides.loc.gov/chilean-diaspora-us/return-to-democracy
  https://tile.loc.gov/storage-services/service/ll/llglrd/2021699549/2021699549.pdf
  https://guides.loc.gov/law-chile
- **Third World Liberation Front (1968–69):** original historical term used by student coalitions. Different coalitions and institutional outcomes at San Francisco State and UC Berkeley; do not conflate their dates or presume every group's demands were the same. Sources:
  https://twlf.berkeley.edu/history
  https://twlf.berkeley.edu/node/57
  https://www.foundationsandfutures.org/chapter/asian-american-activism/module-2-education-for-liberation-asian-americans-and-third-world-studies/
- **SAADA First Days:** personal testimony, a dated official immigration record, and oral-history ethics provide different types of evidence. The SAADA project expanded to stories beyond South Asian communities; do not claim all contributors are Indian or that all Indian Americans are migrants. Sources:
  https://www.saada.org/explore/community/firstdays/about
  https://www.saada.org/resources/educators/oral-history-migration-and-the-archive
  https://www.saada.org/resources/learners/introduction

## Assessment design and technical verification
- 7 auto-check items per lesson: one concept multiple-choice, two vocabulary matches, three chronological/evidence selections, and one supported-conclusion multiple-choice.
- Distinct independent evidence tasks: policy demand vs actual outcome; campaign poster vs election-law record; student leaflet vs later university history; oral-history memory vs formal record, with consent requirements.
- Human-reviewed written arguments require a defensible claim, two named source details, explanation, and limitation/alternative viewpoint. The site does not auto-grade essays.
- `scripts/check_new_history_pathways.py` and `scripts/check_new_history_pathways_browser.mjs` updated to **35 total authored modules**: 32 cultural-history lessons (eight per course) plus three advanced-practice modules.
- Browser QA runs on desktop (1280×840) and mobile (390×844) Chromium; **70 expected test cases** for scoring, incorrect-answer feedback, reset behavior and page loading. Review actual GitHub Actions success before stating pass.
- All four course maps have **eight planned units each**. Eight completed lessons in a curriculum are **not the same as eight fully completed units**. Several planned units and additional lesson/assessment work remain.
- Past developed Grades 5–12, African History and African American History courses were not changed. Screen-reader, Safari, formal source-to-claim scholarly review and external site reliability remain separate release gates.

## Recommended next stage
Audit current lesson coverage against each planned unit (rather than assuming all units contain a completed lesson), prioritize missing geographic/time/people perspectives and assessment diversity, then continue content development without duplicating existing lessons. Independently verify institutional external links and source claims before sale-ready certification.
