# H.R. 9237 draft-branch implementation

Applied December 28, 2026 under Dean's instruction to apply the verified Transition Ops updates and run the full tests, keeping payment changes on hold.

The [exact patch](transition-ops-patch.md) is now applied to `index.html` and `netlify/functions/navigator.mjs`: the stale NOT LAW YET card reports signing, and Navigator uses the same bounded status with official-source and eligibility/payment caveats. The [verification addendum](verification-addendum.md) has been appended to `intel/verification-log.md`. Policy regressions cover both surfaces and the payment hold.

Branch: `codex/hr9237-verified-handoff-20261228`; [draft PR 338](https://github.com/Nemecekda/Transition_Ops/pull/338). Refreshed main remains `46ea3559ff2e57542f1010c6f52bc9567777e52d`. The relevant Claude policy-card branch at `f43855ba67e4bf1b4f2296b02c0f0f19bd7de8bd` is already included in main (0 ahead, 119 behind). Runtime edits were applied on the prior draft-package commit `5ceaddbc1787a66c27f3fbb81d07d91089b5e553`.

[Validation record and raw outputs](VALIDATION.md): all six configured test suites, public build, full structural parsing, actual Netlify packaging, Navigator token/browser regressions, and targeted mobile/desktop policy-card checks passed locally.

Payment-rule changes remain HELD: enrolled section 207 has a 100% second-period factor while VA's posted Chapter 33 page still lists 80%. No calculator, award estimate, eligibility rule, rate or payment-date change was made. Release of that hold requires confirmed VA implementation guidance and a separately reviewed implementation. The assigned Public Law number remains unverified.

The [shared legislative register and Claude handoff](https://github.com/Nemecekda/vbs-brain/tree/codex/hr9237-verified-handoff-20261228/governance/legislation/hr9237-2026) remain the cross-project reference. No direct Claude receipt is claimed. This work is on a draft branch; it has not been merged or published to production. Hosted acceptance and manual assistive-technology review were not performed.

## Hosted follow-up

[Hosted review and remaining checks](hosted-review/HOSTED-REVIEW.md): policy-dialog accessibility repaired, cache advanced to v392, full local suite and hosted automated matrix passed. Authenticated deploy archive verified: all 75 stored files match the candidate and publish directory is confirmed as dist. Manual screen-reader/actual browser-zoom rows remain pending; release is BLOCKED. Payment hold and production remain unchanged.
