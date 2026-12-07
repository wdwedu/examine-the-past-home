# Grades 7–8 historical visual source pilot — December 7, 2026

## Scope
Two targeted historical visual inquiries were added to existing Grade 7 and Grade 8 lessons. The established diagram data, assessment code, writing and lesson structure were preserved. This is a source-level installation and verification, not a claim that every course page has been live browser tested.

## Grade 7 — The Silk Roads and Global Connections
- Lesson: `/lessons/curriculum/grade-7-world-cultures-geography/the-silk-roads-and-global-connections/`
- Existing renderer: `assets/grade7-grade5-matched-engine.js`
- Historical image: *Camel with Dionysian imagery on its saddle bags*, Sui dynasty China, late 6th–7th century, The Metropolitan Museum of Art, accession 2000.8 (object 53630).
- Item record and public-domain status: https://www.metmuseum.org/art/collection/search/53630
- Museum JPEG: https://collectionapi.metmuseum.org/api/collection/v1/iiif/53630/1584813/main-image
- Interpretation: the model may have been produced in eastern Central Asia; interpretations of the imagery are contested. It is a period cultural artifact, NOT a route map or direct proof of a particular caravan's itinerary. Questions require students to distinguish visual observation from supported historical inference.

## Grade 8 — Abolitionism and Resistance
- Lesson: `/lessons/curriculum/grade-8-early-united-states-history/abolitionism-and-resistance/`
- Renderer: `assets/grade8-grade5-matched-engine.js`
- Historical image: *Frederick Douglass*, circa 1877 stereoscopic negative (two side-by-side images), Brady-Handy Collection, Library of Congress, LC-DIG-cwpbh-05089.
- Catalog record and public-domain rights statement: https://www.loc.gov/item/2017895330/
- Accessible image URL: https://tile.loc.gov/storage-services/service/pnp/cwpbh/05000/05089v.jpg
- Interpretation: this postwar photograph must NOT be treated as a documentary image of Douglass delivering an 1840s or 1850s abolitionist speech. Students compare his representation with earlier period sources.

## Validation performed
- The Met and Library of Congress object descriptions and rights notices were reviewed; both image URLs were independently opened via web retrieval.
- The Grade 7 and Grade 8 renderers were updated with case-specific conditional source-image blocks. Every block includes an image, a visible historical caption, source link, alt text, and an inquiry question.
- The Grade 8 alt text specifically names the side-by-side stereo negative.
- Grade 7 and Grade 8 scripts passed JavaScript syntax parsing before writing.
- Shared loader `assets/history-hub-lesson.js` cache keys updated to `20261207-source-art` for Grades 7–8 and passed JavaScript parsing.
- No existing programmatic assessment scoring logic, grade-level diagrams or course cards were altered.

## Not yet verified
- Post-deployment visual layout and loading in live desktop/mobile browser; image network error handling; Safari; screen reader and keyboard acceptance.
- Full historical source-to-image audits of all other Grade 7–8 lessons.
- Release readiness and classroom instructional acceptance: these require separate formal checks.

## Next action
Validate these two public lesson pages after the GitHub Pages release and extend to the Grades 9–12 lesson set using the same primary-artifact-first approach, with responsible rights and provenance documentation. Do not bulk-add decorative images.
