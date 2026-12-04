# Black History Courses — Release Acceptance Ledger
**Audit date:** December 3, 2026
**Scope:** African History (16 lessons) and African American History (16 lessons).
**Purpose:** Track evidence of actual acceptance rather than repeatedly classifying code existence as classroom-ready.

## Verification summary

| Requirement | Result | Evidence / limitation |
|---|---|---|
| All 32 lesson files exist | **PASS** | 32 individual lesson HTML files fetched from current GitHub default branch. |
| Eight core instructional headings | **PASS (32/32)** | Goals for Learning, Introduction, Guided Practice, Independent / Group Practice, Assessment, Closure, Extensions, Sources found in every file. |
| Navigation section exists | **PASS (32/32)** | Each has `g5-bottom` lesson/course navigation. One mislabeled link corrected in `the-kingdom-of-kush-and-the-nile-valley`. |
| External source links present | **PASS for presence (32/32)** | Every lesson has external source hyperlinks. This does **not** prove every link or claim correct. |
| Historical source confirmation | **AF1 source checks completed for main case claims; other units pending** | Confirmed Met Museum Taharqo Shabti, UNESCO Gebel Barkal/Meroe/Aksum/Great Zimbabwe and the Met's Apuilas coin in Africa & Byzantium. These support the four AF1 lesson comparisons. Exhaustive claim-by-claim review and source reliability beyond the named case claims remain open. |
| Lesson-specific standards crosswalk | **African History AF1–AF4 improved (16 lessons); African American units pending** | All sixteen African History lessons now have measurable objectives and NCSS C3 D3.1.6-8, D3.2.6-8, and D2.His.16.6-8 inquiry alignment. This is not an adoption-system content-standards crosswalk. |
| Assessment accuracy and scoring | **AF1–AF4 static answer-key inspection passed; browser testing pending** | In sixteen lessons, 33 multiple-choice items have valid keys and content-supported choices; teacher scoring criteria added to each. Actual browser submit/reset behavior is not yet verified. |
| Live browser desktop/mobile QA | **NOT TESTED** | No live end-to-end browser interaction evidence recorded in this pass. |
| Accessible navigation, color contrast and keyboard interactions | **NOT CERTIFIED** | Static markup inspected, but accessibility audit not completed. |
| Adoption-ready release approval | **NOT APPROVED** | Requires all mandatory rows above to pass. |

## Lesson-level structural inspection

All rows below mean **structural PASS only**—not historically audited or classroom certified.

| Course | Lesson | Structure | Historical / sources | Standards | Live QA |
|---|---|---|---|---|---|
| African History | 01 · the kingdom of kush and the nile valley | PASS | Main source claims checked | C3 inquiry mapped; content standards pending | Pending |
| African History | 02 · nubian leadership and the twenty fifth dynasty | PASS | Main source claims checked | C3 inquiry mapped; content standards pending | Pending |
| African History | 03 · ancient aksum and african trade | PASS | Main source claims checked | C3 inquiry mapped; content standards pending | Pending |
| African History | 04 · african civilizations beyond egypt | PASS | Main source claims checked | C3 inquiry mapped; content standards pending | Pending |
| African History | 05 · the ghana empire and west african trade | PASS | Main claims + institutional sources reviewed | C3 inquiry mapped; content standards pending | Pending |
| African History | 06 · sundiata keita and the mali empire | PASS | Main claims + institutional sources reviewed | C3 inquiry mapped; content standards pending | Pending |
| African History | 07 · mansa musa and the global significance of mali | PASS | Main claims + institutional sources reviewed | C3 inquiry mapped; content standards pending | Pending |
| African History | 08 · great zimbabwe and southern african development | PASS | Main claims + institutional sources reviewed | C3 inquiry mapped; content standards pending | Pending |
| African History | 09 · trans saharan trade networks | PASS | Main source claims reviewed | C3 inquiry mapped; content standards pending | Pending |
| African History | 10 · african intellectual traditions and timbuktu | PASS | Main source claims reviewed | C3 inquiry mapped; content standards pending | Pending |
| African History | 11 · women and leadership in african history | PASS | Main source claims reviewed | C3 inquiry mapped; content standards pending | Pending |
| African History | 12 · african art religion and cultural systems | PASS | Main source claims reviewed | C3 inquiry mapped; content standards pending | Pending |
| African History | 13 · the scramble for africa | PASS | Main source claims reviewed | C3 inquiry mapped; content standards pending | Pending |
| African History | 14 · african resistance to colonial rule | PASS | Main source claims reviewed | C3 inquiry mapped; content standards pending | Pending |
| African History | 15 · independence and decolonization | PASS | Main source claims reviewed | C3 inquiry mapped; content standards pending | Pending |
| African History | 16 · modern african nations and global influence | PASS | Main source claims reviewed | C3 inquiry mapped; content standards pending | Pending |
| African American History | 01 · african societies before the atlantic slave trade | PASS | Pending | Pending | Pending |
| African American History | 02 · the transatlantic slave trade | PASS | Pending | Pending | Pending |
| African American History | 03 · enslavement and resistance in colonial america | PASS | Pending | Pending | Pending |
| African American History | 04 · african cultural survival and transformation | PASS | Pending | Pending | Pending |
| African American History | 05 · free and enslaved black americans in the early republic | PASS | Pending | Pending | Pending |
| African American History | 06 · abolitionism and the underground railroad | PASS | Pending | Pending | Pending |
| African American History | 07 · african americans in the civil war | PASS | Pending | Pending | Pending |
| African American History | 08 · reconstruction and the struggle for citizenship | PASS | Pending | Pending | Pending |
| African American History | 09 · black institutions and community leadership | PASS | Pending | Pending | Pending |
| African American History | 10 · the great migration | PASS | Pending | Pending | Pending |
| African American History | 11 · the harlem renaissance | PASS | Pending | Pending | Pending |
| African American History | 12 · the civil rights movement | PASS | Pending | Pending | Pending |
| African American History | 13 · african american political leadership | PASS | Pending | Pending | Pending |
| African American History | 14 · black innovation education and entrepreneurship | PASS | Pending | Pending | Pending |
| African American History | 15 · black arts music and cultural movements | PASS | Pending | Pending | Pending |
| African American History | 16 · modern movements for equality and justice | PASS | Pending | Pending | Pending |

## Source checks actually performed
- [Metropolitan Museum of Art: Shabti of Taharqo](https://www.metmuseum.org/art/collection/search/544883): museum entry establishes the Kushite ruler, date and object; useful for AF1 lesson source A.
- [UNESCO: Gebel Barkal and the Sites of the Napatan Region](https://whc.unesco.org/en/list/1073/): documents archaeological sites, sacred structures and the Napatan/Meroitic eras; useful for AF1.
- [UNESCO: Archaeological Sites of the Island of Meroe](https://whc.unesco.org/en/list/1336/): documents architecture and cross-cultural exchanges; useful for AF1.
- [Smithsonian NMAAHC: Transatlantic Slave Trade](https://www.searchablemuseum.com/1514-1866-the-transatlantic-slave-trade/): institutional resource relevant to African American History AA1.
- SlaveVoyages estimates link was retrievable but is dynamically rendered; page retrieval alone does not verify displayed numbers.

## Next targeted acceptance work
1. Check every first-unit source against the specific claims in the lessons, recording a link and a supporting passage or object.
2. Map measurable objectives and assessments to an explicit C3-based and applicable standards crosswalk; do not imply authorization or jurisdictional adoption.
3. Check every interactive answer, scoring threshold and fallback against the actual instructional content.
4. Test full lesson navigation, dropdowns, assessments, keyboard use, phone viewport, and loading failures on deployed pages.
5. Record **PASS** or a concrete **FIX** ticket per lesson. Mark release ready only after all required checks.

**Maintenance:** Do not rewrite passing lessons. Repair documented defects in their existing files and update this ledger.

## AF1 focused build — December 3, 2026

Four lessons updated in place; no new duplicate curriculum created:
- **AF1.1 Kingdom of Kush and the Nile Valley:** measurable objectives, revised source/object description, C3 inquiry indicators, transparent assessment rubric; three multiple-choice keyed items inspected.
- **AF1.2 Nubian Leadership and the Twenty-Fifth Dynasty:** distinct historical objectives and two-panel exhibit rubric; two keyed questions inspected.
- **AF1.3 Ancient Aksum and African Trade:** precise Aksum/Red Sea, coin and monument objectives with source-evidence rubric; two keyed questions inspected.
- **AF1.4 African Civilizations Beyond Egypt:** Aksum/Great Zimbabwe comparison objectives emphasizing differing locations and periods; evidence and limitation rubric; two keyed questions inspected.

**Verified reference records:** [Met Taharqo Shabti](https://www.metmuseum.org/art/collection/search/544883), [UNESCO Gebel Barkal](https://whc.unesco.org/en/list/1073/), [UNESCO Meroe](https://whc.unesco.org/en/list/1336/), [UNESCO Aksum](https://whc.unesco.org/en/list/15), [UNESCO Great Zimbabwe](https://whc.unesco.org/en/list/364/), [Met Africa and Byzantium objects](https://www.metmuseum.org/exhibitions/africa-byzantium/exhibition-objects). [NCSS original C3 framework PDF](https://www.socialstudies.org/sites/default/files/c3/c3-framework-for-social-studies-rev0617.pdf).

**Scope of these passes:** case-specific external evidence, presence of sources, valid static answer keys, linked objectives and C3 inquiry indicators. **Not yet passed:** exhaustive prose audit, content-specific curricular standards for a particular adopting system, live assessment submit/reset, mobile/desktop and keyboard acceptance. These distinctions are intentional; none of the four is yet marked release-certified.

**Next priority:** AF2 (Medieval African Kingdoms) source and assessment verification, or live AF1 browser acceptance once test-browser access is available.

## AF2 focused build — December 3, 2026

Four AF2 lessons updated in place. **8 of 16 African History lessons** have now completed the initial focused source/standards/scoring pass; **0 are certified for final release** until live-browser and content-standard acceptance.

- **AF2.1 Ghana Empire and West African Trade:** Distinguishes ancient Soninke-led Ghana from the present-day Republic of Ghana; ties gold, trade, routes and political influence to the Met and OECD Atlas without equating trade power with ownership of mines. Added specific measurable objectives, C3 inquiry indicators and four-criterion written-scoring rubric. Two self-check answers validated.
- **AF2.2 Sundiata Keita and the Mali Empire:** Replaced inaccessible university-thesis PDF with the Met’s accessible account of Sunjata storytelling and griots. Rewrote the source description, oral-tradition question, and extension to refer accurately to the newly assigned source. Kept Met gold-trade context. Two self-check answers validated.
- **AF2.3 Mansa Musa and the Global Significance of Mali:** Replaced secondary Wikimedia-source link mislabeled as BnF with the BnF’s official Catalan Atlas record. Retained historical interpretation of the 1375 depiction as a later representation, not an eyewitness portrait. Two self-check answers validated.
- **AF2.4 Great Zimbabwe and Southern African Development:** Objectives, evidence and scoring aligned to UNESCO Great Zimbabwe and Aksum records; emphasis on Shona construction and imported goods as separate lines of evidence. Two self-check answers validated.

**Institutional evidence checked:** [Met trans-Saharan gold trade](https://www.metmuseum.org/essays/the-trans-saharan-gold-trade-7th-14th-century); [OECD Atlas Sahara–Sahel](https://www.oecd.org/en/publications/an-atlas-of-the-sahara-sahel_9789264222359-en.html); [Met Sunjata and griots](https://www.metmuseum.org/es/perspectives/sahel-sunjata-stories-songs); [BnF Catalan Atlas](https://www.bnf.fr/fr/mediatheque/atlas-catalan-1375); [UNESCO Great Zimbabwe](https://whc.unesco.org/en/list/364/); [UNESCO Aksum](https://whc.unesco.org/en/list/15/).

**Still open:** complete content-specific standards mapping, all-source link and claim checks beyond reviewed main comparisons, live browser/mobile/keyboard/functionality testing and final publication sign-off. AF3 is the next content unit.

## AF3 focused build — December 4, 2026

Four existing AF3 lesson files updated without altering the course navigation or overall eight-part lesson structure.

- **AF3.1 Trans-Saharan Trade Networks:** Objectives now require two named route centers/stops, a political-economic claim grounded in the OECD route map and Met gold-trade account, and acknowledgment of reconstruction limits. Added C3 inquiry mapping and four-part writing criteria. Two keyed questions checked.
- **AF3.2 African Intellectual Traditions and Timbuktu:** Made the Library of Congress exhibition dates more precise (exhibited sixteenth–eighteenth-century manuscripts, within a longer historical writing tradition). Named UNESCO-listed Djingareyber, Sankore and Sidi Yahia mosques. Added source-specific objectives, writing criteria, and C3 inquiry mapping. Two keyed questions checked.
- **AF3.3 Women and Leadership in African History:** Clarified Idia's Edo Kingdom of Benin court context and the Smithsonian Adwa painting's depiction of Menelik and Taitu/Taytu. Distinguished commemoration from proof of specific battlefield decisions. Added source-specific objectives, writing criteria, and C3 mapping. Two keyed questions checked.
- **AF3.4 African Art, Religion, and Cultural Systems:** Specified the Met pendant's ceremonial function and context, and the three UNESCO-listed Timbuktu mosques; cautioned against inferring shared beliefs across regions. Added specific objectives, rubric and C3 mapping. Two keyed questions checked.

**Public sources reviewed:** [OECD Atlas of the Sahara–Sahel](https://www.oecd.org/en/publications/an-atlas-of-the-sahara-sahel_9789264222359-en.html); [Met Trans-Saharan Gold Trade](https://www.metmuseum.org/essays/the-trans-saharan-gold-trade-7th-14th-century); [Library of Congress Timbuktu manuscripts](https://www.loc.gov/exhibits/mali/mali-overview.html); [UNESCO Timbuktu](https://whc.unesco.org/en/list/119/); [Met Idia pendant mask](https://www.metmuseum.org/art/collection/search/318622); [Smithsonian Battle of Adwa painting](https://www.si.edu/object/nmnhanthropology_8378154).

**Current scope:** Twelve African History lesson files (AF1–AF3) have received this focused content, objectives, inquiry-standards and assessment review; the other 20 Black History-pathway lessons remain structurally verified but without this pass. **None is certified for final release** without complete standards crosswalk and real desktop/mobile/keyboard/assessment testing. The next content unit is **AF4 — Colonialism and Modern Africa**.

## AF4 focused build — December 4, 2026

Four original African History lessons updated in place, completing the **16 of 16 African History lesson focused review**. The sixteen African American History lessons remain pending this focused pass. **No African History course-wide release certification has been granted.**

- **AF4.1 Scramble for Africa:** Clarified 1884–85 Berlin Conference and effective occupation rules, distinguished the 1885 General Act from later border-drawing, and stated the exclusion of African representatives. Added measurable source objectives, C3 inquiry alignment and teacher rubric. Two self-check keys verified by static inspection. [German Federal Foreign Office](https://archiv.diplo.de/arc-en/the-political-archive/general-act-2684414); [Smithsonian Adwa artwork](https://www.si.edu/object/battle-adwa%3Anmafa_2003-19-1).
- **AF4.2 African Resistance to Colonial Rule:** Focused claims on Ethiopia's 1896 defeat of invading Italian forces, distinguishing battle history from later commemoration in artwork. Added explicit comparative objectives and teacher rubric. Two self-check keys inspected. [Smithsonian Adwa painting](https://www.si.edu/object/nmnhanthropology_8378154); [Smithsonian Adwa artworks collection entry](https://www.si.edu/object/battle-adwa-1896-depicted-traditional-ethiopian-artists%3Asiris_sil_547825).
- **AF4.3 Independence and Decolonization:** Clarified Ghana's independence on March 6, 1957, UN admission on March 8, 1957, and the UN declaration of December 14, 1960 (Resolution 1514 XV). Added evidence-specific objectives, C3 mapping and rubric. Two self-check keys inspected. [UN member states](https://www.un.org/en/about-us/member-states); [UN declaration history](https://legal.un.org/avl/ha/dicc/dicc.html); [UN application](https://treaties.un.org/doc/Publication/UNTS/Volume%20261/v261.pdf#page=125).
- **AF4.4 Modern African Nations and Global Influence:** Distinguished the 1963 OAU from the African Union officially launched in 2002. Assessment and rubric require a clear distinction between stated AfCFTA aims and independently measured outcomes. Two answer keys inspected. [AU overview](https://au.int/en/overview); [AfCFTA AU page](https://au.int/en/african-continental-free-trade-area).

**AF4 static checks:** four pages retain eight instructional sections, navigation, source links and eight multiple-choice questions (two per lesson) whose marked keys match existing option values. Teacher-writing scoring is now explicit. **Not yet verified:** automated submit/reset in a real browser, keyboard/mobile testing, all links from every environment, full claim-by-claim independent historical review, and adopting jurisdiction's content-specific standards.

**Next instructional focus:** African American History, Unit AA1 (four lessons). **Separate release gate:** browser and content-standard certification of African History, including the AF4 changes.
