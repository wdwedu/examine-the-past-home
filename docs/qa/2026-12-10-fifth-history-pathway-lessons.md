# Fifth Lesson Build — Four Developing History Pathways
**Date:** December 10, 2026

## Delivered
Four new course-specific lessons, with reading, primary/secondary source evaluation, seven objective self-check items, a distinct independent investigation, and a human-scored historical argument in each. No old Grade 5–12 or Black History lesson was regenerated.

| Curriculum | New complete lesson | Existing unit |
|---|---|---|
| Native American History | `boarding-schools-language-and-resilience/` | Unit 6 — Boarding Schools, Families and Cultural Continuity |
| Latin American History | `the-great-inka-road-and-andean-communities/` | Unit 2 — Indigenous Societies and Regional Connections |
| Asian American History | `vietnamese-refugee-journeys-and-community-memory/` | Unit 6 — Post-1965 Immigration, Refugees and New Communities |
| Indian American History | `punjabi-mexican-families-and-early-california/` | Unit 2 — Early Migrants, Students and Workers |

### Source-led historical framing
- Native: Smithsonian NMAI Native Knowledge 360° Boarding Schools and Essential Understandings. Historical federal school policies sought forced assimilation; the lesson includes language continuation, resistance, and contrasts with wartime Native-language use. Graphic testimony is not required.
  - https://americanindian.si.edu/nk360/code-talkers/boarding-schools/
  - https://americanindian.si.edu/nk360/about/essential-understandings
- Latin: Smithsonian NMAI `The Great Inka Road` and `Building the Road`. Inka engineering expanded earlier Andean paths, adapted to different geography, and served administration; Indigenous workers and local populations were participants, not merely passive subjects.
  - https://americanindian.si.edu/inkaroad/
  - https://americanindian.si.edu/inkaroad/inkauniverse/inkaroadexpansion/building-road.html
- Asian American: National Archives Refugee Act of 1980, Smithsonian National Museum of American History personal refugee-history collections and Smithsonian traveling exhibition `Exit Saigon, Enter Little Saigon`. Important distinctions: 1975 refugee arrivals predated the Refugee Act; one personal history cannot represent all Southeast Asian refugees.
  - https://www.archives.gov/press/press-releases/2016/nr16-23.html
  - https://americanhistory.si.edu/explore/stories/finding-sanctuary-unexpected-place
  - https://www.sites.si.edu/s/topic/0TO36000000TzLUGA0/exit-saigon-enter-little-saigon-vietnamese-america-since-1975
- Indian American: SAADA Punjabi-Mexican family history, Amelia Singh Netervala family materials and circa-1910 photograph of South Asian farm workers. Avoid inferring an individual's faith or family ties from appearance and do not generalize a single archive to every Indian American.
  - https://www.saada.org/explore/videos/punjabi-mexican-families
  - https://www.saada.org/explore/archive/collections/amelia-singh-netervala-materials?page=1
  - https://www.saada.org/explore/archive/items/20230620-7730

## QA scope
- Four new lessons include Goals, Introduction, Guided Practice, Independent/Group Practice, Assessment, Closure, Extensions and Sources.
- Historical reading targets approximately Grades 6–8 accessible prose while the open-ended inquiry can challenge older learners.
- Every new lesson has its own source investigation (boarding-school policies vs Native language experience; terrain-design choices for Andean roads; refugee policy vs personal objects; worker photograph vs family accounts).
- Each has 7 auto-scored exercises: one multiple-choice, two vocabulary matches, three sequenced event/evidence prompts, and one supported conclusion. Written work is not auto-scored.
- `scripts/check_new_history_pathways.py` and `scripts/check_new_history_pathways_browser.mjs` were updated to all **23 authored modules**: 20 unique regional history lessons plus 3 advanced practice modules.
- Desktop and mobile Chromium browser workflow should execute **46 test cases** across 2 viewports. A successful run is required to claim functional passing.
- External archival pages, factual interpretation and full image rights should be independently inspected ahead of paid product packaging. Automated tests do not establish historian/editorial approval, Safari/screen-reader access, or classroom readiness.

## Next work
Continue with lesson 6 in each new cultural history pathway, source-first, incorporating distinctive case evidence and a complete assessment in the same build. The four courses remain in development (not ready for sale), and prior ten developed curricula remain protected in release QA.
