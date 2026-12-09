# Examine the Past — Third Complete Lesson Build for Four History Pathways
**Date:** 2026-12-09

## Delivery
Four additional original lessons were committed, with both historical instruction and assessments developed together, rather than copied templates with only a topic title changed.

| Course | Third complete lesson | Planned unit |
|---|---|---|
| Native American History | `clan-mothers-and-haudenosaunee-leadership/` | 2 — Languages, Knowledge and Community Life |
| Latin American History | `brazil-independence-and-the-long-road-to-abolition/` | 6 — Nation Building, Citizenship and Land |
| Asian American History | `executive-order-9066-and-japanese-american-incarceration/` | 5 — War, Incarceration and Community Resistance |
| Indian American History | `dalip-singh-saund-and-congressional-representation/` | 7 — Community Growth, Politics, Arts and Professional Life |

Each lesson provides Goals, Introduction, Guided Practice, Independent/Group Practice, Assessment, Closure, Extensions and Sources. Formative assessment includes one concept multiple-choice, two matching, three sequenced-event/evidence selections and one supported conclusion, totaling **seven auto-check items per lesson**. Writing has a separate human-reviewed four-point claim/evidence/reasoning/limitation rubric. The user can compare named sources, not just recite dates. Source links, independent-study credit disclaimer and readable descriptions appear in the HTML.

## Institutional sources and interpretation
- Native: Smithsonian National Museum of the American Indian Haudenosaunee Educator Guide and American Revolution: Haudenosaunee Perseverance student resources, including Haudenosaunee women's governing roles.
  - https://americanindian.si.edu/nk360/resources/Haudenosaunee-Guide-for-Educators.cshtml
  - https://americanindian.si.edu/nk360/american-revolution-perseverance/students/chapter-2/
- Latin American: Library of Congress Brazil–U.S. Research Guide, *Empire of Brazil* and *Slavery and Abolition*. Crucial chronology: political independence 1822 and abolition 1888 must not be conflated.
  - https://guides.loc.gov/brazil-us-relations/empire-of-brazil
  - https://guides.loc.gov/brazil-us-relations/slavery-and-abolition
- Asian American: National Archives Executive Order 9066 (1942) and teaching material on Japanese American incarceration; do not imply the order directly named Japanese ancestry or that wartime restrictions were without criticism.
  - https://www.archives.gov/milestone-documents/executive-order-9066
  - https://www.archives.gov/education/lessons/japanese-relocation
- Indian American: U.S. House of Representatives History, Art & Archives, Saund biography and Exclusion-to-Inclusion history. Precise sequence: citizenship 1949; House election 1956; began congressional service 1957.
  - https://history.house.gov/People/Detail/21228
  - https://history.house.gov/Exhibitions-and-Publications/APA/Historical-Essays/Exclusion-to-Inclusion/Overturning-Exclusion-Limiting-Immigration/

## Preservation and QA
- Four new lesson files; linked from their corresponding planned units on existing course overview pages.
- `scripts/check_new_history_pathways.py` extended to include all **15 authored modules**: **12 complete regional history lessons** (three per pathway) plus three independent advanced practice modules.
- The on-push `New History Pathways QA` GitHub Actions workflow checks section anchors, form presence and auto-check count, duplicate HTML IDs, relative navigation and the eight-unit course maps.
- Old Grades 5–12 and both Black History curriculum engines remain untouched.
- Accessible reading (~Grades 6–8 target) is a design goal, not a verified Flesch–Kincaid certification for all lessons.
- No specialist community review, browser accessibility pass or exhaustive source-to-claim certification is claimed.

## Next build
Continue authoring unique lessons and assessments for each new pathway. Improve and automate browser-level checks (scoring/reset/keyboard) and independently check source destinations prior to commercial release. Maintain a distinct, advanced reasoning standard for the independent AP exam-skills tracks without claiming school AP authorization.
