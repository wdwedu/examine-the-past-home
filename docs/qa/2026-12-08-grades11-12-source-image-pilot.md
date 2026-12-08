# Grades 11–12 historical-source imagery expansion — December 8, 2026

## Scope and change control
Added two case-specific visual source investigations to the existing `assets/upper-secondary-grade5-matched-engine.js`, which serves both Grades 11 and 12. The original lessons, unit data, SVG diagrams, grades and scoring logic remain unchanged. Updated the single shared loader URL in `assets/history-hub-lesson.js` to `?v=20261208-source-imagery`.

## Grade 11 — The Atlantic Slave Trade
- Lesson: `/lessons/curriculum/grade-11-modern-world-history/the-atlantic-slave-trade/`
- Primary visual: historical diagram titled *Stowage of the British Slave Ship Brookes under the Regulated Slave Trade Act of 1788*, from the abolitionist print tradition; Library of Congress, digital ID cph.3a44236.
- Archival catalog: https://www.loc.gov/item/98504459/
- Full image: https://cdn.loc.gov/service/pnp/cph/3a40000/3a44000/3a44200/3a44236v.jpg
- Historical framing: the plan makes a historically situated visual argument about the crowding and violence of enslavement. It is **not** a photograph or a complete description of all Atlantic slaving voyages. Investigative questions address document origin, lobbying context, statistical claims and comparison with other voyage records and survivor testimony.
- Accessibility and care: a content note explains the depiction; the written description and questions remain accessible even when the image cannot be viewed.
- Rights: the image is an older historical print; inspect the specific Library of Congress rights advisory before redistributing outside the website.

## Grade 12 — Evaluating Primary and Secondary Sources
- Lesson: `/lessons/curriculum/grade-12-social-studies-electives/evaluating-primary-and-secondary-sources/`
- Primary visual: Dorothea Lange, *Migrant Mother*, photographed in March 1936 at Nipomo, California; subject Florence Owens Thompson, Library of Congress FSA/OWI collection, fsa.8b29516.
- Archival record: https://www.loc.gov/item/2017762891/
- Image: https://tile.loc.gov/storage-services/service/pnp/fsa/8b29000/8b29500/8b29516v.jpg
- Comparison resource: https://guides.loc.gov/migrant-mother/images
- Historical framing: image was one of several taken by Lange; the familiar version was retouched in the 1930s to remove a thumb visible in the earlier negative. Students must examine creator, sponsoring agency, subject, changes, evidence limits, and differing interpretations rather than infer an entire period from one photograph.
- Rights: Library of Congress FSA/OWI collection rights and any third-party reproductions should be reviewed if included in downloadable commercial material.

## Validation
- Grade 11 and Grade 12 slug-specific conditions are present in the shared lesson engine.
- New image blocks include `<figure>`, `<img>`, descriptive alt, `<figcaption>`, source URLs, primary-source distinctions and text inquiry tasks.
- Image rendering uses lazy loading and contain-based fluid sizing. A failed image is hidden without suppressing the explanatory text.
- Both affected JavaScript files were fetched after the commits and parsed successfully with the JavaScript engine (`PASS`).
- Shared loader has one updated cache key.
- This is **source-level implementation**, not a completed independent live-browser acceptance test.

## Outstanding release gates
1. Desktop and mobile live browser page rendering, image load responses, focus order, layout and responsive caption inspection.
2. Verify external source-image hosting remains available, or store authorized local copies with attribution where appropriate.
3. Test screen-reader reading order and alt text plus Safari/iOS.
4. Independently verify historic claims and image rights against primary collection records.
5. Review preexisting Black History illustration mismatches recorded in the December 6 Black History imagery inventory.
6. Complete final Grades 5–12 and Black History cross-site content, assessment and accessibility audit before release readiness is asserted.
