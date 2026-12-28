# Manual accessibility checks - draft only

Status: PENDING. Automated browser evidence is not manual screen-reader evidence. No production release or payment implementation is authorized.

Use the immutable draft preview identified in HOSTED-REVIEW.md. Record the exact deploy/commit, date, tester, OS/version, browser/version, screen reader/version, input method, expected/actual announcements, focus behavior and evidence for every row. Use synthetic information only.

| Required pairing | Availability in this agent session | Result |
| --- | --- | --- |
| macOS Safari + VoiceOver | No native assistive-technology control available | PENDING |
| Windows Chrome + NVDA | Windows/NVDA unavailable | PENDING |
| Windows Edge + JAWS | Windows/JAWS unavailable | PENDING |
| Android Chrome + TalkBack | Android/TalkBack unavailable | PENDING |

For EACH pairing:

1. Load Home without a saved profile. Confirm page title, language, landmarks and heading order are announced. Use the skip link, then primary navigation with the screen reader and keyboard/touch equivalents.
2. Expand "Policy updates and sources". Activate its policy button. Confirm the named modal is announced, focus enters it, background controls cannot be reached, and Tab/Shift+Tab (or mobile traversal) stays inside. Find the H.R. 9237 source link and read the signing status and payment-date caveat. Close using Escape and the Close button separately; confirm focus returns to the opener. Reopen and use Full Analysis; confirm navigation works without trapping focus.
3. Complete one representative form with synthetic data. Check persistent names, required states, error association, corrections and non-disruptive status announcements. Test invalid input and recovery.
4. In Navigator, test empty/invalid input, a request, progress, reply and a controlled failure. Confirm each status is announced once without moving focus unexpectedly. In Resume, repeat with synthetic work experience and controlled failure/retry. Use approved request fixtures; coordinate any live AI call separately. The browser-automated fixture results do not establish actual spoken announcements.
5. Confirm the production push-off state: no active enable/subscribe controls, permission prompt or misleading push instructions.
6. Test actual browser zoom at 200% and 400%, 320/375 CSS-pixel widths, portrait and landscape. Verify the policy text, sources, Close and Full Analysis controls remain usable with no clipping or ordinary-content horizontal scrolling. CSS-zoom simulation is supplemental, not this manual browser-zoom row.
7. Inspect visible/unobscured focus, normal/hover/focus/active/disabled/error/success states, light/dark mode, reduced motion and forced colors where supported. Normal text >=4.5:1, large text >=3:1, meaningful non-text/focus >=3:1; targets >=44x44 CSS pixels unless a specific reviewed exception applies.

Record results per step; do not replace missing rows with a blanket pass. Any failure blocks accessibility release clearance. After a fix, rerun the full affected flow on the same immutable candidate. If candidate runtime changes, repeat the affected matrix and record its new identity.
