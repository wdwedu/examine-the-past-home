# Examine the Past — Grades 5–6 historical-source image pilot
**Date:** 2026-12-07
**Status:** Two bounded changes committed; JavaScript syntax check passed; live browser acceptance pending.

## Pilot scope
Preserve the approved Grade 5 lesson structure and Grade 6 interactive SVG diagram. Add one historically sourced image inquiry to an existing Guided Practice section in each grade; do not overwrite the original text, assessment, or course artwork.

### Grade 5 — Taxes, Representation, and Colonial Protest
- Route: `/lessons/curriculum/grade-5-early-american-history/taxes-representation-and-colonial-protest/`
- Renderer: `assets/grade5-lesson-engine.js`
- Visual: *Boston Tea Party*, Detroit Publishing Company Collection, Library of Congress, catalog item 2016817483, digital image `det.4a26642`
- Item catalog and rights: https://www.loc.gov/item/2016817483/
- Image delivery: https://tile.loc.gov/storage-services/service/pnp/det/4a20000/4a26000/4a26600/4a26642v.jpg
- Interpretive guardrail: The illustration is a later depiction, **not** an eyewitness photograph from 1773. Learners compare depicted details with independently sourced testimony and documentary records.
- Rights: LOC notes that the Detroit Publishing Company collection may be public domain or have no known restrictions; review individual rights advisories before commercial redistribution.

### Grade 6 — Investigating the Ancient World Through Evidence
- Route: `/lessons/curriculum/grade-6-ancient-world-history/investigating-the-ancient-world-through-evidence/`
- Renderer: `assets/grade6-grade5-matched-engine.js`
- Existing local image: `assets/curriculum-images/shabti-of-taharqo.webp` (repository file confirmed, 17,496 bytes)
- Object: *Shabti of Taharqo*, Metropolitan Museum of Art, accession 18.2.10; connected with the Kushite 25th Dynasty and Nuri, Sudan.
- Museum object record and open-access policy: https://www.metmuseum.org/art/collection/search/544883
- Student interpretation: distinguish the evidence a single funerary artifact affords from claims about society in general; require material, origin and archaeological context.
- Image rights and reproduction: confirm the particular object's open-access image status when repackaging downloadable commercial files. The lesson provides explicit institutional attribution and object link.

## Accessibility and preservation
- Every pilot image has an informative `alt` attribute, a `figure` and `figcaption` with visible credit/context, and a text-first investigation prompt.
- Images use `loading="lazy"`, `decoding="async"`, fluid CSS width, and contain-based scaling.
- No new remote executable script, student data collection, or automatic grading is introduced.
- `assets/history-hub-lesson.js` loader cache keys updated for Grade 5 and Grade 6 to expose the new engine version.
- All three affected JavaScript files passed V8 syntax parsing after one Grade 6 quotation fix.

## Remaining checks before release approval
1. Verify actual image response, visual positioning and readability in live desktop/mobile Chrome; test keyboard navigation and responsive reflow.
2. Confirm images are reachable from the published domain and distinguish source image from the educational SVG diagram.
3. Independently review depicted subject, creator/date, attribution and rights before including these images in a paid downloadable package.
4. Pilot teacher review of image questions, then selectively extend to other Grade 5–12 lessons without replacing existing course artwork.

## Explicit nonclaims
This pilot does **not** mean all 229 lessons have verified historical images, that the external LOC image always loads, or that the curricula are certified for launch.

## Build continuation — second Grade 5–6 visual installation (December 7, 2026)

Two additional inquiry images were added within the existing Guided Practice sections, without removing SVG diagrams, assessments, or original lesson writing.

### Grade 5 — Why Did the Colonies Declare Independence?
- Route: `/lessons/curriculum/grade-5-early-american-history/why-did-the-colonies-declare-independence/`
- Visual: later ornamental facsimile of the draft Declaration of Independence, Library of Congress, item 2003656533.
- Collection record: https://www.loc.gov/item/2003656533/
- Source JPEG: https://cdn.loc.gov/service/pnp/ppmsca/08300/08314v.jpg
- Context: **not** the original 1776 parchment; compare the later image and omissions with the founding document and its political claims.
- Comparison record: https://www.archives.gov/milestone-documents/declaration-of-independence

### Grade 6 — Ancient Egypt and the Nile
- Route: `/lessons/curriculum/grade-6-ancient-world-history/ancient-egypt-and-the-nile/`
- Visual: *Model Sailboat*, Middle Kingdom, Dynasty 12, ca. 1981–1975 BCE, The Metropolitan Museum of Art, accession 20.3.4; from the tomb of Meketre.
- Object record and public-domain determination: https://www.metmuseum.org/art/collection/search/577298
- Museum-hosted main image: https://collectionapi.metmuseum.org/api/collection/v1/iiif/577298/1474153/main-image
- Context: the model is funerary evidence, not a general documentary photograph of ordinary Nile travel.

### Verification
- Both grade lesson engines and their shared loader were fetched after the edits and passed JavaScript syntax parsing.
- Conditional lesson slugs, image source URLs, captions, instructional prompts, and insertion points were found in the committed code.
- Cache-busting references are now `20261207-source-image-expansion2` for the Grade 5 and Grade 6 engines.
- The previous Taharqo origin wording was qualified to **probably from Nuri**, matching The Met object record.
- Pilot now encompasses **four** historically documented image-based inquiries: two Grade 5 and two Grade 6.

### Still open
- Live browser desktop/mobile acceptance could not be performed through the available website retrieval. No claim of a rendered-page pass.
- Test image network failures, caption layout, contrast, keyboard/screen-reader reading order, and image distribution/licensing at release.
- LOC item rights require checking each object's specific use restrictions; public-domain museum images remain attributed.
- Expand remaining Grades 5–12 only where the specific image improves source-based analysis; do not bulk populate decorative art.
