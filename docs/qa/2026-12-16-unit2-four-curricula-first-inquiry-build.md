# Build I — Unit 2 first inquiry expansion (December 16, 2026)

## New completed lessons — four, one per curriculum
All four were authored in the existing black/dark jewel-tone + Georgia lesson style, with eight required sections: Goals, Introduction, Guided Practice, Independent / Group Practice, Assessment, Closure, Extensions, Sources. Each includes two or more named sources, reading scaffolds, a two-source evidence table, four graded interactive concept questions, wrong-answer feedback/reset, a separate teacher-reviewed historical paragraph with 0–8-point rubric, and evidence limitations.

| Curriculum | Added Unit 2 lesson | Evidence anchors and limits |
|---|---|---|
| Native American | [Two Row Wampum and Diplomatic Memory](../../lessons/curriculum/native-american-history/two-row-wampum-and-diplomatic-memory/index.html) | [Onondaga Nation](https://www.onondaganation.org/culture/wampum/two-row-wampum-belt-guswenta/) on continuing interpretation; [Smithsonian Haudenosaunee Guide](https://americanindian.si.edu/nk360/resources/Haudenosaunee-Guide-for-Educators.cshtml). A present-day nation's account is not a verified verbatim 1613 transcript. |
| Latin American | [Inka Khipu and Historical Recordkeeping](../../lessons/curriculum/latin-american-history/inka-khipu-and-recordkeeping/index.html) | [Smithsonian cataloged khipu](https://www.si.edu/object/NMAI_154591); [NMAI khipucamayuc teaching guide](https://americanindian.si.edu/nk360/inka-innovation/pdf/SQ1-Living-Khipucamayuc.pdf). A museum object catalog does not unlock an unverified knot-by-knot translation. |
| Asian American | [Railroad Camp Archaeology and Worker Memory](../../lessons/curriculum/asian-american-history/railroad-camp-archaeology-and-worker-memory/index.html) | [NPS archaeology](https://www.nps.gov/articles/archeology-of-chinese-laborers-connected-country.htm), [Stanford geography project](https://chineserailroadworkers.stanford.edu/virtual/index.html), [LOC 1867 strike guide](https://guides.loc.gov/this-month-in-business-history/june/sierra-strike). Distinct from existing strike lesson: focus on daily life, objects, source gaps. |
| Indian American | [Sowan Singh and the 1913 Arrival Investigations](../../lessons/curriculum/indian-american-history/sowan-singh-and-the-1913-arrival-investigations/index.html) | [SAADA Sowan Singh file](https://www.saada.org/explore/archive/items/20131101-3296), [SAADA Bureau of Immigration collection](https://www.saada.org/explore/archive/collections/immigration-arrival-investigation-case-files), [Sohn Singh file](https://www.saada.org/explore/archive/items/20131112-3378). Arrival and investigation are not proof of legal admission or citizenship; no digitized archives reproduced. |

## Routing and inventory
Course maps now link the new lessons within **Unit 2**, preserving existing Unit 2 lessons. Counts were increased accurately:
- Native American History: 13 → **14**.
- Latin American History: 12 → **13**.
- Asian American History: 14 → **15**.
- Indian American History: 9 → **10**.

This build branched from the source-verification PR #9 head **902afa1e**. It does not replace Unit 1 content, grades 5–12, AP pages, African/African American units, or course artwork. Unit 2 is a separate branch and should merge only after the dependency PR #9 is reviewed.

## Automated test added
- `scripts/check_four_curricula_unit2_browser.mjs`: 4 new lessons × desktop/mobile Chromium, tests Unit 2 course-map links, all eight lesson sections, named external evidence links, main headings, form labeling, 4/4 correct scoring, reset, incorrect feedback and keyboard Tab to reset.
- `.github/workflows/four-curricula-unit2-qa.yml`: Playwright Chromium CI for relevant changes and PRs. **Verified success:** New Unit 2 workflow run https://github.com/wdwedu/examine-the-past-home/actions/runs/49780462982 completed successfully at commit `6d1bdc5412bfa1c00f8b465dd3ecb961f0e5001c`. Job logs state: `PASS 8 new Unit 2 lesson-viewports; maps, sections, evidence links, labels, scoring, feedback, reset and tab order.` The tested lesson and course-map files were all committed before that script/workflow commit. This is not a human historian or rights clearance.

## Release gates
- Named primary catalog sources and museum/institution teaching resources linked; underlying images/audio are **not** copied or embedded. Source-record licensing and external-link uptime are not proven by browser tests.
- All new content needs archival item-level historian review, accessibility testing on actual screen readers/mobile Safari, careful translation/interpretation where needed, and full unit-level summative assessment design.
- Unit 2 is **in progress**, not an eight-unit/two-semester curriculum completion claim. Keep PR #9 unmerged while rights/accessibility checks remain open.

## Review
- Unit 1 dependency: https://github.com/wdwedu/examine-the-past-home/pull/9
- New Unit 2 branch: https://github.com/wdwedu/examine-the-past-home/tree/curricula/unit2-evidence-lessons-2026-12-16
