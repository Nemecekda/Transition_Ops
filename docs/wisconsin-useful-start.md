# Wisconsin useful start - December 2, 2026

Dean approved the recommendation to show immediate value in the existing
Wisconsin state-help experience. This is a local draft, not a publication.

## Change

- A small set of existing official referrals appears immediately: up to three
  cards, adjusted by the explicitly selected topic and situation.
- The initial browse path starts with a local veterans office, a Job Center,
  and education guidance. Guard/Reserve and family selections start with the
  existing service-support referral. Return-from-orders preserves USERRA first.
- Each card retains its eligibility caveat and official action. Why-shown copy
  names a selection rather than asserting eligibility. Source/date and optional
  save controls sit in a disclosure. No new benefit entitlement is asserted.
- Save, visit-only use, replacement review, My Plan/Home continuation and public
  sharing reuse existing contracts. No new persistence field or storage key.
- The complete Wisconsin directory remains reachable in one action and has a
  return button. National and other-state views retain their existing behavior.
- No AI API, account, telemetry, employer data, J1/S2 or schedule change.

## Source checks

The four initial referral records were read directly on December 2, 2026.
These checks support referral-level wording, not an individual benefit award:

- WDVA local veterans offices: https://dva.wi.gov/resources/find-my-cvso-tvso/
  Confirms county/tribal offices help veterans, service members and families
  navigate federal, state and local benefits. CONFIRMED, direct primary source.
- Wisconsin Job Center directory: https://wisconsinjobcenter.org/directory/
  Identifies county employment/training services and conditional support.
  CONFIRMED, direct primary source.
- WDVA Wisconsin GI Bill: https://dva.wi.gov/benefits/education/wi-gi-bill/
  Identifies the state program separately from federal benefits and links school
  administration/eligibility information. CONFIRMED, direct primary source.
- DMA support division: https://dma.wi.gov/service-member-support-division/
  Confirms referrals for service members, veterans and families. CONFIRMED,
  direct primary source.

Other record wording and the original October 16 referral-review date are
unchanged. A fresh fetch of the existing DOL USERRA page was inaccessible to
the web reader; no new verification date, interpretation or policy claim was
assigned to it. Retained source lineage remains in the existing app records.

## Review

Actual Claude review in the existing signed-in account, public product summary
only: https://claude.ai/chat/ad1c258c-9267-41cd-aec2-875daa12f6ee .
Accepted its correction to name the user's selection in why-shown text and keep
the eligibility caveat above the action. No private member data, code upload or
paid model API. This is product critique, not independent code certification.

## Validation and limits

Focused test: `node scripts/wisconsin-value-browser-regression.js`.
Synthetic profiles and plans only; external requests blocked. Covers eight
situations, seven topics, 320/375/1280px widths, both themes, target sizes,
overflow, directory/state navigation, focus, no implicit storage writes,
secondary-card saves, visit-only use, replacement, failed/concurrent writes,
refresh, My Plan/Home continuation and fixed public sharing.

At 375x812 the first action is fully above bottom navigation. At 320x812 it
requires a short vertical scroll; no content or operation is clipped.
No field usability, sharing, placement or retention outcome was measured.
Manual VoiceOver/NVDA/JAWS/TalkBack and hosted release checks remain pending.

The final focused regression and all five required automated gates passed:
OpenAI migration, service-worker privacy, runtime AI spend, privacy/network,
and accessibility release automation. Model-provider tests used stubs; no paid
provider call was made. Structural parsing, whitespace/diff checks and the
74-file public build passed. One parallel accessibility attempt failed to start
Chrome with an invalid CDP port; an unchanged isolated rerun passed. This was a
test-launch failure, not evidence of an app defect or manual accessibility.

## Approved release preparation and practical follow-through

Dean subsequently requested merge and a further usefulness improvement. Main
`1fe846c3` was reconciled without changing the previously tested app bytes.
The separate employer-path draft remains untouched and outside this release.
The new candidate reserves cache378 after verified production history high377.
No public employer sample or Resume implementation changes are included.

Claude's second review recommended a ready-to-use question instead of another
continuation panel. Each card now has a collapsed "What to ask" prompt and an
explicit copy button. Questions ask the office to confirm requirements and next
steps; they assert no entitlement. Copy uses only fixed public wording, never
member notes. Clipboard denial reveals a selectable question with an announced
status. An exact current plan match displays "In your plan" or "You marked this
step done" on the existing card; neither denotes a benefit award.

The final synthetic regression exercises copy success/denial, exact public
payloads, unchanged storage, chosen/done labels and unrelated-step exclusion,
in addition to the existing phone/desktop and save/return checks. All five
required local gates, structural parsing and the public build passed after
these changes. Hosted/rollback acceptance is a separate release step. Manual
assistive-technology and real-member outcome evidence remain unverified.
