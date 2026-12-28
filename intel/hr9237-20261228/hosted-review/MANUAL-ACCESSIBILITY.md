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

## Guided first pass on a Mac

Use the immutable [tested preview](https://6b32e235ce33da90371a18b1--veteranbridge-tools.netlify.app/?tool=dashboard). Record your macOS version, Safari version and date before starting. None of these steps have been marked passed on your behalf.

### Round 1: VoiceOver and the policy popup

1. In Safari, open the preview. Turn VoiceOver on with Command-F5 (include Fn if your keyboard requires it). Control-Option is the default VO modifier. If Safari skips links during Tab navigation, enable its Advanced setting to use Tab to highlight each webpage item; record the setting.
2. Use VO-Right Arrow to move through the page and VO-Space to activate controls. If VoiceOver requests interaction with the web area, use VO-Shift-Down Arrow. Open "Policy updates and sources", then activate the policy button inside it.
3. Listen for the policy title and a dialog announcement. Tab and Shift-Tab through the controls. The page behind the popup must not become an interactive focus target. Find the H.R. 9237 source and confirm the signing status and first-payment caveat can be read.
4. Press Escape. Focus should return to the policy opener. Reopen and activate Close; check the same return. Report the actual words spoken, whether focus stayed inside, and where it returned. Stop and record any unexpected result before proceeding.

[Apple VoiceOver basics](https://support.apple.com/guide/voiceover/vo4be8816d70/mac) and [navigation commands](https://support.apple.com/guide/voiceover/cpvokys04/mac).

### Round 2: actual browser zoom

Use Chrome's menu > Zoom to set an explicit 200%, then 400% on the same immutable preview. This changes actual browser zoom; do not use a trackpad pinch or operating-system magnifier as the substitute. At each percentage, open the policy popup and verify the complete signing text, source links, Close and Full Analysis controls can be read and reached by scrolling/keyboard, with visible focus and no lost content or ordinary-content horizontal scrolling. Repeat Home navigation and representative form/error states. Restore 100% afterward.

Record the browser/version, displayed zoom percentage, window size and any clipping. A narrower browser window by eye does not prove an exact 320/375 CSS-pixel viewport; precise viewport rows stay pending until dimensions are recorded. Chrome zoom evidence does not count as Safari/VoiceOver evidence.

[Chrome page-zoom instructions](https://support.google.com/chrome/answer/96810?hl=en).

### Then continue the matrix

After Round 1 and Round 2 observations are recorded, continue the original checklist for headings/landmarks, representative forms, async status and error recovery, push-off, orientation, reduced motion, and color/focus states. Real announcements for Navigator/Resume requests require controlled failure/success fixtures or a bounded approved live test; do not invent an error response or submit personal data. Chrome/NVDA, Edge/JAWS and Android/TalkBack remain distinct required rows.

Reply template: OS/browser/version; screen reader/version; test step; actual announcement; focus result; zoom percentage if applicable; PASS/FAIL/NOT RUN; notes. Do not enter benefit or identity details.
