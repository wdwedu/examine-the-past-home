# Build Q — Begin Unit 4 in Four New History Curricula (December 21, 2026)

## Scope
One **additional** complete source-based inquiry was built for each of the four curricula. The pre-existing Unit 4 lessons remain untouched:
- Native American History: `cherokee-removal-treaty-and-protest`
- Latin American History: `potosi-silver-and-the-colonial-mita`
- Asian American History: `korean-american-churches-and-community-life-in-hawaii`
- Indian American History: `stockton-gurdwara-and-early-community-organizing`

## New lessons
| Course | Lesson | Named source references and scope boundary |
|---|---|---|
| Native American | `horse-creek-treaty-1851-plains-nations` | [Smithsonian NMAI Horse Creek Treaty](https://americanindian.si.edu/nationtonation/horse-creek-treaty.html), [NPS 1851 treaty](https://home.nps.gov/articles/000/horse-creek-treaty.htm), [Oklahoma State University treaty text](https://treaties.okstate.edu/treaties/treaty-of-fort-laramie-with-sioux-etc-1851-0594). Distinguishes 1851 from 1868 treaty and official terms from universal consent/compliance. |
| Latin American | `casta-paintings-colonial-mexico-family-race` | [New York Historical Society casta primary art teaching](https://wams.nyhistory.org/primary-source/casta-paintings), [Smarthistory teaching](https://smarthistory.org/teaching-guide-sixteen-casta-paintings/), [art of colonial New Spain](https://smarthistory.org/reframing-art-history/art-viceroyalty-new-spain/). Colonial representations of racial hierarchy are not unbiased censuses of lived family experience. |
| Asian American | `little-tokyo-religion-business-community` | [NPS Little Tokyo landmark](https://www.nps.gov/places/little-tokyo-historic-district.htm), [NPS Walnut Grove](https://www.nps.gov/places/walnut-grove-japanese-american-historic-district.htm). Distinct from earlier Korean American Hawai'i lesson; avoids assuming identical religion or community conditions. |
| Indian American | `bengali-harlem-seamen-and-family-networks` | [SAADA Jumping Ship](https://www.saada.org/tides/article/jumping-ship), [MIT Vivek Bald Bengali Harlem](https://opendoclab.mit.edu/vivek-bald-bengali-harlem-2/). Distinct from Sikh Stockton Gurdwara. Separates shipping records, oral family histories and modern scholarly reconstruction. |

Each lesson uses the established eight-section Goals/Introduction/Guided Practice/Independent-Group Practice/Assessment/Closure/Extensions/Sources layout, approximate grades 6–8 reading scaffolds, four scored formative items, incorrect feedback, reset, keyboard-labeled controls, an evidence-based writing task with human-reviewed 0–8 rubric, and original source attribution. No copyrighted imagery/media are copied.

## Curriculum totals
Updated course outline counts: Native American **18**, Latin American **17**, Asian American **19**, Indian American **14**; combined **68** across *all units*, not Unit 4 alone.

## Browser QA
New `scripts/check_four_curricula_unit4_browser.mjs` and `.github/workflows/four-curricula-unit4-qa.yml` run 4 lessons × two viewport sizes × Chromium/WebKit = 16 checks overall, asserting course links, eight sections, named sources, form labels, 4/4 answers, intentionally incorrect feedback, reset, and keyboard focus.

**Verified PASS:** [Unit 4 browser workflow run 50791989825](https://github.com/wdwedu/examine-the-past-home/actions/runs/50791989825) completed successfully in both Chromium and WebKit on test/workflow commit `b22520c91643d737e4f16ac6ca3656b006ae0cbd`. Four lessons × two viewports × two engines = **16 successful browser viewport checks**. Later report-only commits did not alter tested lesson code. This does not certify hands-on screen-reader support or third-party content rights. This is a **draft** Unit 4 development release; Unit 4 is not finished and has no formative checkpoint yet. Do not publish as a complete curriculum, nor modify published Units 1–3, other course art, or Grade 5–12 materials. Historical-specialist content and source link review remain prerequisites for controlled publication.

## Next development step
Add another distinct inquiry lesson to each Unit 4 curriculum, then author four Unit 4 formative evidence checkpoints, conduct complete Unit 4 QA/source review, and publish only cleared materials in stages.
