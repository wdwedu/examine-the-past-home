# Examine the Past — Sixth History-Pathway Lesson Build
**Date:** December 10, 2026
**Status:** Four authored source-led lesson files and course links committed; static and browser QA tracked in CI.

## Scope
Author the sixth lesson in each of the four new cultural-history pathways without duplicating or overwriting any prior Grades 5–12, African History, African American History, or independent advanced-practice content. General reading is scaffolded for approximately Grades 6–8; deeper historical reasoning remains optional.

| Curriculum | Sixth completed lesson | Planned unit |
|---|---|---|
| Native American History | `zitkala-sa-citizenship-and-the-vote/` | Unit 7 — Self-Government, Legal Change and Activism |
| Latin American History | `mexican-muralism-and-public-memory/` | Unit 8 — Modern Latin America: Environment, Culture and Democracy |
| Asian American History | `filipino-world-war-ii-veterans-and-recognition/` | Unit 5 — War, Incarceration and Community Resistance |
| Indian American History | `h-gobind-khorana-and-scientific-collaboration/` | Unit 7 — Community Growth, Politics, Arts and Professional Life |

## Core evidence and historical limitations
- Native: Zitkala-Ša's activism and the Indian Citizenship Act of 1924; states still prevented many Native citizens from voting. U.S. citizenship must not be conflated with tribal citizenship, Native sovereignty or immediate access to the ballot.
  - https://www.nps.gov/articles/000/gertrude-simmons-bonnin-zitkala-sa-advocate-for-the-indian-vote.htm
  - https://americanindian.si.edu/nk360/about/essential-understandings
  - https://home.nps.gov/articles/2020-crash-course.htm
- Latin America: Mexican muralism expanded with government-backed work in the 1920s; artists Diego Rivera, José Clemente Orozco and David Alfaro Siqueiros painted public visions of workers, Indigenous heritage and national change. A mural is an interpretation, not a photograph or neutral complete historical account.
  - https://www.moma.org/collection/terms/mexican-muralism
  - https://www.moma.org/artists/4942-diego-rivera
  - https://www.pbs.org/articles/learn-about-the-mexican-muralism-movement
- Asian American: Filipino WWII service in U.S. and Philippine forces, unequal restrictions of the 1946 Rescission Acts for certain units/benefits, later veterans' payment measure in 2009 and Congressional Gold Medal legislation in 2016/presentation in 2017. Do not assert all Filipinos had identical eligibility.
  - https://fam.state.gov/fam/08fam/08fam030205.html
  - https://history.house.gov/institution/gold-medal/gold-medal-recipients/
  - https://www.pacificwarmuseum.org/learn/articles/filipino-regiments
- Indian American: H. Gobind Khorana's international scientific work and 1968 Nobel Prize in Physiology or Medicine shared with Robert Holley and Marshall Nirenberg. Avoid portraying scientific discovery as a single person's achievement or inferring everyone's professional success from his story.
  - https://www.nobelprize.org/prizes/medicine/1968/summary/
  - https://www.nobelprize.org/prizes/medicine/1968/khorana/facts/
  - https://www.foundationsandfutures.org/chapter/indian-americans/module-1-history/

## Instructional delivery
- Every sixth lesson includes Goals for Learning, Introduction, Guided Practice, Independent / Group Practice, Assessment, Closure, Extensions and Sources.
- New original investigations differ by course: voting-rights timeline, mural museum label, three-record veterans tribute exhibit, and collaborative science exhibit.
- Every lesson has seven machine-checkable self-check items (1 multiple choice, 2 matching, 3 chronological sequencing and 1 supported-conclusion question) plus a human-reviewed four-point evidence-based argument.
- All four lessons are linked in their correct two-semester unit-map entries; incomplete units stay honestly identified as in development.
- `scripts/check_new_history_pathways.py` and `scripts/check_new_history_pathways_browser.mjs` now cover **27 learning modules** (24 history + 3 advanced practice) and the latter exercises desktop/mobile Chromium, feedback, wrong answer and reset behavior: **54 expected browser page checks**.

## Acceptance boundary
Structural and full browser workflow results must be checked after the final commits. Their scope does NOT include detailed source-to-claim review of every line, accessible reading-level validation, live external source availability, Safari/screen-reader testing, rights clearance of archival images, or final commercial classroom approval. These four pathways each have six developed lessons; this is not a claim of four completed sale-ready courses.

## Next development
Proceed with distinct seventh lessons in each cultural-history pathway, retaining the eight-section lesson design and evidence/rubric requirements while expanding topics and historical perspectives. Avoid duplicating existing lessons or generic assessment items.
