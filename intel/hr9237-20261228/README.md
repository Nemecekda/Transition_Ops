# H.R. 9237 draft correction
Draft prepared December 28, 2026. No runtime or deployment files changed.

[Exact patch](transition-ops-patch.md) replaces the stale NOT LAW YET card with independently confirmed signing status and adds the same bounded fact to the Navigator. [Verification addendum](verification-addendum.md) is ready to append to intel/verification-log.md when applying the runtime patch.

Base inspected: 46ea3559ff2e57542f1010c6f52bc9567777e52d. Old app row and Navigator anchor each matched once. Candidate replacement was reversible; three inline JS blocks, one JSON-LD block and candidate Navigator syntax parsed successfully. These are candidate checks, not a full application release gate. No browser, hosted or full repository regression pass is claimed.

The related Claude policy-card branch f43855ba67e4bf1b4f2296b02c0f0f19bd7de8bd was 0 commits ahead and 119 behind inspected main, with that SHA as merge base. Other branches were not comprehensively reconciled. Refresh current main and active relevant branches before applying.

Payment-rule changes remain held: enrolled section 207 has a 100% second-period factor, while VA's posted Chapter 33 page still lists 80%. Do not infer individual awards or first deposit dates. The Public Law number has not been independently verified.

Next: review the two patch edits, refresh official guidance, apply to a reconciled runtime branch, append the verification record, run the full repository validation/policy/build/browser gates, and obtain release approval before main merge. The intel directory is excluded by the public build allowlist. No production change or Claude receipt is claimed.
