# Examine the Past — Fourth Lesson Build and Browser Regression Coverage
**Build date:** December 10, 2026

## Scope
Four source-grounded lessons added to four developing two-semester pathways. Their original first three lessons and the existing Grades 5–12, African History, African American History, and independent advanced study modules were preserved. Each fourth lesson includes all eight standard instructional sections, unique historical reading, named source links, a guided source-analysis task, independent comparison exercise, seven auto-check items, a writing prompt, and a human-review rubric.

| New curriculum | Fourth completed lesson | Unit |
| --- | --- | --- |
| Native American History | `cherokee-removal-treaty-and-protest/` | Unit 4 — Colonization, Treaties and Changing Borders |
| Latin American History | `tenochtitlan-and-indigenous-accounts-of-conquest/` | Unit 3 — Conquest, Colonization and Resistance |
| Asian American History | `larry-itliong-and-the-delano-grape-strike/` | Unit 7 — Coalitions, Activism and Cultural Expression |
| Indian American History | `the-1965-immigration-law-and-family-networks/` | Unit 6 — The 1946 and 1965 Immigration Law Changes |

## Specific verified source themes
1. Cherokee: National Park Service John Ross protest of the disputed 1835 Treaty of New Echota, National Park Service Trail of Tears account, National Archives Cherokee Removal records. Distinguish signature from free consent of the Cherokee national government; do not present Cherokee history as ending with removal.
   - https://www.nps.gov/articles/000/protest-treaty-of-new-echota.htm
   - https://www.nps.gov/trte/learn/historyculture/what-happened-on-the-trail-of-tears.htm
   - https://www.archives.gov/research/native-americans/cherokee-removal
2. Latin American: Library of Congress Florentine Codex, Book XII; Nahua testimony collected *later* in the 16th century under a colonial setting, not a contemporaneous audio or 1521-day diary. Distinguish Mexica, Tlaxcalan and other perspectives; Indigenous alliances contributed to the outcome.
   - https://www.loc.gov/resource/gdcwdl.wdl_10623/?sp=1
   - https://www.loc.gov/resource/gdcwdl.wdl_10623/?sp=32
3. Asian American: National Park Service Filipino Community Hall and Larry Itliong biography, U.S. Department of Labor Filipino leaders. Distinguish September 1965 Filipino-initiated Delano strike, September 16 NFWA solidarity, and the subsequent 1966 merger. Coalition history should not omit Filipino organizers.
   - https://www.nps.gov/places/000/filipino-hall.htm
   - https://www.nps.gov/people/larry-itliong.htm
   - https://www.dol.gov/general/aboutdol/hallofhonor/2024-filipino-farm-workers
4. Indian American: House History and Smithsonian NMAH coverage of the Immigration and Nationality Act of 1965. Replacement of national-origins quotas by family/skills preference did **not** eliminate limits or create identical experiences. Smithsonian Folklife adds the pre-1965 historical context.
   - https://history.house.gov/Historical-Highlights/1951-2000/Immigration-and-Nationality-Act-of-1965/
   - https://americanhistory.si.edu/explore/stories/immigration-and-hart-celler-act-50-years-later
   - https://festival.si.edu/articles/1985/indian-americans-a-photographic-history

## Assessment and verification
- The four new lessons are linked in their correct existing course maps.
- `scripts/check_new_history_pathways.py` now tests **19 modules**: 16 complete regional history lessons plus three independent advanced practice modules; four planned eight-unit two-semester course maps remain.
- `scripts/check_new_history_pathways_browser.mjs` added: desktop (1280×840) and mobile (390×844) headless Chromium tests on all 19 modules, including full correct-score, per-item feedback, reset, and a deliberate wrong-answer submission. Expected total: 38 page test cases.
- `.github/workflows/new-history-pathways-qa.yml` enhanced with a browser-qa job, Playwright v1.56.1 runner and local static site hosting.
- These checks validate objective assessment behaviors; **they do not score written arguments**.
- Browser workflow must actually report success before claiming passed end-to-end. Deployment, readability, source-level historical judgment, screen readers and Safari remain separately gated.

## Course progress and next work
Four developed history lessons per new pathway = **16 new elective lessons**, plus three previously completed independent advanced practice modules. This is a development milestone, not four completed sellable curricula. Continue specific units with original source work and assessments drafted together, avoid repetitive templates, broaden case diversity, and preserve all developed Grades 5–12/Black History lessons.
