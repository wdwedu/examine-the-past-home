# Unit 1 source and placement QA — December 11, 2026

Scope: four new history curricula, existing Unit 1 lesson associations, and the twelve new lessons added in PR #2.

## Corrected unit placement
- Latin American: **Independence and Whose Freedom?** removed from Unit 1 and linked in Unit 5 (revolutions and independence).
- Asian American: **Immigration Laws and Community Response** removed from Unit 1 and linked in Unit 3 (exclusion laws and citizenship).
- Indian American: **Bhagat Singh Thind and Citizenship** removed from Unit 1 and linked in Unit 3 (the Thind citizenship case).
- Indian American: **Luce–Celler Act and Indian American Citizenship Organizing** moved from Unit 3 to Unit 6 (1946/1965 immigration-law changes).
- Native American: existing lesson assignments are broadly consistent with unit topics; no move made.

**Important**: as a result of moving inaccurate Unit 1 links, Latin American, Asian American and Indian American Unit 1 each now have **three** new focused lessons, not four. Native American Unit 1 has four (one existing plus three new). This is the accurate instructional position; do not count unrelated linked lessons merely to meet a number. Existing lesson files are retained; only placement/navigation changed.

## Primary source spot verification
1. **Cherokee Nation government** — official Cherokee Nation 'Our Government', https://www.cherokee.gov/our-government/ (access checked December 11, 2026). Supports the three-branch government description; this is a current primary institutional account, not a dated historical artifact.
2. **Wong Kim Ark (1898)** — official digitized U.S. Reports, Supreme Court of the United States, *United States v. Wong Kim Ark*, 169 U.S. 649, 1898: https://www.loc.gov/item/usrep169649/ . Original judicial decision supports date and case outcome. A legal decision does not independently document every family's experience.
3. **Hawaii government status** — United States Senate, Hawaii state timeline: https://www.senate.gov/states/HI/timeline.htm . Confirms 1898 annexation and 1959 admission; U.S. government chronology should be supplemented with Native Hawaiian historical interpretation.
4. **1917 immigration restrictions** — National Archives, *Immigration from Asia and the Pacific, 1870s to 1950s*, https://www.archives.gov/research/aapi/immigration ; identifies the Asiatic Barred Zone and links to the 1917 law. This is a secondary institutional overview pointing to the primary statute.

## Further source work required
Twelve new lessons currently use a mixture of item-specific links and collection entry pages. Collection homepages and generic history portals **do not count** as fully verified primary-source packets. Each lesson still needs item-level author, title, original date, stable URL, direct claim mapping, and alternate perspective. A source-link spot check is not a full fact check or confirmation of rights/permissions.

## Quality status
- Navigation placement corrections authored in PR #2; not merged to public site.
- New lesson formative feedback/reset logic requires browser and keyboard testing.
- Accessibility, mobile Safari, screen-reader behavior, image rights and full historical source provenance are not yet release-certified.
- Next production task: close source gaps and create one genuinely on-topic fourth lesson for each of the three Unit 1s with only three lessons, before expanding Unit 2.

## Structural validation (December 11, 2026)
Read all twelve new lesson files on the branch and checked that (a) their curriculum overview contains a matching lesson link, (b) all eight required instructional sections exist, (c) interactive answer-check hooks and feedback targets exist, (d) reset control exists, (e) the shared site shell is loaded, and (f) at least two external source links are present. **12 of 12 passed these structural checks.** These are source-code checks, **not browser execution**, mobile device checks, or historical-source verification.


## Follow-up release QA: dedicated Unit 1 browser test

**GitHub Actions completed successfully:** https://github.com/wdwedu/examine-the-past-home/actions/runs/48892861429 (run on commit `9b31a5f85ddead624915afa41da8ae71c197085e`). New workflow `.github/workflows/four-curricula-unit1-qa.yml` exercises all **16** Unit 1 lesson pages in Chromium at desktop (1280×800) and mobile-sized (390×844) viewports and navigates to all four formative checkpoint routes (32 lesson-viewports, 8 checkpoint-route checks). It checks score results, wrong-answer feedback and resets in the lessons; checkpoints are route and structure checked, not fully re-scored by this dedicated suite.

**Status:** Source corrections and added treaty case-study documentation were committed subsequently to this successful run. The browser test script covers the modified treaty page, but a new completed run on the latest commit is required to claim fully current-head automated verification. Browser QA is not actual iOS Safari, VoiceOver/NVDA, expert historical review, or licensing clearance. Source-to-claim ledger: `docs/qa/2026-12-11-unit-1-source-provenance-ledger.md`.
