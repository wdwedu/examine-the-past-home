# Seven Missing-Unit Lessons — Coverage Build
**Date:** 2026-12-10
**Purpose:** Fill the seven uncovered units identified in `docs/qa/2026-12-10-eight-lesson-coverage-reconciliation.md` without duplicating lessons.

## Completed lessons added and linked
| Curriculum | Unit | New lesson |
| --- | ---: | --- |
| Native American History | 3 | `nimiipuu-diplomacy-and-lewis-and-clark/` |
| Native American History | 5 | `nimiipuu-flight-of-1877-and-the-meaning-of-home/` |
| Latin American History | 4 | `potosi-silver-and-the-colonial-mita/` |
| Asian American History | 2 | `chinese-railroad-workers-and-the-1867-strike/` |
| Asian American History | 4 | `korean-american-churches-and-community-life-in-hawaii/` |
| Asian American History | 8 | `angel-island-poetry-and-preserving-immigrant-voices/` |
| Indian American History | 3 | `luce-celler-act-and-indian-american-citizenship-organizing/` |

Each lesson has all eight approved instructional sections, course-specific historical reading, linked source descriptions, unique evidence investigation, seven self-check items (1 concept MC, 2 matching, 3 chronology, 1 supported conclusion), and a human-reviewed four-point written response.

## Source basis and interpretation precautions
- Native diplomacy in 1805 and 1877 Nimíipuu flight: NPS Nez Perce National Historical Park. Distinguish diplomacy and existing trade before Lewis & Clark, and distinguish Nimíipuu bands and leaders in the 1877 flight. Do not cast the 1877 story as just a military campaign or say Indigenous history ended with surrender.
  - https://www.nps.gov/nepe/learn/historyculture/lewis-and-clark.htm
  - https://www.nps.gov/nepe/learn/historyculture/lolo-trail-and-pass.htm
  - https://home.nps.gov/nepe/learn/historyculture/1877.htm
  - https://www.nps.gov/nepe/planyourvisit/bear-paw-battlefield.htm
- Colonial Potosí and the mita: University of Pennsylvania Digital Andes research and Library of Congress research bibliography. Different types of forced, wage, and enslaved labor existed; avoid claiming every worker was in the same labor regime.
  - https://dia.upenn.edu/en/content/TL005Mita/
  - https://dia.upenn.edu/en/content/TL004Tributo/
  - https://www.loc.gov/item/hlas-bi86102767/
- Asian American railroad labor and 1867 strike: NPS Golden Spike and archaeology of the railroad camps, U.S. Department of Labor. Many worker voices are absent from surviving records; avoid invented quotes or implying completion photos show all workers.
  - https://home.nps.gov/gosp/learn/historyculture/chinese-labor-and-the-iron-road.htm
  - https://www.nps.gov/articles/archeology-of-chinese-laborers-connected-country.htm
  - https://www.dol.gov/general/aboutdol/hallofhonor/2014_railroad
- Early Korean community institutions in Hawai‘i: University of Hawai‘i Korean Immigration Databank and United Methodist historical accounts. The church membership list does not describe every Korean migrant or religion.
  - https://manoa.hawaii.edu/koreanstudies/library/korean-immigration-databank/
  - https://www.umc.org/en/content/history-of-korean-united-methodists
- Angel Island immigration station poetry and preservation: Angel Island Immigration Station Foundation, California State Parks, Smithsonian; distinguish 1910–1940 detention and later community action to preserve carved poems. No translated poem is fabricated or reproduced without rights.
  - https://www.aiisf.org/aiisf-history
  - https://parks.ca.gov/?page_id=1309
  - https://www.si.edu/object/posts_c85164904549773609d014e2998752ba
- Indian American 1946 Luce–Celler organizing: U.S. House History, National Indo-American Museum, Immigration History; separate naturalization eligibility from unlimited immigration, avoid substituting this lesson for the earlier 1923 Thind decision.
  - https://history.house.gov/Exhibitions-and-Publications/APA/Historical-Essays/Exclusion-to-Inclusion/Overturning-Exclusion-Limiting-Immigration/
  - https://www.niam.org/galleries/the-long-and-winding-road/timeline/
  - https://immigrationhistory.org/item/luce-celler-act/

## Exact unit-map coverage after linking the seven lessons
| Curriculum | Complete lessons | Units 1–8 linked lesson counts | Empty units |
| --- | ---: | --- | --- |
| Native American History | 10 | 1, 2, 1, 1, 1, 1, 2, 1 | 0 |
| Latin American History | 9 | 1, 1, 1, 1, 1, 1, 1, 2 | 0 |
| Asian American History | 11 | 1, 1, 1, 1, 2, 1, 3, 1 | 0 |
| Indian American History | 9 | 1, 1, 1, 1, 1, 1, 2, 1 | 0 |
| **Total** | **39** | **32 of 32 units have at least one lesson** | **0** |

## Technical acceptance
- Both QA scripts expanded to **42 modules**: 39 cultural-history lessons, 3 advanced practice modules.
- New Python structural guard rejects any of the 32 proposed units if its overview loses a linked completed lesson.
- Desktop/mobile Chromium regression should perform **84 browser route cases** with positive, negative, feedback, and reset-path assertions.
- Pending final GitHub workflow results at time this record was prepared. Do not claim release certification based on a structural test. Source-to-claim historical review, accessibility testing including real screen readers, Safari, image rights, and additional lessons and summative assessments remain outstanding.

## What the build does *not* mean
One lesson in every mapped unit does not make a full two-semester course. We must next determine intended lesson density and writing/assessment depth for an actual marketable independent curriculum; avoid calling the four programs finished until that standard is met.
