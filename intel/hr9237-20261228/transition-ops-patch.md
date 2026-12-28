# Transition Ops exact draft patch
APPLIED ON DRAFT BRANCH, December 28, 2026. Base: Nemecekda/Transition_Ops `46ea3559ff2e57542f1010c6f52bc9567777e52d`.
Dean authorized applying these two verified content changes and running the full tests while keeping payment changes on hold. The exact patch below is retained as the implementation record; see [validation evidence](VALIDATION.md). No main merge or production release is authorized by this document.

## Edit TO-TC-01: replace stale policy row
Target: index.html, original line 3403. Expected old row count: 1. Expected new row count after application: 1; old row: 0. The obsolete row mixed H.R. 9237 with other bills. Remove that mixed snapshot rather than labeling those other bills signed; their current status requires a separate refresh.

Old:
```javascript
  { date: "PENDING", title: "On the Hill \u2014 NOT LAW YET", sum: "NEW: H.R. 9237 (Take Care of America's Veterans Act, introduced 10 JUN 2026) bundles 60+ bills including the Major Richard Star Act \u2014 concurrent receipt of retired pay AND VA disability for combat-injured veterans with under 20 years (sponsors estimate ~54,000; CBO scores the affected population near 255,000). Pulled from the House floor 16 JUL 2026 after a motion to recommit failed 210-211, amid a dispute over CBO's cost estimate and the proposed funding mechanism. H.R. 980 (VR&E expansion) and H.R. 1458 (skilled-trades GI Bill) passed the House, await Senate. H.R. 3579 would cap VR&E employment assistance at 365 days.", src: "Congress.gov \u2014 H.R. 9237", url: "https://www.congress.gov/bill/119th-congress/house-bill/9237" }
```

New:
```javascript
  {"date":"28 DEC 2026","title":"Veterans Act signed; check implementation","sum":"The Major Richard Star Take Care of America's Veterans Act (H.R. 9237) was signed December 28, 2026. It includes changes to certain retirement, education and caregiver benefits. Eligibility, effective dates and agency processing differ by provision. Check official guidance before changing your budget; signing does not establish your first payment date.","src":"Congress.gov - H.R. 9237","url":"https://www.congress.gov/bill/119th-congress/house-bill/9237"}
```

Source: [Congress.gov](https://www.congress.gov/bill/119th-congress/house-bill/9237) and [White House](https://www.whitehouse.gov/fact-sheets/2026/12/fact-sheet-president-donald-j-trump-signs-the-major-richard-star-take-care-of-americas-veterans-act-into-law/), both checked December 28, 2026. No payment amount or eligibility promise added.

## Edit TO-TC-02: keep Navigator grounded in the same status
Target: netlify/functions/navigator.mjs, CORPUS opening at original line 126. Expected old anchor count: 1. Replace only this anchor with the following prefix; retain every subsequent byte of the existing corpus and function. Existing [RESOURCES] token used. Do not introduce [POLICY INTEL] or [LEGISLATION] as new unsupported live tokens.

Old:
```javascript
const CORPUS = `VERIFIED CORPUS (from Transition OPS; verified against 38 CFR / DoDI / VA.gov):
```

New:
```javascript
const CORPUS = `VERIFIED CORPUS (from Transition OPS; verified against 38 CFR / DoDI / VA.gov):

[RESOURCES] Legislative status verified December 28, 2026: H.R. 9237, the Major Richard Star Take Care of America's Veterans Act, was signed December 28, 2026. Official status: https://www.congress.gov/bill/119th-congress/house-bill/9237. This confirms enactment, not individual eligibility or a first payment date. Effective dates and agency processing differ by provision. Do not estimate new-law payments, promise automatic eligibility, or infer that all medical retirees, caregivers or training programs qualify. For benefit-specific implementation beyond this verified status, direct the member to the responsible official agency; claims assistance may be sought through the existing VSO resources.
```

The new prefix contains the old anchor; therefore the old anchor still appears once. The new full prefix appears once. Verify this distinction rather than requiring zero occurrences of the shared anchor.

## Release steps
1. Refresh main and active relevant branches; record HEAD and local uncommitted work. Match anchors exactly; stop on zero/multiple matches.
2. Apply these two edits with per-edit old/new counts. Append verification record from verification-addendum.md to intel/verification-log.md without replacing existing IDs.
3. Run the repository's full validation gate, policy-content tests and public build. Verify both rendered policy-panel instances if present, live citation routing, mobile overflow and Navigator factual consistency.
4. Review source freshness, cache/update requirements and exact diff. Do not change service-worker versions or deploy configuration in this draft package.
5. Obtain release approval before merging main. No approval requested here because this package is draft preparation only.
