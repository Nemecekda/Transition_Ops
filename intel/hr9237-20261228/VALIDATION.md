# Draft implementation validation - December 28, 2026

EDIT MODE. User instruction authorizes applying the two prepared verified content updates on the draft branch and full testing. No payment implementation is authorized. Full initial porcelain, file inventories and parser output: [structural.log](evidence/structural.log).

## Reconciliation and edit boundaries

Fetched origin before editing. Main `46ea3559ff2e57542f1010c6f52bc9567777e52d` is an ancestor of starting draft HEAD `5ceaddbc1787a66c27f3fbb81d07d91089b5e553` (0 behind / 1 ahead). The related Claude policy-card work is already merged into main; no missing change to port. Other branches were not comprehensively audited.

TO-TC-01: old row 1 -> 0; new row 0 -> 1. TO-TC-02: existing CORPUS anchor retained exactly once; new status passage 0 -> 1. Exact reversal of each replacement restores its entire starting file byte-for-byte. This proves all other runtime bytes, including payment/calculator behavior, are unchanged. Verification IDs TC-20261228-00 and TC-20261228-207 each occur once in the active log. Regression assertions were added to the existing policy suite. Itemized runtime/test/verification diff was inspected before commit.

## Full configured suite

Every command below completed with exit 0. Links contain actual command output, not reconstructed summaries.

| Command | Evidence | Outcome |
| --- | --- | --- |
| `npm run test:policy-content` | [raw output](evidence/policy-content.log) | 242 assertions; 1110 parity vectors |
| `npm run test:openai-migration` | [raw output](evidence/openai-migration.log) | Synthetic integration and browser paths; DOCX rendering |
| `npm run test:sw-privacy` | [raw output](evidence/sw-privacy.log) | Worker/privacy and public-build boundary regressions |
| `npm run test:privacy-network` | [raw output](evidence/privacy-network.log) | Local network/privacy behavior |
| `npm run test:runtime-ai-spend` | [raw output](evidence/runtime-ai-spend.log) | Spend governance and denial behavior |
| `npm run test:accessibility-release` | [raw output](evidence/accessibility-release.log) | Local automated accessibility |
| `npm run build:public` | [raw output](evidence/build-public.log) | Exact 74-file public inventory |

Initial restricted browser launches failed because local listeners/Chrome were blocked. The same commands passed after approved local execution; no application fix or skipped case was used to clear them. The saved browser-suite logs are the successful reruns.

## Additional checks

- [Structural output](evidence/structural.log): all 224 tracked JS/MJS/CJS, 322 JSON and 6 YAML files parsed; 3 inline JavaScript blocks and 1 JSON-LD block parsed. Block ranges/sizes and inventories recorded. Added-line encoding check passed. 4S N/A: no workflow changes.
- [Netlify package output](evidence/netlify-package.log): PATH-resolved CLI 26.1.0, packager 14.7.1; actual normalized netlify.toml; Navigator and Resume contain OpenAI 7.8.0, Blobs 10.7.13, OTel 6.0.6 and runtime-utils 2.3.0; jobs excludes those packages. Module-only checks; no credentials or provider calls.
- [Navigator token regression](evidence/nav-token.log) passed.
- [Navigator browser regression](evidence/member-navigator-browser.log) passed with synthetic responses and no live model calls.
- [Targeted policy browser output](evidence/policy-browser.log) passed at 320, 375 and 1280 pixels: rendered signing date, one official bill link, payment caveat, no stale pending text in the card, and no page overflow. External requests blocked. Reproducible [supplemental harness](evidence/policy-browser.cjs.txt): run with Node from repo root after copying to a temporary .cjs file. This is supplementary acceptance evidence, not a substitute for the prescribed gate.

Local EDIT gate: PASS. No hosted release, manual assistive-technology acceptance, actual model response accuracy or individual benefits determination is certified. No merge/deploy performed. Payment implementation remains HELD until confirmed VA guidance and separate review.

Evidence formatting: one whitespace-only line in structural.log was normalized to an empty line for the Git whitespace check; all command findings are retained.
