# Historical imagery — Build 3 inventory (December 6, 2026)

## Scope and method
Inspected the checked-in HTML for each of the 16 African History and 16 African American History lesson pages, plus their course pages and the History Hub. This is a **source-reference audit**, not a claim that every image loaded in a browser, that every source is licensed for reuse, or that the art depicts every topic accurately. No previously approved curriculum artwork was replaced.

## Course image continuity
- African History History Hub card: `assets/images/timeline/ETP_Timeline_17_Ironworking_in_Africa.webp`.
- African History course introduction: same file.
- African Civilizations Beyond Egypt lesson hero: same file. The requested image connection is **already implemented** in the checked-in files. Do not change to a different image merely to make a new build.
- African American History History Hub and introduction: `assets/images/timeline/065_Emancipation_Proclamation.webp`.
- Existing `assets/history-hub.css` already adds a dark-to-transparent gradient from left to right over course banners for text readability. Recheck visually on the deployed site before changing the fade.

## African History: 16/16 lesson heroes specify art
| Lesson slug | Timeline art |
|---|---|
| african-art-religion-and-cultural-systems | 046_Kingdom_of_Benin.webp |
| african-civilizations-beyond-egypt | ETP_Timeline_17_Ironworking_in_Africa.webp |
| african-intellectual-traditions-and-timbuktu | 031_Centers_of_Learning_Flourish.webp |
| african-resistance-to-colonial-rule | 067_Battle_of_Adwa.webp |
| ancient-aksum-and-african-trade | 025_Kingdom_of_Aksum.webp |
| great-zimbabwe-and-southern-african-development | 036_Great_Zimbabwe.webp |
| independence-and-decolonization | 078_Ghana_Gains_Independence.webp |
| mansa-musa-and-the-global-significance-of-mali | 038_Mansa_Musas_Pilgrimage.webp |
| modern-african-nations-and-global-influence | 079_Year_of_Africa.webp |
| nubian-leadership-and-the-twenty-fifth-dynasty | ETP_Timeline_16_Kerma_and_Ancient_Nubia.webp |
| sundiata-keita-and-the-mali-empire | 037_Mali_Empire.webp |
| the-ghana-empire-and-west-african-trade | 034_Ghana_Empire_and_Trans_Saharan_Trade.webp |
| the-kingdom-of-kush-and-the-nile-valley | 022_Kingdom_of_Kush_at_Meroe.webp |
| the-scramble-for-africa | 066_Berlin_Conference_and_the_Scramble_for_Africa.webp |
| trans-saharan-trade-networks | 034_Ghana_Empire_and_Trans_Saharan_Trade.webp |
| women-and-leadership-in-african-history | 051_Queen_Nzinga.webp |

## African American History: 16/16 lesson heroes specify art
| Lesson slug | Timeline art |
|---|---|
| abolitionism-and-the-underground-railroad | 069_Frederick_Douglass.webp |
| african-american-political-leadership | 080_March_on_Washington.webp |
| african-americans-in-the-civil-war | 064_American_Civil_War.webp |
| african-cultural-survival-and-transformation | 047_Kingdom_of_Kongo.webp |
| african-societies-before-the-atlantic-slave-trade | 037_Mali_Empire.webp |
| black-arts-music-and-cultural-movements | 085_Harlem_Renaissance.webp |
| black-innovation-education-and-entrepreneurship | 056_Industrial_Transformation.webp |
| black-institutions-and-community-leadership | 057_Abolition_Expands.webp |
| enslavement-and-resistance-in-colonial-america | 055_Haitian_Revolution.webp |
| free-and-enslaved-black-americans-in-the-early-republic | 065_Emancipation_Proclamation.webp |
| modern-movements-for-equality-and-justice | 080_March_on_Washington.webp |
| reconstruction-and-the-struggle-for-citizenship | 065_Emancipation_Proclamation.webp |
| the-civil-rights-movement | 080_March_on_Washington.webp |
| the-great-migration | 085_Harlem_Renaissance.webp |
| the-harlem-renaissance | 085_Harlem_Renaissance.webp |
| the-transatlantic-slave-trade | 049_Atlantic_Slave_Trade_Expands.webp |

## Priority editorial checks — do not automatically replace
1. The **Free and Enslaved Black Americans in the Early Republic** hero uses an 1863 Emancipation Proclamation illustration, outside the early republic period. Select a chronologically suitable verified record or artwork before replacement.
2. **Enslavement and Resistance in Colonial America** uses Haitian Revolution artwork; relevant to Atlantic resistance but not a direct depiction of colonial mainland North America. Clarify visual scope or choose a more specific source.
3. **Black Innovation, Education, and Entrepreneurship** uses a generic Industrial Transformation illustration; verify that it depicts Black contribution rather than assuming that association.
4. Repeated images across distinct lesson heroes are expected where topics overlap, but consider targeted variation only when it improves the lesson and is historically supportable.

## Remaining release gates
- Validate image URLs and file integrity against deployed paths.
- Inspect desktop, phone-width and screen-reader alternatives; CSS background images need accessible historical context in the lesson content when instructional.
- Confirm attribution, permissions and source-to-image historical fidelity for all art.
- Complete separately the image audit of all **229 Grade 5–12 lesson records** (93 Grades 5–8 and 136 Grades 9–12), keeping original approved grade-level banner art.
- Avoid changing artwork just to increase counts; add images to lessons only where they teach a concrete evidence or interpretation skill.
