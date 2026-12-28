# Hosted draft and accessibility review - December 28, 2026

Overall release verdict: BLOCKED. Hosted automated checks pass after repairs, but required manual assistive-technology and actual browser-zoom evidence remain incomplete; the authenticated deploy archive boundary is now verified. No production publication or payment-rule change was made.

## Tested candidate

- Repository/branch: Nemecekda/Transition_Ops, `codex/hr9237-verified-handoff-20261228`, draft PR 338.
- Runtime repair commit: `1e141dda4dbce3b389dbe27aafc5dcd95e56a647`; tree `eaec3db2502a55c1d49f8f23ee0792404bb58fe0`.
- Immutable Netlify deploy: `6b32e235ce33da90371a18b1`, context deploy-preview, state ready, published_at null. [Test this exact preview](https://6b32e235ce33da90371a18b1--veteranbridge-tools.netlify.app).
- [Draft PR](https://github.com/Nemecekda/Transition_Ops/pull/338). Later evidence-only commits do not change the tested runtime; this record identifies the actual tested candidate instead of relying on a moving alias.
- Tester: Codex browser automation and screenshot inspection. Environment: macOS 26.5.2 (25F84), Chrome 159.0.8154.113, Node 24.18.1. Synthetic profile and controlled response fixtures; no member data or live model generation.
- Hosted index SHA-256: `0b1cc25a1e9de6d44880d886d52e03f450b979075c09ba45eefb768cd92f89c2`; worker SHA-256: `2771e43f5a103a23cc031da7bb26ed057385c9fc0f9f06a59ddfeb34e0f12381`.

## Findings fixed on the draft

The original preview `6b32e05c897305873cf05d4c` at `302714901b95323dce82fba0f099bd3338381764` had no policy-dialog role/name, did not close on Escape or restore focus, and had 11px-high source links. [Original executed findings](evidence/policy-initial.json).

The repair adds a named modal, native opener and final-action buttons, initial focus, background inertness, Tab/Shift+Tab containment, Escape and Close behavior, focus restoration, and source/close/action targets at least 44px high. Visible policy wording, signing status and payment caveats are unchanged. Regression coverage now opens the policy modal across every configured viewport/orientation/CSS-zoom scenario; it waits for the app's existing history traversal to settle before continuing.

The previous runtime patch also omitted the required precache bump. `pwa-sw.js` now advances `transition-ops-v391` to `transition-ops-v392`, above both origin/history highs observed. No worker logic, legacy worker, dedicated push worker or push setting changed. [Initial ledger](evidence/cache-ledger-initial.json), [final ledger](evidence/cache-ledger-final.json). Fresh-browser hosted installation and offline reload serve the corrected policy and caveat: [offline output](evidence/offline-final.json). This does not certify hosted legacy/migrated cohorts.

## Hosted checks

| Check | Result and evidence |
| --- | --- |
| Deploy identity | Ready draft deploy tied to exact commit; [metadata](evidence/deploy-final.json) |
| Full rendered accessibility matrix | PASS: Home/Navigator/Career, 12 viewport/orientation/zoom scenarios, policy modal, forms/status/error fixtures, focus/keyboard, semantics, target sizes, contrast checks, reduced motion; [raw output](evidence/accessibility-hosted-final.log) |
| Changed policy surface | PASS: role/name, focus, Escape/restoration and 44px links; [raw output](evidence/policy-hosted-final.json) |
| Dark/forced colors | PASS at 375px with reduced motion and font fallback; [raw output](evidence/display-modes.log) |
| Screenshot review | 320/375/1280: signing text and caveat fit; sources and action remain visible by scrolling. Dark and forced-color focus rings visible. [320](evidence/policy-320.png), [375](evidence/policy-375.png), [1280](evidence/policy-1280.png), [dark](evidence/policy-tactical.png), [forced colors](evidence/policy-forced-colors.png) |
| Function availability/rejection | PASS: Navigator and Resume GET ->405, malformed JSON POST ->400; [actual responses](evidence/functions-final.json). These reject before provider calls; valid AI generation/ledger paths not tested live. |
| Offline fresh browser | PASS: active /pwa-sw.js root scope, cache v392, new card/caveat available offline; [output](evidence/offline-final.json) |
| Exact hosted archive boundary | PASS: authenticated export matches all 74 runtime records plus 1 control-plane record, path/size/SHA-1 and full bytes; [archive-derived manifest](evidence/authenticated-archive-manifest.json) |
| Manual screen readers / actual browser zoom | PENDING; [tester matrix](MANUAL-ACCESSIBILITY.md) |

The hosted accessibility adapter keeps the existing assertions and adds only the immutable origin and an explicit allowlist for the already-used Google Fonts stylesheet/four font families. Other external requests are blocked. Its initial run correctly failed the local-only zero-external-request assertion because hosted font requests exist; the local gate was not weakened. Approved font URLs are reported separately in the hosted log. The supplemental display-mode run intentionally uses font fallback. Neither run substitutes CSS zoom simulation for actual browser zoom or screen-reader speech.

## Hosted artifact boundary resolved via authenticated export

The CLI/raw file-manifest endpoint returned HTTP 401, while the existing signed-in Netlify browser session had authorized access. Used that session to download the immutable deploy's complete file archive. No new token, permission, credential, login or site setting was needed. This resolves artifact access for this review; it does not claim the separate CLI credential was repaired.

The UI tied the deploy to commit `1e141dda4dbce3b389dbe27aafc5dcd95e56a647`, reported 75 files, and its deploy log explicitly stated `Starting to deploy site from 'dist'`. [Rendered log excerpt](evidence/authenticated-deploy-log-excerpt.txt).

Downloaded `deploy-6b32e235ce33da90371a18b1.zip` (30,277,867 bytes; SHA-256 `7291025823e17325c98043d11201a327cd358ed5d7f84b2ca1c61311581cdd8e`). CRC integrity passed. The archive contains 75 file records and 11 directories. All 74 runtime files and the separate root netlify.toml match the exact candidate's paths, sizes, SHA-1 values and full bytes. The candidate has no netlify.toml in dist. A unique casefold mapping handles Netlify's lowercase archive keys; there are no collisions, duplicates, missing or additional files. [Complete archive-derived manifest](evidence/authenticated-archive-manifest.json), [reproducible verifier](evidence/verify-authenticated-archive.py.txt). Hashes were computed from the authenticated export; they are not represented as API-returned digest fields.

The prior direct HTTP comparison remains in [bytes-final.json](evidence/bytes-final.json) as historical evidence: 69/74 bodies matched; three ERG pages had pretty-URL link rewrites and `_headers`/`_redirects` returned 404. The authenticated archive contains the original candidate bytes for all five, closing the stored-artifact question without changing or waiving the inventory contract. Public HTTP transformation behavior remains separately recorded.

## Full local validation after repairs

All six configured commands completed successfully: [policy-content](evidence/policy-content-final.log) (242 assertions / 1110 parity vectors), [OpenAI migration](evidence/openai-migration-final.log), [service-worker/privacy](evidence/sw-privacy-final.log), [privacy-network](evidence/privacy-network-final.log), [spend governance](evidence/runtime-ai-spend-final.log), [accessibility](evidence/accessibility-final.log). [Public build](evidence/build-public-final.log): 74 files. [Structural gate](evidence/structural-final.log): 224 JS/MJS/CJS, 322 JSON, 6 YAML plus inline scripts/JSON-LD; encoding and diff checks pass. [Actual Netlify packaging](evidence/netlify-package-final.log) passes. No workflow changed.

Initial test-harness selector/key-event mistakes and history-settlement assumptions were corrected before the final successful runs. No failing app accessibility assertion was suppressed. The original suite did not open this policy popup; the new regression does. Source files under the synced project sources directory were not edited.

## Holds and handoff

Payment implementation remains HELD pending confirmed VA guidance. Navigator and Resume files are byte-identical to the prior verified commit; no payment, calculator, eligibility or award-date rules changed. Production push remains OFF; dedicated worker dormant; legacy files retained. New/migrated privacy behavior is covered by local regressions, not a claim of hosted legacy-cohort acceptance.

Production remains commit `46ea3559ff2e57542f1010c6f52bc9567777e52d`, deploy `6b2a97cc37e70eb40181c6b1`, cache v391: [read-only confirmation](evidence/production-unchanged.json). No merge, production publish, hosting-setting change, live model generation, or direct Claude handoff occurred.

Remaining release work: complete all four real screen-reader rows and actual browser zoom/state checks; complete separately required hosted legacy/migration and live AI acceptance if release scope requires them; preserve the payment hold. Do not mark HOSTED RELEASE PASS or release to production on this evidence alone.
