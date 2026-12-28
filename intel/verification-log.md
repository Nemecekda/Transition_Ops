# VERIFICATION LOG — TRANSITION OPS

Standing record of verified benefits/policy claims per the `policy-verification`
skill. Ratings: CONFIRMED / PROBABLE / UNVERIFIED. Anything below CONFIRMED does
not ship.

Entries are append-only. Amend in place only to change a rating, and note why.

---

## V-2026-001 — FY2026 military basic pay raise: 3.8%

- **Claim:** Basic pay increased 3.8%, effective 1 JAN 2026.
- **Rating:** CONFIRMED
- **Verified by:** Dean Nemecek (human verification, read source directly)
- **Verified date:** 2 AUG 2026
- **Citation of record:** CRS In Focus IF10260, *Defense Primer: Military Pay Raise*
- **Corroborating authority:** 37 U.S.C. 1009 (Employment Cost Index formula);
  FY2026 NDAA, P.L. 119-60
- **Basis:** The 3.8% figure is the automatic ECI-indexed raise under
  37 U.S.C. 1009. The FY2026 NDAA authorized **no alternate pay adjustment**,
  so the statutory default took effect.
- **Affected app module:** 2026 POLICY INTEL card → "FY26 NDAA — ENACTED
  18 DEC 2025" block (index.html:13285 and duplicate at 13510)
- **Open item:** The figure currently ships appended to the TRICARE bullet
  inside the NDAA block, which implies the NDAA granted the raise. It did not —
  it declined to override the formula. Corrected per
  `patch-2026-08-02-policy-intel-stage.md`, item 3 — **applied 2 AUG 2026**,
  branch `s2-policy-intel-stage-accuracy`.

---

## V-2026-002 — HVAC Economic Opportunity Subcommittee markup, 24 FEB 2026

- **Claim:** The House Veterans' Affairs Subcommittee on Economic Opportunity,
  chaired by Rep. Derrick Van Orden (R-WI-3), held a markup on 24 FEB 2026.
  The majority headlined 6 GOP GI Bill / disabled-veteran affordability bills,
  but 12 bills were on the agenda — the 6 are a subset. No offsets were attached
  to any bill, so none can advance to a Full Committee markup as they stand.
- **Rating:** CONFIRMED
- **Verified by:** Dean Nemecek (human verification, opened page directly);
  independently re-read 2 AUG 2026.
- **Verified date:** 2 AUG 2026
- **Citation of record:** House Committee on Veterans' Affairs press release,
  "Economic Opportunity Subcommittee Chairman Van Orden Leads Markup of 6 House
  GOP Bills to Modernize the GI Bill and Address Affordability for Disabled
  Veterans," 24 FEB 2026 —
  https://veterans.house.gov/news/documentsingle.aspx?DocumentID=7869
- **Supporting quotes (verbatim, from Van Orden's prepared opening remarks):**
  - "Today, we are marking up 12 bills."
  - "None of the bills being considered here today include the offsets that will
    be necessary to move these bills further in the legislative process."
  - "If we cannot find an offset for a bill, we would not be able to consider it
    at a Full Committee markup."
- **Affected app module:** 2026 POLICY INTEL card → "ON THE HILL — WATCH LIST"
  (index.html:13306-13307 and duplicates at 13531-13532)
- **Finding:** App wording **overstated the stage**. Corrected per
  `patch-2026-08-02-policy-intel-stage.md`, items 1 and 2 — **applied
  2 AUG 2026**, branch `s2-policy-intel-stage-accuracy`.

---

## STAGE CHECKS RUN AGAINST THE SAME WATCH LIST (2 AUG 2026)

Re-verified directly against Congress.gov so the markup finding could be scoped.

| Bill | App stage claim | Actual | Verdict |
|---|---|---|---|
| H.R. 980 | "Passed House 402-2 — awaiting Senate" | Passed House 402-2 (Roll no. 49) 2 FEB 2026; received in Senate and referred to Senate VA Cmte 3 FEB 2026 | **ACCURATE** |
| H.R. 1458 | "Passed House — awaiting Senate" | Passed House by voice vote (suspension, as amended) 2 FEB 2026; received in Senate and referred 3 FEB 2026 | **ACCURATE** |

Sources: congress.gov/bill/119th-congress/house-bill/980/all-actions and
.../house-bill/1458/all-actions, accessed 2 AUG 2026.

Neither H.R. 980 nor H.R. 1458 was part of the 24 FEB 2026 subcommittee markup.
They are a separate, further-along set. The markup bills are not individually
tracked in the app.

---

## OPEN — BELOW CONFIRMED

*(None currently open.)*

---

## CLOSED

### O-2026-001 — H.R. 980 description — CLOSED 2 AUG 2026, one clause was wrong

- **Opened as:** PROBABLE. The CRS summary of the *introduced* text supported
  "more counselor access" but said nothing about flight training or monthly
  outreach, and the bill passed **as amended** with a changed title.
- **Closed by:** reading the engrossed text directly.
- **Citation of record:** H.R. 980, Engrossed in House (BILLS-119hr980eh),
  passed 2 FEB 2026 —
  https://www.congress.gov/bill/119th-congress/house-bill/980/text/eh
  Accessed 2 AUG 2026 (via browser; congress.gov 403s automated fetch).

| Clause as shipped | Engrossed text | Verdict |
|---|---|---|
| "expanded flight training under VR&E" | SEC. 3 — Secretary may approve non-degree flight training within a ch. 31 rehabilitation program, notwithstanding 38 U.S.C. 3680A(b) | CONFIRMED |
| "more counselor access" | SEC. 2 — strikes the second sentence of 38 U.S.C. 3697B(a), removing the requirement that on-campus counseling be delivered by VA employees | CONFIRMED |
| "monthly VA outreach" | SEC. 4(a) — adds 38 U.S.C. 3104(f): a dedicated VR&E line in the Education Call Center and regional-office contact details posted online | **UNVERIFIED — no cadence of any kind appears in the bill. "Monthly" was unsupported.** |

- **Also found, and previously omitted from the app:**
  - SEC. 3(b): the flight-training authority applies to rehabilitation programs
    approved **on or after 1 AUG 2026** — in effect as of this entry.
  - SEC. 4(b): new 38 U.S.C. 3105(c)(2) — VA must approve or deny a VR&E program
    extension request **within 30 days**, with annual reporting for five years.
- **Stage claim:** "Passed House 402-2 — awaiting Senate" re-confirmed accurate.
  Unchanged.
- **Disposition:** bullet rewritten, approved by Dean 2 AUG 2026, applied on
  branch `s2-hr980-bullet-accuracy`. Both render locations.
- **Lesson for `policy-verification`:** an introduced-version CRS summary is not
  evidence about a bill that passed as amended. When actions show "as amended,"
  the engrossed text is the only citation that settles content.

---

## V-2026-003 — President's Military Spouse Commission, EO signed 3 AUG 2026

- **Claim:** A presidential commission on military spouses was established
  recently, reporting directly to the President.
- **Rating:** CONFIRMED
- **Verified by:** s2-intel (rung 1, direct read, no wall). **Independently
  re-read by the Orchestrator the same day** against the same primary document.
- **Verified date:** 5 AUG 2026
- **Citation of record:** Executive Order, "Establishing the President's
  Military Spouse Commission," signed 3 AUG 2026 —
  https://www.whitehouse.gov/presidential-actions/2026/08/establishing-the-presidents-military-spouse-commission-af64/
- **Supporting quotes (verbatim, from the primary text):**
  - Sec. 2: "There is hereby established the President's Military Spouse
    Commission (Commission)."
  - Sec. 3: "The Commission shall advise and assist the President on policies
    that affect military spouses and families."
  - Sec. 3: "developing policies that address challenges faced by military
    spouses in key areas such as housing, employment, healthcare, education, and
    deployment-related support"
  - Sec. 3: provides "the President with a report on the matters described in
    this section at the end of each fiscal year."
  - Sec. 4: "The Department of War shall provide such funding and administrative
    and technical support as the Commission may require."
  - Sec. 4: "The Commission shall terminate 2 years from the date of this order,
    unless extended by the President."
- **"Direct access to POTUS" — CONFIRMED, with a distinction that must not be
  blurred.** The advisory line runs to the President directly: Sec. 3 says
  advise and assist *the President*, and the annual report goes *to the
  President*. The Department of War is the **administrative host** — funding,
  staff, technical support. Reporting line and administrative housing are two
  different things and both are true.
- **Discrepancy noted between the two reads.** s2-intel reported membership
  including the Secretary of Homeland Security and Coast Guard leadership; the
  Orchestrator's read returned the Chairman of the Joint Chiefs, service chiefs,
  and senior enlisted advisors. **Only the Chair is asserted in shipped copy** —
  the spouse of the Secretary of War — which both reads agree on. The full
  membership roster is **not** shipped and is not settled at rung 1.
- **Federal Register status:** **Not yet published as of 5 AUG 2026**; zero
  matching entries on the FR API. No EO number is assigned in the
  whitehouse.gov text. Normal publication lag at two days, not a defect.
- **Affected app module:** 2026 POLICY INTEL card — new entry inserted at
  index.html:13297 and the duplicate render at 13527. **STAGED on branch
  `ops/coverage-charter`, NOT MERGED.** Cache bumped v105 → v106.
- **Actionability — stated plainly because the copy depends on it.** NOTHING is
  actionable for a spouse today. No application, no funding, no eligibility
  change, no program stood up. The order creates an advisory body. Shipped copy
  says so in those terms: "This is an advisory body, not a benefit."
- **Open item:** re-check the Federal Register for the assigned EO number and FR
  citation once published, and amend this entry in place.

---

## V-2026-004 — Dole Act §403 homeless-veteran implementation plan (VA notice, 29 JUL 2026)

- **Claim:** VA announced an implementation plan for section 403 of the Dole Act,
  authorizing VA to provide food, shelter, transportation, and other items to
  homeless veterans when necessary.
- **Rating:** CONFIRMED
- **Verified by:** Orchestrator, rung 1, primary source read directly.
  **DOCTRINE DEVIATION, DECLARED:** this is s2-intel's work. Delegation was
  attempted **three times** and every run died on upstream `529 Overloaded`
  errors. The ladder method is the skill's, not the agent's, so the Orchestrator
  executed rung 1 rather than leave a Commander tasking unserved. **Re-run under
  s2-intel when the staff is available**, and treat this entry as good but
  single-sourced to one analyst.
- **Verified date:** 5 AUG 2026
- **Citation of record:** "Implementation of Section 403 of the Senator Elizabeth
  Dole 21st Century Veterans Healthcare and Benefits Improvement Act," Notice,
  **FR document 2026-15301**, published **2026-07-29**, Department of Veterans
  Affairs. Effective **29 JUL 2026**. Statute: **Pub. L. 118-210**, signed
  **2 JAN 2025**.
- **WALL ENCOUNTERED, and how it was handled.** The federalregister.gov **HTML**
  page 302-redirects to `unblock.federalregister.gov`, a bot interstitial. That
  redirect was **not followed** — an interstitial is not the source. Verified
  instead through the Federal Register **JSON API** and the document's own
  **raw full-text endpoint**, which is the same agency's machine interface to the
  same document. This is the §C.6 rung-1B pattern in practice.
- **Supporting quotes (verbatim, from the full text):**
  - "On January 2, 2025, the President signed into law the Senator Elizabeth Dole
    21st Century Veterans Healthcare and Benefits Improvement Act (the Act;
    Pub. L. 118-210)."
  - "VA may provide to a covered Veteran, as the Secretary determines necessary:
    (1) food, shelter, clothing, blankets, and hygiene items required for the
    safety and survival of the Veteran; (2) transportation required to support
    the stability and health of the Veteran..."
  - "This notice provides information on how VA will implement section 403(a) of
    the Act and is not a solicitation for public comment or a request for
    information."
- **Eligibility:** "covered Veteran" = a homeless veteran per **38 U.S.C. 2002**,
  or a veteran participating in **HUD-VASH**. Assistance is **time-limited
  through 30 SEP 2027** and requires a case-by-case necessity determination by
  the Secretary.
- **ACTIONABILITY — NOTHING. This is the finding that governs disposition.**
  There is **no application, no referral path, no enrollment, and no
  eligibility-determination process** a veteran or a person helping one would
  use. There is **no veteran-facing point of contact** — the only number in the
  notice is a FOR FURTHER INFORMATION CONTACT about the notice itself. Nothing a
  veteran must now do differently. It is internal implementation guidance to VA
  medical centers.
- **DISPOSITION: DOES NOT SHIP AS A POLICY CARD.** It fails the same test the
  military spouse commission failed ([[V-2026-003]]) and for the same reason —
  an authority was implemented, not a benefit a user can obtain. Shipping "VA may
  now provide food and shelter" with no route attached would read to a veteran in
  crisis as an offer, and there is no door to walk through.
- **WHAT IT DID SURFACE — a real content gap, PROPOSED, NOT APPLIED.**
  `index.html` carries **zero** homeless-veteran content: no "homeless", no
  HUD-VASH, no National Call Center. The app does carry the Veterans Crisis Line
  (988 press 1, text 838255). The durable, actionable asset is not this notice —
  it is the **National Call Center for Homeless Veterans, 877-424-3838**,
  verified 5 AUG 2026 against VA's own homeless-programs page: "The call is free,
  confidential, and available 24 hours a day, 7 days a week," staffed by "trained
  professionals... standing by to connect you to your nearest VA," with a live
  chat option. **Proposed as a RESOURCES entry. Dean rules on inclusion; nothing
  applied.**
- **Affected app module:** none. No patch, no CACHE_NAME bump, no DATA_VERIFIED
  change.

---

## V-2026-005 — Rescission of outdated Veterans Choice Program regulations (VA rule, 28 JUL 2026)

- **Claim:** VA is rescinding obsolete Veterans Choice Program regulations,
  superseded by the Veterans Community Care Program as of 6 JUN 2019.
- **Rating:** CONFIRMED
- **Verified by:** Orchestrator, rung 1, Federal Register API. Same declared
  doctrine deviation as [[V-2026-004]] — s2-intel delegation failed three times
  on upstream 529s.
- **Verified date:** 5 AUG 2026
- **Citation of record:** "Rescission of Outdated Veterans Choice Program
  Regulations," **Rule**, **FR document 2026-15210**, published **2026-07-28**,
  Department of Veterans Affairs.
- **Supporting quote (verbatim abstract):** "The Department of Veterans Affairs
  (VA) is rescinding obsolete regulations that were previously implemented for
  the Veterans Choice Program, which has been replaced by the Veterans Community
  Care Program as of June 6, 2019."
- **Does any veteran lose anything? NO.** This removes regulatory text describing
  a program that ended **seven years ago** under the MISSION Act. No current
  entitlement, eligibility, or access route changes. It is housekeeping.
- **APP IMPACT: NONE — verified by grep, not assumed.** `index.html` contains
  **zero** occurrences of "Veterans Choice", "Choice Program", "VCP",
  "Community Care", or "MISSION Act". There is no stale reference to correct
  because the app never carried one.
- **DISPOSITION: LOG ENTRY ONLY.** No patch, no CACHE_NAME bump, no
  DATA_VERIFIED change. Recorded so that if a future contributor finds the
  rescission and wonders whether the app was exposed, the answer and its evidence
  are already here.
- **Affected app module:** none.

---

## V-2026-006 — VET TEC 2.0 core terms (Dole Act §212 / 38 U.S.C. §3699C)

- **Claim:** VET TEC 2.0 is authorized under the Dole Act (Pub. L. 118-210, §212,
  codified 38 U.S.C. §3699C); capped at 4,000 participants per fiscal year;
  covers tuition and fees, housing allowance, and books; charges GI Bill or DEA
  entitlement 1:1; uses VA Form 22-10297; and is **open for applications now**.
- **Rating:** CONFIRMED
- **Verified by:** s2-intel at rung 1, no wall. **Independently re-read by the
  Orchestrator the same day** against VA's own program page.
- **Verified date:** 5 AUG 2026
- **Citation of record:** 38 U.S.C. §3699C via uscode.house.gov;
  https://www.va.gov/education/other-va-education-benefits/vet-tec-2/ (page
  last-updated 5 AUG 2026); Federal Register doc 2025-22954 (VA PRA notice).
- **Supporting quotes (verbatim, VA.gov, 5 AUG 2026):**
  - *"You can apply online right now"* — with a live counter reading
    **"3,332 remaining openings"** of 4,000. Roughly 668 slots already consumed.
  - *"Tuition and fees (we pay your school directly)"*; *"Money for housing
    during your training"*; *"Books and supplies"*.
  - *"If you have remaining entitlement under Survivors' and Dependents'
    Educational Assistance (DEA), Montgomery GI Bill Active Duty, or the
    Post-9/11 GI Bill, we'll charge 1 month of entitlement for every 1 month of
    full-time training."*
  - Statute, §3699C(c): *"Not more than 4,000 covered individuals may participate
    in the program under this section in any fiscal year."*
- **THIS IS NOT THE SPOUSE-CARD CASE, and the distinction is the point.**
  [[V-2026-003]] and [[V-2026-004]] were authorities with no door to walk
  through. VET TEC 2.0 has a live application, a form number, and a decrementing
  counter. It is genuinely available, so the app may describe it as available.
  The defects below were **precision**, not false actionability.
- **Affected app module:** ACTION card (index.html:1069-1070), Career Paths
  (1898-1900, 1906, 2109), WHATS_NEW (2616), 6-month reminder `r-6-vettec`
  (2871), POLICY INTEL card (13311-13312 and byte-identical duplicate
  13541-13542).

---

## V-2026-007 — VET TEC defects found and corrected, 5 AUG 2026

This entry exists because **the app shipped these claims with no record at all.**
The gap surfaced as an incidental during the §F build and was chased here.

- **Rating summary:** three defects WRONG, one UNVERIFIED, all corrected.
- **Verified by:** s2-intel rung 1; Orchestrator independently re-read VA.gov and
  **corrected two proposed fixes that were themselves wrong** (see below).
- **Verified date:** 5 AUG 2026

**(a) The original VET TEC was described as current — WRONG, and it was the
costliest defect.** The original pilot **ended in 2024** and **did not charge
entitlement** (CRS R48588; GAO-25-106876: *"After the pilot ended in 2024,
Congress enacted a new program"*). Four app sites still described it in the
present tense as *"fully covered by VA"* and *"covers tuition + monthly housing
stipend"*, with no cap and no entitlement charge — while the POLICY INTEL card
correctly said entitlement is charged 1:1. **The app contradicted itself about
whether using VET TEC costs GI Bill months.** A veteran reading the Career Paths
module could have enrolled believing their entitlement was untouched. Corrected
at 1898, 1900, 1906, 2109.

**(b) The linked URL served content contradicting the sentence that cited it.**
index.html:1900 pointed at `.../vettec-high-tech-program/`, which now resolves to
VET TEC 2.0 content stating *"This new program has different eligibility
requirements and entitlement rules from the program we offered before."* Repointed
to the vet-tec-2 URL.

**(c) The fields-of-study list was WRONG at four sites.** The app listed
*"cyber, software, cloud, and IT"* / *"cybersecurity, cloud computing, IT"*.
VA's actual list, verbatim: **"Computer programming / Computer software / Data
processing / Information sciences / Media application."** Only *data processing*
matched. Cybersecurity, cloud computing, and IT appear in **neither** the statute
(§3699C(h)(2)) nor VA.gov. Corrected at 1070, 2871, and both card renders.
Line 2109's *"covers cloud/DevOps bootcamps"* was likewise unsupportable and now
points the reader at VA's approved-provider list instead of asserting coverage.

**(d) The exact application-open date is UNVERIFIED at rung 1 — marked, not
softened.** VA's own provider FAQ says only *"once it is available this June"*;
no primary source states the day. Only secondary blogs give the 15th. Every site
now reads **"JUN 2026"**. The month and the currently-open status are separately
CONFIRMED. **Open item:** a tier-3 human check of VA's page history or the
GovDelivery announcement would restore the exact day.

**(e) TWO CORRECTIONS TO THE ANALYST'S OWN PROPOSALS, recorded because both would
have shipped new errors.**
  1. s2-intel proposed fixing the card's eligibility by swapping AND to OR:
     *"veterans under 62 with 36+ months active duty, OR service members within
     180 days."* That reads as though a service member skips the 36-month and age
     tests. **VA.gov's operative test is:** *"1 of these must be true"* — veteran
     discharged other than dishonorable, **or** active-duty within 180 days of
     separating — *"And you must meet both of these requirements"* — 36+ months
     active duty **and** under 62 at approval. **Both conditions apply to both
     paths.** Shipped wording reflects that.
  2. s2-intel proposed keeping *"covers cloud/DevOps bootcamps"* and merely adding
     the entitlement charge. Cloud/DevOps is not in VA's field list, so the
     coverage claim itself was unsupported. Rewritten rather than annotated.
- **Disposition:** all corrections applied on branch `ops/vettec-accuracy`,
  CACHE_NAME v109 → v110. **DATA_VERIFIED held at 1 AUG** — this verified one
  program's claims, not the dataset. COMMANDER lane; staged, not merged.

---

## V-2026-008 — OPM RIF retention and probationary appeals (final rules, 3 AUG 2026)

- **Claim:** Two OPM final rules change federal reduction-in-force retention
  standing and probationary-termination appeals, both effective 2 SEP 2026.
- **Rating:** CONFIRMED
- **Verified by:** Orchestrator, rung 1 — Federal Register API and the
  documents' own raw full-text endpoints. No wall encountered.
- **Verified date:** 6 AUG 2026
- **Citations of record:**
  - "Reduction in Force," **Final Rule, FR doc 2026-15665**, published
    2026-08-03, **effective 2026-09-02**, OPM. Amends 5 CFR Parts 316, 330, 351,
    353, 359, 362, 430. Raw text:
    `federalregister.gov/documents/full_text/text/2026/08/03/2026-15665.txt`
  - "Streamlining Probationary and Trial Period Appeals," **Final Rule, FR doc
    2026-15654**, published 2026-08-03, **effective 2026-09-02**, OPM.
  - Same-day companions, verified present but **NOT relied on** for shipped
    copy: "Reduction in Force Appeals" 2026-15666; "Suitability Action Appeals"
    2026-15650.
- **Supporting quotes, verbatim:**
  - **RETENTION ORDER** — *"Agencies will maintain separate retention registers
    for competitive service and excepted service employees; within each group,
    employees will be ranked by performance credit, augmented by veterans'
    preference, with tenure subgroup and length of service used as tie-breakers."*
  - **POINTS** — *"Preference eligibles with a compensable service-connected
    disability of 30 percent or more receive 5 additional points; other
    preference eligibles receive 3 additional points; non-preference eligibles
    receive no additional points."*
  - **EFFECTIVE** — *"This rule is effective September 2, 2026."*
  - **MSPB → OPM** (2026-15654 abstract) — *"Executive order, 'Strengthening
    Probationary Periods in the Federal Service,' rendered the prior procedures
    for appealing such actions to the Merit Systems Protection Board (MSPB)
    inoperative. This final rule establishes a new, limited appeals process
    adjudicated by OPM."*
- **STATED LIMIT, carried into the record rather than smoothed over:** the
  document does **not** contain a single sentence establishing the complete
  ranking order, and does **not** name one CFR section for retention standing.
  The ordering quote above describes the rule's operation in the preamble; it is
  **not** the codified regulatory text. Anyone relying on exact retention
  mechanics should read 5 CFR 351 as amended.
- **NOT CLAIMED — and the app is built so it cannot drift into claiming it.**
  Both rules amend RIF and appeals regulations, not the hiring-preference
  statutes, but **no sentence in either document states that hiring preference is
  unchanged.** An earlier draft of the card asserted exactly that and it was
  struck before staging. The shipped card states what the rules govern and is
  silent on hiring. The Navigator corpus carries a binding SCOPE LIMIT
  forbidding it to say hiring preference is changed *or* unchanged.
- **THE CONFUSABLE-CLAIM HAZARD — why this shipped to three places, not one.**
  The app already carried a veterans'-preference points claim for **hiring**
  (5 points, 10 with a compensable SC disability or Purple Heart). Shipping the
  RIF numbers (5 / 3) without disambiguation would have left **two different
  point systems, both containing a "5," in one app.** That is the §0.8
  successor-sweep failure arriving as a *confusable-adjacent* claim rather than a
  predecessor — same consequence, different cause.
- **Affected app modules — all corrected in this one ship, no partial fix:**
  - 2026 POLICY INTEL card, **both byte-identical renders**
  - Navigator CORPUS — the two systems split, named separately, with the scope
    limit; plus **RULES 15**, which forbids answering any preference-points
    question without naming the system and requires the Navigator to **ask**
    when the question is ambiguous
  - Guard/Reserve **Military Technician** entry — dual-status techs are federal
    civilian employees subject to RIF and would not otherwise see the card
- **Disposition:** staged on `ops/opm-rif-probation`, CACHE_NAME v110 → v111.
  **DATA_VERIFIED held at 1 AUG** — this verified two rules, not the dataset.
  COMMANDER lane; staged, not merged.

---

## V-2026-008 — AMENDMENT, 9 AUG 2026 (supersedes two statements above)

Re-verified at rung 1 against raw Federal Register full text retrieved by direct
HTTP (`curl`), which returns the complete document. The earlier pass used a
fetch tool that truncated every one of these documents inside the preamble,
before the codified amendatory text. Two statements in V-2026-008 were wrong or
incomplete as a result, and both are corrected here rather than edited above.

1. **"Two OPM final rules" is REFUTED as a count.** The Federal Register API,
   queried mechanically (`agencies=personnel-management-office`,
   `publication_date=2026-08-03`, `type=RULE`), returns **count: 4** —
   2026-15665, **2026-15666**, 2026-15654, **2026-15650**. V-2026-008 recorded
   15666 and 15650 as "verified present but NOT relied on." That was a defensible
   sourcing choice and an indefensible copy outcome: the shipped card said
   "**Two** OPM final rules," which is a count claim, and the omitted 15666 is
   *Reduction in Force Appeals* — the same subject the sentence names.
2. **The STATED LIMIT on retention mechanics is now CLOSED.** V-2026-008 recorded
   that no single sentence established the complete ranking order and no CFR
   section was named for retention standing. Both now read from codified text:
   **5 CFR 351.501** states the order in one section, and **5 CFR 351.504**
   codifies the 5 / 3 / 0 preference points. The preamble-only caveat no longer
   applies to these two claims.

**Method note, carried forward:** these FR text files contain stray NUL bytes.
`file` classifies them as binary and **plain `grep` silently reports no matches
and exits 1** — it does not warn. Counts taken that way are void. Use `grep -a`
or count in Python. One such reading was made and corrected in session.

---

## V-2026-009 — OPM RIF appeals and suitability appeals (final rules, 3 AUG 2026)

- **Claim:** Two further OPM final rules published 3 AUG 2026, effective
  2 SEP 2026, move RIF-action appeals and suitability-action appeals from the
  MSPB to OPM. Neither was in the app.
- **Rating:** CONFIRMED
- **Verified by:** Orchestrator, rung 1 — raw FR full text via direct HTTP.
- **Verified date:** 9 AUG 2026
- **Citations of record:**
  - "Reduction in Force Appeals," **Final Rule, FR doc 2026-15666**, 5 CFR 351,
    published 2026-08-03, effective 2026-09-02.
  - "Suitability Action Appeals," **Final Rule, FR doc 2026-15650**, 5 CFR 731,
    published 2026-08-03, effective 2026-09-02.
- **Supporting quotes, verbatim:**
  - **FORUM** (15666 SUMMARY) — *"OPM will replace the Merit Systems Protection
    Board (MSPB) as the adjudicative agency for such appeals."*
  - **SCOPE** (15666) — *"the final text specifies that only an employee
    furloughed for more than 30 days, separated, or demoted by a RIF action
    taken under part 351 may appeal that action to OPM."*
  - **MERITS BURDEN** (15666) — *"the appellant must prove that the agency
    failed to comply with an applicable statute or OPM regulation governing RIF
    actions under part 351, and the failure prejudiced the appellant by causing
    the appealed action or the loss of a materially more favorable outcome."*
  - **EXCLUSIVITY** (15666) — part 351 procedures are *"the sole and exclusive
    means of appealing a RIF action,"* RIF matters *"cannot be raised in
    grievance procedures or challenged through grievance arbitration,"* while
    preserving collateral jurisdiction of EEOC, Inspectors General, MSPB, DOL
    VETS, and OSC; the no-judicial-review provision is retained.
  - **APPLICABILITY** (15666 DATES) — *"This final rule applies only to a RIF
    action for which an agency issues the employee a specific RIF notice under
    5 CFR 351.802 on or after September 2, 2026."*
- **STATED LIMIT:** codified §§ 351.901–351.907 were read as amendatory text;
  the merits-burden and exclusivity sentences quoted above are from the rule's
  section-by-section analysis of its own final text, not the codified paragraph.
  Direction and effect are not in doubt; exact codified phrasing of §351.901(b)
  should be read before any copy quotes it as regulation.
- **Disposition:** shipped in the same patch as V-2026-010. COMMANDER lane.

---

## V-2026-010 — OPM performance appraisal rule, 91 FR 41521 (IN FORCE 6 AUG 2026)

- **Claim:** A separate OPM final rule, not previously in the app, removed the
  bar on forced/standardized distribution of rating levels, eliminated mandatory
  review of Level 1 ratings, and closed the negotiated-grievance route for a
  rating of record. **Effective 6 AUG 2026 — already in force when verified.**
- **Rating:** CONFIRMED — on codified regulatory text, not preamble.
- **Verified by:** Orchestrator, rung 1 — raw FR full text via direct HTTP.
- **Verified date:** 9 AUG 2026
- **Citation of record:** "Performance Appraisal for General Schedule,
  Prevailing Rate, and Certain Other Employees," **Final Rule, FR doc
  2026-13715, 91 FR 41521**, 5 CFR Parts 351, 430, 537, published 2026-07-07.
  **Effective 2026-08-06. Compliance with 5 CFR 430.208(e)(1) and (2) required
  beginning 2027-01-01.**
- **Supporting quotes, verbatim:**
  - **SUMMARY** — *"eliminates unnecessary summary level patterns; removes the
    prohibition of a forced, or standardized, distribution of performance rating
    levels; eliminates mandatory review of Level 1 ratings; removes the option to
    grieve a rating of record..."*
  - **CODIFIED §430.208(c)** — *"OPM may establish, and refine as needed, a
    standardized distribution of some or all rating levels which agencies must
    apply when rating employees, except that employees appointed under Schedules
    C or G in the excepted service may be excluded..."*
  - **CODIFIED §430.208(k)** — *"Subject to 5 U.S.C. 7116(a)(7), a rating of
    record may not be challenged through the negotiated grievance procedures
    established under 5 U.S.C. 7121."*
  - **CODIFIED §430.208(i)(1)** — a rating of record may be changed *"Within 60
    days of issuance based upon an informal request, as specified in agency
    policies and procedures, by the employee."*
  - **LEVEL 1 REVIEW** — amendatory instruction 5 removes §430.207(c). The
    characterization of what removed (c) required is taken from the rule's own
    SUMMARY, quoted above; the prior text of (c) was not read.
- **HOW THIS WAS MISSED, and why it is the finding rather than a footnote.**
  Issue #16 scoped the work to OPM documents published 3 AUG 2026. This rule
  published 7 JUL 2026 and is invisible to that query. It surfaced only because
  2026-15665's own codified text repeatedly cross-references *"the final rule
  prescribed at 91 FR 41521."* **A date-scoped source query does not bound a
  subject.** The RIF rule that was in scope depends on an appraisal rule that
  was not, and the app's advice line — *"make sure your most recent appraisal is
  accurate and on file"* — was materially incomplete without it: it told members
  to protect a rating while omitting that the union route to fix a wrong one had
  just closed.
- **CORRECTION TO ANALYST PRODUCT, recorded.** s2-intel reported this rule's
  existence — the right catch — but rated it PROBABLE that 2026-15665 does not
  amend §430.208. 15665 **does** amend it: amendatory instruction 48 revises
  §430.208(e)(4) and removes (e)(5). The substance s2-intel identified was right;
  the containment claim was wrong. Both rules touch the section; only 13715
  changes what it means for a member.
- **NOT CLAIMED:** the standardized distribution's *shape* — how many employees
  may receive each level — is not stated. §430.208(c) authorizes OPM to establish
  one; no cap figure exists in this document. No percentage may be published.
- **Disposition:** staged on `ops/opm-rif-appraisal`, CACHE_NAME v114 → v115.
  **DATA_VERIFIED held at 1 AUG** — this verified five rules, not the dataset;
  hold ratified by Dean 9 AUG 2026. COMMANDER lane; staged, not merged.

**IMPACT: SHIP - ACT | A2 | Orchestrator | 9 AUG 2026 | revisit 1 JAN 2027**
A1 population: SEPARATING, GUARD/RESERVE, SPOUSE/FAMILY, ALREADY SEPARATED — all
four, because the trigger is federal civilian employment, which any of the four
may hold (dual-status technicians and spouse-preference hires included).
band: condition-triggered, no milestone band — it keys on being a federal
civilian employee, not on months to separation.
excluded: this does not apply to anyone not in, or entering, federal civilian
service; it does not touch military pay, military force-shaping, or VA benefits.
timing: ACT AVAILABLE NOW (rule in force 6 AUG 2026).
A2 act: "If your rating of record is wrong, request a correction through your
agency's own procedures within 60 days of the date it was issued (5 CFR
430.208(i)(1)) — the negotiated grievance procedure is no longer available."
A3 surface(s): 2026 POLICY INTEL card, both renders (now ONE source —
`renderPolicyIntel()`); Navigator CORPUS (b) and new (c); RULES 16;
Guard/Reserve Military Technician entry.  token: [GUARD/RESERVE]
sweep trigger: FIRED — "amends", "changed from", plus confusable-adjacent
(a THIRD numeric scale, performance credit 7/5/3/0, alongside RIF preference 5/3
and hiring preference 5/10). Executed by `validation-gate`, not here.
**Editorial ruling: the 7/5/3/0 scale is deliberately NOT shipped.** It is real
and codified at §351.503(a)(1), but publishing a third set of points containing
a "5" into a card that already carries two re-opens the exact §0.8
confusable-adjacent hazard V-2026-008 was built to close. The card states the
ordering qualitatively instead. Recorded so this is a decision, not an omission.
A4 cost: A CLOSED WINDOW — the 60-day correction window under §430.208(i)(1),
now the primary route since the grievance route is barred.
EXPIRES: NONE — permanent regulatory change. Revisit 1 JAN 2027, when agency
compliance with §430.208(e)(1)-(2) begins and a distribution may be published.

---

## STANDING TICKLERS — opened 9 AUG 2026 (V-2026-009 / V-2026-010)

Dated items that must fire without anyone remembering this session. Both are
COMMANDER lane on arrival because both touch shipped policy copy.

| Fires | Item | What must happen | Source |
|---|---|---|---|
| **2 SEP 2026** | The four 3 AUG 2026 OPM rules take effect. | The POLICY INTEL entry **FEDERAL SERVICE — RIF AND APPEAL RULES CHANGE 2 SEP 2026** is written in the future tense throughout, and Navigator RULE 16 orders future tense for CORPUS (b). **On 2 SEP that copy becomes wrong by tense.** Flip (b) and the card to present tense; keep the notice-date sentence, which stays true permanently. **CLOSED 4 SEP 2026 — both halves shipped and verified in production. Card: V-2026-016, commit `0d71fc5`. Corpus (b) and RULE 16: V-2026-017 as amended, commit `fa80e5d`, merged via `e33792c`. Preview PASS on the branch deploy before merge; live-edge sweep PASS after.** | V-2026-009 |
| **1 JAN 2027** | Agency compliance with 5 CFR 430.208(e)(1)-(2) begins. | A standardized distribution may be published between now and then. **No cap figure exists today and none may be invented** (V-2026-010, NOT CLAIMED). Re-verify at rung 1; if OPM publishes a distribution, it is a new finding, not an edit. | V-2026-010 |

**Why the 2 SEP item is not optional.** Dean's ruling of 9 AUG 2026 is that the
card must never blend the two effective dates — a member holding a RIF notice in
August has to be able to tell which regime governs it. That ruling is what makes
the future tense correct *today* and wrong *on 2 SEP*. A tense that is only
correct inside a window is a dated liability, and this is the entry that closes
it.

---

## V-2026-011 — Veterans Forge (partner listing, certs group)

- **Claim:** Veterans Forge Inc. is a registered 501(c)(3) nonprofit offering
  hands-on AI training (machine learning, neural networks, data analysis),
  emerging-tech tracks (blockchain, cybersecurity, Internet of Things), and
  career support from resume building to interview preparation, open to
  veterans, active duty, and their spouses/partners, **at no cost to the
  member**.
- **Rating:** CONFIRMED, with one field carried on attestation (see below).
- **Verified by:** Orchestrator, rung 1, live fetch of https://veteransforge.org
  (HTTP 200), independent of the tasking packet.
- **Verified date:** 12 AUG 2026
- **Citation of record:** https://veteransforge.org
- **Supporting quotes (verbatim, veteransforge.org, 12 AUG 2026):**
  - *"Veterans Forge Inc. is a registered 501(c)(3) nonprofit organization. All
    donations are tax-deductible."*
  - Eligibility: *"US military Veterans"*, *"Active Duty, and their
    Spouses/Partners"*.
  - Programs named: AI Training — *machine learning, neural networks, data
    analysis*; Future Technology — *blockchain, cybersecurity, Internet of
    Things*; Career Support — *"From resume building to interview preparation,
    we offer the guidance needed to successfully navigate the job market."*
  - *"founded by Vets for Vets"*.

### COST IS PARTNER-ATTESTED, NOT SITE-VERIFIED — recheck trigger

**No pricing, fee, tuition, or free-access language appears anywhere on
veteransforge.org.** The `cost: "free"` field, which drives the member-facing
**FREE** chip, rests entirely on the Commander's direct confirmation from the
partner.

- **Attestation, verbatim, Dean Nemecek, 12 AUG 2026:** *"classes for veterans
  are free"*.
- **Why this is recorded separately.** Every other field on this entry is
  quotable off a public page. This one is not, so no source diff can detect
  drift. If the partner introduces tuition, the app keeps advertising FREE and
  nothing in the monitoring chain fires.
- **RECHECK TRIGGER — s2-scanner / s2-vetting.** On any of: (a) pricing,
  tuition, or fee language appearing on veteransforge.org; (b) 90 days elapsed
  with no re-attestation; (c) any member report of a charge. On fire, the
  `cost` field is re-verified before it ships another day. Route to COMMANDER
  lane — it is user-facing benefits copy.
- **Note the attestation covers "classes for veterans."** It does not by its
  own words cover active duty or spouses, who are listed as eligible. Treated
  as covered by the partner relationship for now; fold into the same recheck.

### HELD — guard_reserve eligibility

Guard/Reserve is **not** claimed. It appears nowhere on veteransforge.org, and
the eligibility array ships as `["veteran","active","spouse"]`. Awaiting Robbe.
This is a held item pending confirmation, **not an omission by oversight** — if
it lands, it is a one-line amendment to this entry and to the array.

- **Affected app module:** RESOURCES certs group, `veterans-forge`
  (index.html:2809). Second entry to carry `relationship: "partner"` under the
  disclosure convention established in 7a95351; render side unchanged.

---

## V-2026-012 — AI crawler control tokens (robots.txt policy basis)

- **Claim:** The user-agent tokens governing AI search retrieval are distinct
  from those governing model training, such that blocking a training crawler
  does not remove a site from that vendor's AI search results.
- **Rating:** CONFIRMED
- **Verified by:** Orchestrator, rung 1, each vendor's own crawler
  documentation fetched live. No secondary sources used.
- **Verified date:** 12 AUG 2026
- **Citations of record:**
  - OpenAI — https://developers.openai.com/api/docs/bots
  - Anthropic — https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
  - Google — https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers
  - Perplexity — https://docs.perplexity.ai/guides/bots
  - Common Crawl — https://commoncrawl.org/ccbot
- **TWO CITATION URLS MOVED.** Both were reached through a cross-host 301 and
  re-fetched at the destination; the destinations above are the citations of
  record. `platform.openai.com/docs/bots` now redirects to
  `developers.openai.com/api/docs/bots`, and
  `support.anthropic.com/en/articles/8896518-...` now redirects to
  `support.claude.com/en/articles/8896518-...`. Neither old URL was cited
  anywhere in this repo, so nothing was replaced; this entry is the first
  record of either.
- **Supporting quotes (verbatim):**
  - OpenAI, GPTBot: *"crawl content that may be used in training our
    generative AI foundation models"*. OAI-SearchBot: *"used to surface
    websites in search results in ChatGPT's search features"*, and *"Sites
    that are opted out of OAI-SearchBot will not be shown in ChatGPT search
    answers."*
  - Anthropic, ClaudeBot: *"collecting web content that could potentially
    contribute to their training"*. Claude-SearchBot: *"analyzes online
    content specifically to enhance the relevance and accuracy of search
    responses"*. Claude-User: *"When individuals ask questions to Claude, it
    may access websites"*.
  - Google, Google-Extended: *"manage whether content Google crawls from
    their sites may be used for training future generations of Gemini
    models"*, and *"Google-Extended does not impact a site's inclusion in
    Google Search nor is it used as a ranking signal in Google Search."*
  - Perplexity, PerplexityBot: *"designed to surface and link websites in
    search results on Perplexity. It is not used to crawl content for AI
    foundation models."* Perplexity-User *"generally ignores robots.txt
    rules"*, so a directive aimed at it is advisory only.
  - Common Crawl, CCBot: an open repository *"universally accessible and
    analyzable by anyone"*.

### What this corrected

The audit initially rated the `GPTBot` block as a CRITICAL AI-retrieval
blocker. **The vendor documentation disproves that.** GPTBot governs training
only, OAI-SearchBot was never blocked, and every AI *search* retriever was
already permitted. The finding was downgraded to MEDIUM and re-characterised:
the pre-existing file was inconsistent about **training** (opting out of
OpenAI and Common Crawl while permitting Anthropic and Gemini training), not
about search. Recorded because the first rating was wrong and the pull is what
caught it.

### Commander's ruling, 12 AUG 2026

Option B, full discovery. Training crawlers are allowed deliberately. The
reasoning of record: these systems will answer a veteran's benefits question
whether or not this site is in their corpus, so the only variable is the
quality of what they learned from. Placing primary-source-verified content in
the corpus is harm reduction consistent with the standing constraint that
wrong transition information causes direct harm.

- **NOT VERIFIED, deliberately:** Applebot and Applebot-Extended. Rung 1
  returned a truncated page and no tier-2 escalation was authorised. Both
  remain unnamed in robots.txt and therefore permitted by the wildcard, which
  is status quo. Open item, not an omission.
- **Service worker is not involved.** `robots.txt` is absent from the `ASSETS`
  precache list, but that alone would not settle it, since the fetch handler
  runtime-caches any GET returning 200. The controlling fact is that crawlers
  do not execute service workers at all. No cache-version bump can gate what a
  crawler reads, so none was made.
- **Affected app module:** `robots.txt`. No change to `index.html`, `sw.js`,
  or `sitemap.xml`.

---

## V-2026-013 — ChatGPT Plus free-year offer for service members, veterans, retirees

- **Claim:** OpenAI offers one free year of ChatGPT Plus to verified U.S. veterans and
  retirees who transitioned from active duty within the past 12 months, and to active
  service members who will transition within the next 12 months; verification is via
  ID.me; personal ChatGPT accounts only; the subscription renews at the standard paid
  rate after the free year unless cancelled.
- **Rating:** CONFIRMED
- **Verified date:** 13 AUG 2026
- **Ladder tiers used:** tier 1 WebFetch returned **HTTP 403** on both URLs. Tier 2
  orchestrator browser read the ToS in full. The offer page itself required **tier 3**.
- **HUMAN-VERIFIED | D. Nemecek | 2026-08-13 | chatgpt.com/veterans-claim | offer open;
  "Offer unavailable" is a state-dependent label, not a closed offer; eligibility
  headline, ID.me wording, mobile-app-store restriction, existing-subscriber
  auto-credit, no end date stated**
- **HUMAN-VERIFIED | D. Nemecek | 2026-08-13 | KnowVA M21-1 Part X, Subpart i, 6.B
  (Article 554400000177950, changed 22 APR 2026) | full section incl. tables** —
  recorded here because it arrived in the same session; it governs
  [[V-2026-011]]-adjacent BDD content, not this offer.
- **Citations of record:**
  - https://chatgpt.com/veterans-claim (tier 3)
  - https://help.openai.com/en/articles/12803158-chatgpt-plus-for-service-members-veterans-retirees-terms-of-service (tier 2)
- **CITATION URL MOVED.** The tasked URL ended `...-chatgpt-plus-for-servicemembers-veterans-terms-of-service`
  and redirects to `...-chatgpt-plus-for-service-members-veterans-retirees-terms-of-service`.
  The destination is the citation of record.
- **Supporting quotes (verbatim, OpenAI Help Center, 13 AUG 2026):**
  - *"This promotion is exclusively for verified U.S. military veterans and retirees who
    transitioned from active-duty service within the past 12 months, and active service
    members who will transition within the next 12 months. Verification through ID.me is
    required. The offer can be redeemed only on an eligible personal ChatGPT account."*
  - *"After the promotional period, your subscription will renew at the standard rate
    unless canceled."*
  - *"expires after 1 year from the date claimed"*; *"There is a limit of one offer per
    eligible subscriber."*
  - *"Accounts that belong to an Enterprise workspace cannot redeem this personal
    subscription offer, even from a personal workspace."*
  - *"If your current Plus subscription was purchased through a mobile app store, the
    offer is unavailable while that subscription is active."*
  - *"Existing web Plus users should not cancel before applying the offer."*

### The renewal term is the reason this card is worded the way it is

The tasking brief framed the offer as expiring per member. The ToS is sharper: it
**converts to paid**. A member who claims during transition is billed at the standard
rate twelve months later, which for someone who separated is roughly the point the pay
gap bites hardest. The description leads with the eligibility window but states the
renewal in its own sentence, and the push notification carries it in the body rather
than ending on good news.

### RECHECK TRIGGER — s2-scanner

The ToS page read **"Updated: 9 hours ago"** at verification time. This offer is being
actively revised. Recheck on any of: (a) the page's Updated stamp advancing; (b) an end
date appearing, since none is published today; (c) any change to the 12-month windows.
Route COMMANDER lane — it is user-facing benefits copy with a money consequence.

- **HELD, not claimed:** `guard_reserve`. The ToS says "active-duty service" throughout
  and is silent on Title 10 mobilisation, so extending it to Guard/Reserve would be
  inference. `spouse` is excluded outright: the offer is "exclusively for" members,
  veterans, and retirees.
- **Affected app module:** RESOURCES employment group, `chatgpt-plus-veterans`;
  WHATS_NEW v95. Arm's-length listing, no `relationship` field.

---

## V-2026-014 — BDD filing-window mechanics (M21-1 Part X, Subpart i, 6.B)

- **Claim:** A BDD claim received with more than 180 days of remaining service is
  **denied**, not held, except where the member has 180 or fewer days remaining by the
  time VA works it. A claim inside 90 days is **excluded** from BDD but not denied, and
  is processed under FDC, the standard process, or another available program. A claim
  with no known discharge date is an incomplete application under 38 CFR 3.159(a)(3)
  and is not accepted. Date of claim is the day following RAD regardless of receipt date.
- **Rating:** CONFIRMED
- **Verified date:** 13 AUG 2026
- **Ladder tier:** 3. Tier 1 WebFetch hit a JavaScript gate; tier 2 orchestrator browser
  rendered the KnowVA shell and topic tree but never the article body across three
  attempts. No CAPTCHA encountered or attempted.
- **HUMAN-VERIFIED | D. Nemecek | 2026-08-13 | KnowVA M21-1, Part X, Subpart i, 6.B
  (Article 554400000177950, changed 22 APR 2026) | full section captured, tables
  included**
- **Citation of record:** M21-1 Part X, Subpart i, 6.B, per the record above. No URL is
  cited because the article body is not machine-readable; see the KnowVA dead-end entry
  in `coverage-charter-landscape.md`.

### This closes two claims that were BLOCKED since 3791b17

Both were carried as BLOCKED rather than UNSUPPORTED, on the rule that an unreachable
source is an ACCESS failure and not an evidence failure. That distinction held: the
claims were unread, not wrong, and the record confirms them.

**It also corrects my own citation.** I recorded these as living in M21-1 **Part VIII**,
Subpart i, Chapter 1, Section A, and pointed tier-2 attempts at that article. They are in
**Part X**, Subpart i, 6.B. Part of why the browser returned a shell with zero `BDD`
occurrences is that it was aimed at the wrong document. The wrong location is preserved in
the commit body of 3791b17 and in this session's SITREPs; it appears in no shipped file.

### The wording changed as a result, and it matters

The app's previous phrasing was *"cannot process before T-180"* — passive, and it reads
like a queue. The record says the claim is **denied**: Non-BDD EP 400, denial via the
On Active Duty selection, a *Non-BDD Claim – Request Resubmission* letter, reason
*"More than 180 days of remaining service."* Denial is an adverse action.

**The aging-in exception ships wherever the denial ships**, per the Commander's ruling of
13 AUG 2026. Publishing the denial alone would tell members something harsher than the
truth, and a member who filed at T-200 and is now at T-170 would wrongly believe their
claim is dead.

### Corroboration of already-shipped content

6.B.2.b — date of claim is the day following RAD regardless of receipt date —
independently confirms the `38 CFR 3.400(b)(2)(i)` correction shipped in 3791b17.
6.B.1.b–c confirms the sub-90 language shipped on `/bdd-timeline/` in 1d3351a **exactly as
written**; that page needed enrichment, not correction.

- **Affected app module:** `/bdd-timeline/` sections "More than 180 days out", "Fewer than
  90 days left", and "Who can use BDD".

---

### Send record — V-2026-013

OneSignal broadcast for the ChatGPT Plus listing was **sent 13 AUG 2026**, on the
Commander's explicit go, after live deploy verification confirmed the listing serving in
production (RESOURCES 47, sw v124). Title: *"Free Year of ChatGPT Plus — Window Open"*.
Body carried the renewal warning rather than ending on the offer. Launch URL
`https://transitionops.org/?tool=resources`.

**Known friction, accepted deliberately:** the app reads only the `tool` URL parameter, and
`subTab` initialises to `vsos`, so the notification lands two taps from the card. No
deeper deep-link exists — there is no category, hash, or search parameter, no DOM `id` on
resource cards, and no `scrollIntoView` anywhere in the app. Ruled acceptable because the
push body carries the material facts on its own.

---

V-2026-015 | 26 AUG 2026 | SkillBridge rank-tier primary-source pass
Method: project-mount source extraction (unzip-to-text), keyword scan
with pre-stated success conditions, full-table reads. Run by S2
(chat session), attested by Dean.
Sources verified: AR 600-81, 25 MAR 2026 (eff 25 APR 2026, supersedes
12 MAR 2024 ed.), Table 5-1 | AFI 36-2671, 31 MAR 2026, Table 1 |
SPFI 36-2672, 31 MAR 2026, Table 1 | MARADMIN 280/24, 17 JUN 2024
(eff 31 AUG 2024) | CI 1040.7 (USCG retains 180-day ceiling).
Findings: rank-tiered durations 60-120 days (USCG excepted at 180);
approval elevated to O-6/GO tiers; Army Cat III = first GO w/ GCMCA,
O-4 and above; AF O-6 ineligible absent ETP. Navy: NO SOURCE — gap
held open, no Navy tiers asserted anywhere in app copy.
Live-file defect confirmed against main prior to patch: blanket
180-day and O-4+ approval language, index.html:2849/2903 plus
residuals :2812/:8761 (Patch E).

---

## Integration provenance - parallel verification histories

Record identity is the pair (source identifier, original record identifier).
The two source histories below independently assigned overlapping numeric IDs.
Original claims, ratings, dates, and amendments are retained verbatim; this
integration adds no verification rating and does not combine their findings.

### Source identifier: CLONE-0433f333e1de16d2dfd06e0cad4cb9a1ba025008

V-2026-016 | 02 SEP 2026 | VA combined-rating Table I reconciliation
Method: current primary-source direct read, full-table review, and exact code
comparison at clone HEAD 29593bf. Sources accessed 02 SEP 2026.
Rating: CONFIRMED | Source ladder: 1 (binding regulation and official VA)
Sources verified: 38 CFR 4.25, Combined Ratings Table,
https://www.ecfr.gov/current/title-38/chapter-I/part-4/subpart-A/section-4.25
| VA, About Disability Ratings,
https://www.va.gov/disability/about-disability-ratings/
Findings: Arrange disabilities from greatest to least. For each additional
rating, carry the whole-number value produced by Table I into the next
combination. After all ratings are combined, convert the final value once to
the nearest degree divisible by 10; a final value ending in 5 adjusts upward.
The live clone contained two calcVACombined implementations and the active
one carried decimal intermediate values. Vector [60,30,10] must carry
60 -> 72 -> 75, then convert once to 80. Claims that the app produces an
official result, that intermediate decimals are carried, or that a particular
rating is the goal are withheld.

IMPACT: SHIP — ACT | A2 | s2-intel | 02 SEP 2026 | revisit NONE
A1 population: SEPARATING (active component) · GUARD/RESERVE · ALREADY SEPARATED   band: condition-triggered; no single band   excluded: This does not apply to SPOUSE/FAMILY as the rated claimant.   timing: ACT AVAILABLE NOW
A2 act: "Use VA's Combined Ratings Table from highest to lowest and treat any Transition OPS result as unavailable until it matches Table I."
A3 surface(s): VA MATH · /va-math/   token: [VA MATH]   sweep trigger: FIRED calculator capability and worked-example claims
A4 cost: MONEY
EXPIRES: NONE

---

V-2026-017 | 02 SEP 2026 | BDD decision, effective-date, and exam claims
Method: current primary-source direct read and cross-source claim separation
at clone HEAD 29593bf. Sources accessed 02 SEP 2026.
Rating: CONFIRMED | Source ladder: 1 (binding regulation and official VA/DoD)
Sources verified: VA, Pre-discharge claim,
https://www.va.gov/disability/how-to-file-claim/when-to-file/pre-discharge-claim/
| Veterans Benefits Administration, Benefits Delivery at Discharge Program,
https://benefits.va.gov/BENEFITS/benefits-delivery-discharge-program.asp
| VA, VA claim exam,
https://www.va.gov/resources/va-claim-exam/
| 38 CFR 3.400, effective dates,
https://www.ecfr.gov/current/title-38/chapter-I/part-3/subpart-A/subject-group-ECFR429f47d98271c40/section-3.400
| VA, Disability effective dates,
https://www.va.gov/disability/effective-date/
| DoDI 1332.35, Transition Assistance Program for Military Personnel,
https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/133235p.pdf?ver=2018-11-08-133557-850
Findings: The BDD filing window is 180 to 90 days before separation and VA
says the program may help speed a decision. VBA states a goal of a decision
within 30 days after separation; it is not a guarantee. Eligibility requires
availability for VA exams during the 45 days after filing. VA permits a member
to request rescheduling by contacting the VA medical center or contractor at
least 48 hours in advance and warns that rescheduling may delay the claim.
An effective date as early as the day after separation depends on an awarded
claim and governing effective-date rules; it is not a guaranteed Day-1 rating
or decision. DoDI 1332.35 supports duty-time release for required TAP
workshops and briefings, but does not establish priority for BDD exams or give
a Transition Assistance Office authority to override the chain of command.
Blanket post-discharge processing-time and delayed-compensation projections
are withheld for lack of a current source matching claim type and measurement
period.

IMPACT: SHIP — ACT | A2 | s2-intel | 02 SEP 2026 | revisit NONE
A1 population: SEPARATING (active component) · GUARD/RESERVE on qualifying full-time active duty   band: 6 Months Out · 3 Months Out   excluded: This does not apply to SPOUSE/FAMILY or ALREADY SEPARATED members as BDD claimants.   timing: ACT AVAILABLE NOW
A2 act: "File VA Form 21-526EZ through BDD on VA.gov while 180–90 days remain; with fewer than 90 days, file a standard disability claim instead."
A3 surface(s): CRITICAL WINDOWS · REMINDERS · TIMELINE · Navigator CORPUS/RULES · Lead Comms   token: [CRITICAL WINDOWS], [REMINDERS], [TIMELINE]   sweep trigger: FIRED Day-1, reschedule, priority, and processing-time claims
A4 cost: A CLOSED WINDOW
EXPIRES: NONE

---

V-2026-018 | 02 SEP 2026 | SkillBridge service/paygrade tier reconciliation
Method: current primary-source direct read, full-table review, and exact-copy
sweep at clone HEAD 29593bf. Sources accessed 02 SEP 2026.
Rating: CONFIRMED | Source ladder: 1 (current official service issuances/pages)
Sources verified: AR 600-81, 25 MAR 2026, Table 5-1,
https://home.army.mil/lee/9617/7922/2401/AR-600-81-2026.pdf
| AFI 36-2671, 31 MAR 2026, Table 1,
https://static.e-publishing.af.mil/production/1/af_a1/publication/afi36-2671/afi36-2671.pdf
| SPFI 36-2672, 31 MAR 2026, Table 1,
https://static.e-publishing.af.mil/production/1/hqsf/publication/spfi36-2672/spfi36-2672.pdf
| MARADMIN 280/24, 17 JUN 2024,
https://www.marines.mil/News/Messages/Messages-Display/Article/3809908/interim-guidance-on-the-implementation-of-the-skillbridge-program/
| USCG ALCOAST 202/26,
https://content.govdelivery.com/accounts/USDHSCG/bulletins/41eb992
| MyNavyHR, SkillBridge,
https://www.mynavyhr.navy.mil/Career-Management/Transition/SkillBridge/
Findings: Army, Air Force, Space Force, and Marine Corps standard published
tiers span 60 to 120 days. Coast Guard permits up to 180 days. Current Navy
guidance sets 180 days for E-5 and below, 120 days for E-6 through E-9 and
O-4 and below, and 90 days for O-5 and above; qualifying DIB/CBP/ICE programs
may receive up to 180 days regardless of paygrade. Approval authorities also
vary by service and paygrade. No source supplies a population denominator for
"most members rate 60-120 days" or similar prevalence language, so those
claims are withheld. This record closes and prospectively supersedes only the
Navy-source gap recorded in V-2026-015; the SHIP-A ruling and hardStartDay
-180 planning boundary remain in force.

IMPACT: SHIP — ACT | A2 | s2-intel | 02 SEP 2026 | revisit NONE
A1 population: SEPARATING (active component) · GUARD/RESERVE when service guidance permits   band: 18 Months Out · 12 Months Out · 9 Months Out · 6 Months Out · 3 Months Out   excluded: This does not apply to SPOUSE/FAMILY or ALREADY SEPARATED members.   timing: ACT AVAILABLE NOW
A2 act: "Use the current service instruction or MyNavyHR SkillBridge page applicable to you to confirm your maximum days and approval authority before setting a start date."
A3 surface(s): CRITICAL WINDOWS · REMINDERS · Navigator CORPUS · RESOURCES   token: [CRITICAL WINDOWS], [REMINDERS], [RESOURCES]   sweep trigger: FIRED "most members," "most rank categories," "many grades," and Navy source gap
A4 cost: A CLOSED WINDOW
EXPIRES: NONE


### Source identifier: MAIN-d82516389ed5906febad467cfe57887acda97053

## V-2026-016 — OPM RIF and appeal rules IN FORCE 2 SEP 2026 (tense flip shipped)

- **Claim:** The four OPM final rules of 3 AUG 2026 took effect 2 SEP 2026. The
  shipped POLICY INTEL card still read "future law, not current law" in the
  future tense, wrong by tense as of 0000 2 SEP. A fifth rule — the MSPB's own
  jurisdictional withdrawal, effective the same day — was absent from the app.
- **Rating:** CONFIRMED
- **Verified by:** S2, 3 SEP 2026, rung 1 — Federal Register full text direct.
  MSPB rule read from the federalregister.gov public-inspection document.
  Orchestrator, 4 SEP 2026, live-edge verification only; the FR and MSPB
  sources were not re-derived and remain S2's attestation.
- **Verified date:** 3 SEP 2026 (sources) / 4 SEP 2026 (live edge)
- **Citations of record:**
  - "Reduction in Force," **Final Rule, FR doc 2026-15665**, 5 CFR 351,
    published 2026-08-03, effective 2026-09-02.
  - "Reduction in Force Appeals," **Final Rule, FR doc 2026-15666**, 5 CFR 351,
    published 2026-08-03, effective 2026-09-02.
  - "Probationary and Trial Period Termination Appeals," **Final Rule, FR doc
    2026-15654**, published 2026-08-03, effective 2026-09-02.
  - "Suitability Action Appeals," **Final Rule, FR doc 2026-15650**, 5 CFR 731,
    published 2026-08-03, effective 2026-09-02.
  - MSPB, "Appellate Jurisdiction Update II," **Final Rule, RIN 3124-AA33**,
    public-inspection doc **2026-16456**, effective 2026-09-02 — removes MSPB
    regulatory jurisdiction over probationary-termination, suitability, and RIF
    appeals; not applied to pending cases or to actions taken before the
    effective date; Foreign Service RIF jurisdiction (22 U.S.C. 4010a) retained.
- **No stay, injunction, or delay** was found against any of the five rules.
- **Shipped:** commit `0d71fc5`, branch `ops/opm-rif-in-force`, merged to `main`
  4 SEP 2026. Six string-literal edits to `index.html`, header and five verb
  phrases, plus the RIN 3124-AA33 companion cite. `sw.js` CACHE_NAME v129 to
  v130. No structural change, no new assertion beyond the citations above.
- **Preserved deliberately:** "RIF notices issued before 2 SEP 2026 are
  processed under the prior rules — the date on your notice decides which
  regime governs it." Per Dean's ruling of 9 AUG 2026 the card must never blend
  the two effective dates; that sentence stays permanently true and was not
  touched. Verified present at the live edge post-merge.
- **LIVE-EDGE VERDICT: PASS** (4 SEP 2026, production, post-publish).
  `future law, not current law` expected 0, got **0**. `IN FORCE, 2 SEP 2026`
  expected 1, got **1**. `sw.js` `transition-ops-v130` expected 1, got **1**.
  Full anchor sweep: all eight new anchors returned 1, all six retired strings
  returned 0, the retained notice-date line returned 1, and stale cache
  `transition-ops-v129` returned 0 at the edge. `origin/main`, local `main`, and
  `raw.githubusercontent.com/main` all at `0d71fc5` — no publish lag, no partial
  deploy.
- **OPEN — the 2 SEP tickler is only half closed.** The tickler ordered "Flip
  (b) and the card to present tense." The card shipped; **CORPUS (b) did not**.
  `netlify/functions/navigator.js` is live and still future tense: **line 25,
  RULE 16** instructs the model to "answer in the future tense" for CORPUS (b),
  and **line 190** reads "FUTURE LAW, effective 2 SEP 2026 — not current law,"
  carrying "will be ranked by" and "will receive 5 additional points." A member
  reading the card now gets the correct framing; a member asking the Navigator
  is told it is future law. The Navigator is being instructed to be wrong.
  The corpus carries the notice-date sentence in two places — preserved on any
  flip, per the same 9 AUG ruling.
- **Disposition:** card CLOSED and verified in production. Corpus (b) OPEN,
  COMMANDER lane, needs its own branch, a `policy-verification` pass against
  this entry, and `nav-token-regression`. No cache bump — `navigator.js` is a
  Netlify Function and backs no `ASSETS` entry. The tickler row above stays
  open until (b) ships.
- **Source entry:** `intel/V-2026-016-opm-rif-in-force.md`
- **Staged patch:** `patch-2026-09-03-opm-rif-tense-flip.md`

---

## V-2026-017 — Navigator corpus (b) and RULE 16 flipped to in force (STAGED)

- **Claim:** The Navigator's CORPUS (b) and RULE 16 still described the four OPM
  rules as future law after they took effect 2 SEP 2026. RULE 16 instructed the
  model to "answer in the future tense," so the Navigator was under standing
  orders to give a wrong answer while the POLICY INTEL card beside it read
  correctly. Recorded OPEN in [[V-2026-016]]; this entry is the fix.
- **Rating:** CONFIRMED
- **Sources:** unchanged from [[V-2026-016]] — FR docs 2026-15665, 2026-15666,
  2026-15654, 2026-15650, and MSPB RIN 3124-AA33 (FR public-inspection doc
  2026-16456), all verified by S2 on 3 SEP 2026. This patch asserts nothing
  beyond them. No re-derivation was performed for this entry.
- **Verified date:** 3 SEP 2026 (sources) / 4 SEP 2026 (edit evidence)
- **Commit:** `fa80e5d` on `ops/opm-rif-corpus-b`, base `0d71fc5`. Scope:
  `netlify/functions/navigator.js` only, two lines, seven edits.

| # | Edit |
|---|---|
| R16-1 | RULE 16: CORPUS (b) "take effect 2 SEP 2026 — answer in the future tense" to "are IN FORCE NOW as of 2 SEP 2026 — answer in the present tense" |
| C-1 | "FUTURE LAW, effective 2 SEP 2026 — not current law … all take effect that day" to "IN FORCE since 2 SEP 2026 … all took effect that day" |
| C-2 | "From 2 SEP 2026 employees will be ranked by" to "Since 2 SEP 2026 employees are ranked by" (date retained by Commander ruling) |
| C-3 | "or more will receive 5 additional points" to "or more receive" |
| C-4 | "RIF appeals will move from the MSPB to OPM and will be open only to" to "have moved … and are open only to" |
| C-5 | "appeals also move to OPM" to "appeals have also moved to OPM" |
| C-6 | MSPB carve-out ADDED per Commander ruling: Board jurisdiction over RIF, probationary-termination, and suitability appeals ended 2 SEP 2026; pending cases and pre-2-SEP actions stay with the Board; Foreign Service RIF jurisdiction (22 U.S.C. 4010a) retained |
- **Grep verdicts:** every `old_str` asserted before writing — all seven
  `old=1 / new=0`, aborting on mismatch; all seven post-edit `old=0 / new=1`.
  Presence: 11 new anchors at 1 each, including `RIN 3124-AA33`,
  `public-inspection doc 2026-16456`, and `(22 U.S.C. 4010a)`. Absence: 0 each
  for `answer in the future tense`, `FUTURE LAW`, `not current law`,
  `all take effect that day`, `From 2 SEP 2026 employees will be ranked by`,
  `will receive 5 additional points`, `will move from the MSPB`,
  `will be open only to`, `appeals also move to OPM`.
- **Preserved by Commander ruling, verified present after the edits:** the
  notice-date-controls clause in **both** places it appears (count 2, lines 25
  and 190, neither inside any match window); `NEVER describe both in one undated
  present tense.`; `TWO OPM EFFECTIVE DATES — NEVER BLEND THEM`; and
  `CORPUS (c) … IN FORCE NOW as of 6 AUG 2026`.
- **nav-token-regression: PASS, exit 0** — 16 tokens in three-way MAP /
  MANIFEST / LIVE_TOKENS sync, 6 bracketed CORPUS headers all mapped, identical
  to the pre-edit baseline. Encoding PASS (zero curly quotes, zero U+00A0),
  `node --check` OK, untouched-region PASS (one file).
- **No cache bump, proven not assumed:** the ASSETS-backed path check returns
  empty and `sw.js` is absent from the diff. `navigator.js` is a Netlify
  Function and backs no `ASSETS` entry. `CACHE_NAME` stays `transition-ops-v130`.
- **PREVIEW VALIDATION: NOT PERFORMED.** No result exists and none could. The
  commit `fa80e5d` is local only; `origin/ops/opm-rif-corpus-b` carries
  `0d71fc5`, which is main's tip and therefore the PRE-edit branch. Netlify has
  never built an artifact containing this change, so no branch deploy of it can
  have been exercised. **PREVIEW WARRANTED** and still owed: the honest test is
  to ask the deployed Navigator a RIF question and read the tense back. Static
  checks prove structure and citation integrity, never answer quality.
- **Disposition:** STAGED, COMMANDER lane, unmerged. Not in production.
- **Tickler [[V-2026-009]] — NOT closed in full.** The card half closed on
  4 SEP 2026 (V-2026-016, `0d71fc5`, verified at the live edge). The corpus half
  is authored and gated but unmerged, so the shipped Navigator still answers in
  the future tense. The tickler closes when `fa80e5d` reaches `main`, not when
  it is written. The row above is marked STATUS accordingly.

---

## V-2026-017 — AMENDMENT, 4 SEP 2026 (preview verdict, merge, live-edge sweep)

Supersedes three statements in [[V-2026-017]] above, each of which was true when
written and is now overtaken: **PREVIEW VALIDATION: NOT PERFORMED**;
**Disposition: STAGED … Not in production**; and **Tickler [[V-2026-009]] — NOT
closed in full**. The entry body is left as written; this amendment carries the
change.

- **Merged:** `fa80e5d` reached `main` via merge commit `e33792c`. Netlify
  production deploy `6a9ac67e03841e00086d10c4`, commit `e33792c`, state `ready`,
  published 2026-09-04 13:24Z. Corpus (b) and RULE 16 are in production.

### PREVIEW VALIDATION: PASS

Performed by the Commander against the branch deploy
`https://ops-v-2026-017-corpus-b-record--veteranbridge-tools.netlify.app`
(deploy `6a9abd3cfd8ab300085987a7`, commit `e33792c`, `ready`, built
2026-09-04 12:44Z) **before** the merge. Two questions, both PASS.

- **Q1, RIF retention.** The answer led *"RETENTION PREFERENCE IN A RIF — IN
  FORCE SINCE 2 SEPTEMBER 2026"* and stayed in the present tense throughout.
  Ranking, preference points, and appeals content correct. The MSPB carve-out
  was stated. The notice-date rule was flagged CRITICAL. The 6 AUG
  performance-rating rule was kept separate with its own date — RULE 16's
  NEVER BLEND THEM guardrail holding under live conditions, which is the
  behaviour the guardrail exists to produce and the reason it was left standing.
- **Q2, pending MSPB appeal.** Correctly stated that a pending case stays with
  the Board, that the notice date decides the regime, and closed with a
  confirm-your-notice-date next step. This is the exact question the C-6
  carve-out was added to answer, and it could not have been answered before.

### LIVE PRODUCTION VERIFICATION: PASS

Run by the Orchestrator against `https://transitionops.org` after Netlify
published `e33792c`. Independent of the S2 codeload sweep, and of the preview.

- **Navigator corpus, read from the live edge** (`/netlify/functions/navigator.js`,
  HTTP 200, 55,062 bytes): nine new anchors at **1** each, including
  `are IN FORCE NOW as of 2 SEP 2026 — answer in the present tense`,
  `IN FORCE since 2 SEP 2026`, `Appellate Jurisdiction Update II, RIN 3124-AA33`,
  `public-inspection doc 2026-16456`, and
  `Foreign Service RIF jurisdiction (22 U.S.C. 4010a)`. Seven retired strings at
  **0** each, including `answer in the future tense`, `FUTURE LAW`, and
  `not current law`.
- **Preserved, verified live:** notice-date-controls clause **2** (both places);
  `NEVER describe both in one undated present tense.` **1**;
  `TWO OPM EFFECTIVE DATES — NEVER BLEND THEM` **1**.
- **Card, re-confirmed unchanged:** `IN FORCE, 2 SEP 2026` **1**,
  `future law, not current law` **0**, `sw.js` `transition-ops-v130`.
- **Log entries live:** V-2026-016 **1**, V-2026-017 **1**. Navigator function
  endpoint reachable (HTTP 405 on GET, POST-only).

### OBSERVATION — candidate corpus clarification, NOT part of this action

In the Q1 preview answer the Navigator glossed 3-point preference eligibility as
*"service-connected disability of any percentage, or Purple Heart."* That is an
elaboration beyond corpus text, which says only *"other preference eligibles 3,"*
and it omits other preference-eligible categories under **5 U.S.C. 2108**. Ruled
by the Commander as **not a defect and not part of this action**. Logged as a
**candidate corpus clarification** for a future pass: enumerate the 5 U.S.C. 2108
categories in CORPUS (b), or instruct the model not to enumerate them, so the
answer stops narrowing the class on its own. No change made here, and no
verification of the 2108 categories was performed for this entry.

- **Disposition:** CLOSED. Both halves of the 2 SEP tickler shipped and verified.
- **Tickler [[V-2026-009]]: CLOSED 4 SEP 2026.** The row above is flipped from
  STATUS to CLOSED. Card closed via V-2026-016 (`0d71fc5`); corpus (b) and
  RULE 16 closed via this amendment (`fa80e5d`, merged as `e33792c`).

---

## V-2026-018 — FEDVIP enrollment window + Gray Area Future Retiree rungs (STAGED)

- **Claim:** The reminder ladder had no rung for the FEDVIP dental/vision
  enrollment window (opens 31 days before a retirement date, closes 60 days
  after, enrollment not automatic) and no rung for Guard/Reserve members
  entering the gray area with 20 good years. Both are hard-deadline,
  non-automatic actions with no in-app prompt.
- **Rating:** CONFIRMED
- **Sources:** as asserted in `intel/patch-2026-09-04-fedvip-gar-ladder.md`,
  eleven claims marked VERIFIED by S2 on 4 SEP 2026 — benefeds.gov ABO FAQ and
  FEDVIP Fact Sheet (OPM-sponsored, primary), myairforcebenefits.us.af.mil
  (.mil), dfas.mil Gray Area Retirees guide (primary, updated Mar 2026),
  Army Echoes Aug–Oct 2026 (DFAS Cleveland and TRICARE Communications bylines),
  soldierforlife.army.mil Army Service Center, MOAA citing DFAS (Apr 2026),
  tricare.mil/LifeEvents/QLE. Patch records no stays, injunctions, or pending
  rule changes found on 4 SEP 2026.
- **NOT RE-DERIVED FOR THIS ENTRY.** This record covers the *application* of the
  patch, not its sourcing. No primary source was re-read during execution and no
  URL was fetched. The CONFIRMED rating rests entirely on the S2 pass the patch
  asserts. If that pass is not itself logged, this entry does not substitute
  for it.
- **Verified date:** 4 SEP 2026 (sources, per patch) / 4 SEP 2026 (edit evidence)
- **Commit:** `0e93163` on `ops/fedvip-gar-ladder`, base `b405193` (main's tip).
  Scope: `index.html` (+3), `sw.js` (1 line), and the patch file itself.
  Three str_replace operations, no other changes.

| # | Edit |
|---|---|
| OP 1 | `index.html` — inserted rungs `r-1-fedvip` (CRITICAL, BENEFITS, mo:1) and `r-1-gar` (HIGH, GUARD/RESERVE, mo:1) immediately after `r-1-final` |
| OP 2 | `index.html` — inserted rung `r-p1-fedvip` (HIGH, BENEFITS, mo:-1) immediately after `r-p1`; TRICARE QLE 90-day period folded into this rung rather than given its own |
| OP 3 | `sw.js` — `CACHE_NAME` `transition-ops-v130` → `transition-ops-v131` |

- **Grep verdicts — pre-write:** the patch's three anchor assertions each
  returned exactly 1 (`10x harder without base access`,
  `bridge income depending on your state`, `transition-ops-v130`); abort was
  armed on any other count. A fourth gate not called for by the patch was added:
  each `old_str` had to occur exactly once in its target file — all three
  returned 1, so no replacement target was ambiguous. Nothing was written until
  all gates cleared.
- **Grep verdicts — post-write:** presence `r-1-fedvip` 1, `r-1-gar` 1,
  `r-p1-fedvip` 1, `transition-ops-v131` 1. Absence `transition-ops-v130` 0.
  Ladder order confirmed by id sequence: `r-1-final` → `r-1-fedvip` → `r-1-gar`
  → `r-0-ets`, and `r-p1` → `r-p1-fedvip` → `r-p4`.
- **Escape integrity, proven not assumed:** the new rungs carry literal
  `\u26A0\uFE0F` and `\u2014` sequences that had to survive as backslash escapes,
  not glyphs. `old_str`/`new_str` were extracted programmatically from the patch
  file rather than retyped, so no transcription path existed. Witness: literal
  `\u26A0` 20 → 21 (+1, the one new title), real `⚠️` character 1 → 1
  (unchanged — nothing was converted). Per-op `\u` delta was computed from the
  strings themselves and re-checked against the actual file delta after each
  write, aborting on mismatch. Delimiters balanced: `{`/`}` +2/+2 and +1/+1,
  `[`/`]` likewise, quote deltas even (54, 20).
- **Syntax:** `node --check sw.js` OK. All three inline `<script>` blocks in
  `index.html` parse clean and parse *identically* before and after the edit
  (plain JS, no JSX/Babel, so this is a true parse test, not a lint).
- **Cache-name sequence — no live collision. Correcting an earlier claim in
  this session.** A survey of `CACHE_NAME` at every local and remote branch tip
  shows **no branch but this one holds `transition-ops-v131`**. The string
  appears only inside the *history* of `ops/openai-parallel-clone`: `cfa5f52`
  (30 AUG 2026) bumped v130→v131, `93b3545` moved v131→v132, the branch climbed
  to v140, and `4377a6b` "Correct service-worker cache sequence" (31 AUG 2026)
  wound it back to **v130**, where its tip sits today. An earlier `git log -S`
  probe returned "2 commits" for v131 and was reported as a live claim on that
  name; that was wrong. `-S` counts commits where a string's occurrence count
  *changed*, so it matched the commit that created v131 and the one that removed
  it, neither of which is reachable as a value at the tip.
- **The real cache exposure, which that error obscured.**
  `ops/openai-parallel-clone` is unmerged, **61 commits ahead of main**, and its
  tip `CACHE_NAME` is `transition-ops-v130` — *identical to main's*. Merging it
  as-is ships no cache bump at all, so returning users keep a stale service
  worker. Merging it after this branch would additionally regress v131 → v130.
  This branch's own v130 → v131 bump is correct against main and is unaffected.
  Merge order and a re-bump on `ops/openai-parallel-clone` need a Commander
  ruling.
- **PREVIEW VALIDATION: NOT PERFORMED.** Commit `0e93163` is local only and was
  not pushed. No `origin/ops/fedvip-gar-ladder` ref exists, so Netlify has never
  built an artifact containing these rungs and no branch deploy of them can have
  been exercised. Static checks prove structure and encoding, never render.
- **Rungs render but do not fire.** Per the patch's own note, the in-app
  ETS-triggered local alert channel remains INERT — these rungs appear on the
  timeline and will not produce a notification until that channel is fixed
  (same gate as `ops/vgli-tail-reminders`). A member who does not open the app
  gets nothing.
- **Anchor caveat carried forward:** rungs are anchored to the member's
  separation date, which equals the retirement date for retirees. No separate
  retirement-date anchor was built. Design ruling remains open if the two ever
  need to diverge.
- **member-impact: NOT RUN.** The skill requires a SHIP/DECLINE assessment after
  a CONFIRMED rating and before copy is drafted. The patch carries source
  verification but no member-impact section, and none was performed during
  execution. Owed before merge.
- **Disposition:** STAGED, COMMANDER lane (benefits content + deploy pipeline),
  unmerged, unpushed. Not in production. `main` remains at `b405193` and
  contains zero of these ids.
- **Execution incident, recorded for the pattern:** the three edits sat
  uncommitted across a session boundary. GitHub Desktop auto-stashed them on a
  branch switch (`stash@{0}: On ops/fedvip-gar-ladder: !!GitHub_Desktop`) and
  left HEAD on `main` with a clean tree, which reads as total loss on first
  inspection. Recovered whole from the stash and verified byte-identical by the
  escape and delimiter witnesses above. This is the third GitHub_Desktop stash
  of this shape in the log's recent history. **Standing correction: agent work
  gets committed to its branch in the same session it is written, never left
  uncommitted for a later turn.**

---

## V-2026-019-EO-20260908 - September 8 records, benefits tools and employment order

- **Rating:** CONFIRMED directive and independently verified existing VA/DOL
  guidance; no completed implementation or new member eligibility inferred.
- **Canonical source:** https://www.whitehouse.gov/presidential-actions/2026/09/accelerating-access-to-veterans-benefits-and-employment-opportunities/
- **Access:** 2026-09-08, ladder tier 1, s2-intel. Signature/publication date
  September 8, 2026; official fact sheet and Executive Orders index corroborate.
  Parent's independent HTTP-200 capture at 23:07:33.164689 UTC: 300210 bytes,
  SHA-256 `51add04a294087c213d492b49b5ad611828e20696fd10cedc2f7d3e9fe765949`.
- **Source mapping:** section 2(a)(iii), 30-day agency record-sharing target;
  2(b), 120-day IT-contract interoperability review/modification; 2(a)(i)-(ii)
  and 3, 180-day ongoing sharing systems, digital tools and TAP/workforce
  updates; 4(b)-(c), law/funding and no enforceable right/benefit limitation.
- **Existing acts:** current VA BDD/standard-claim instructions, mode-specific
  STR handling, personal eVetRecs/SF180 access, and installation TAP-office
  registration guidance. Exact sources, dates, supersession limits, and each
  act's A1-A4 assessment are in
  [the source and impact packet](patch-2026-09-08-veteran-records-order.md).
- **IMPACT: DECLINE / INOCULATE | A2 | s2-intel, integrated by s3-devops |
  2026-09-08 | revisit NONE.** No EO-created member act. The public announcement
  can prompt an incorrect inference of automatic claims or a guaranteed job.
  Existing claims/TAP routes close the "what do I do now?" question in the same
  ship. A4: NOTHING attributable to the order alone. EXPIRES: NONE for the
  historical directive; re-verify when agencies establish availability.
- **A1:** active separating members, applicable Guard/Reserve and separated
  veterans for records/benefits context; spouse/family readers assisting a
  member, with no new entitlement. Condition-triggered by the announcement,
  not a personal deadline or promised opening date. A2: NOTHING - context;
  separately assessed existing acts are SHIP - ACT in the linked packet.
- **A3:** shared Policy Intel renderer at both current locations, DD214 intro,
  TAP+ intro, v98 What's New pointer, and matching Navigator corpus. Tokens:
  [VA PAY], [DD214], [CRITICAL WINDOWS], [RESOURCES]. Confusion sweep FIRED:
  agency 30/120/180-day targets and TAP update. Personal window/reminder and
  milestone data stay unchanged; calendar target calculations stay internal.
- **Release status:** see the linked source and impact packet for implementation
  scope, validation evidence, and release disposition. CONFIRMED rates source
  content and does not certify deployment or agency implementation. No registry
  changes accompany this finding.


## V-2026-022 - TAMP enrollment timing and eligibility scope (verified 10 September 2026)

**Status:** CONFIRMED for the two existing app mismatches below, as rated by the retained S2 primary-source review and independently checked by force-mod. Classification: existing_app_error. No recent policy change or newly expanded eligibility is established by this baseline audit. No app content or release is approved by this record.

**Enrollment timing:** The app's TRICARE TRANSITION action step says to enroll before the 20th to lock coverage on the first of the next month. [TAMP Prime instructions](https://www.tricare.mil/Plans/SpecialPrograms/TAMP/PrimeOptions), updated 17 April 2025, say members already enrolled in a Prime option must reenroll for TAMP, send the enrollment before leaving active duty, and have enrollment retroactive to separation. Exact proof: "Your enrollment date is retroactive to your separation date." The [TAMP overview](https://www.tricare.mil/TAMP) independently places the qualifying TAMP period at separation. The generic calendar-month instruction conflicts with this applicable route. Prime instructions must not be generalized to every plan or converted into a universal new deadline.

**Eligibility scope:** The app's list omits preplanned-mission orders, qualifying Title 32 section 502(f) national-disaster orders, and sole-survivorship discharge. The current [TAMP overview](https://www.tricare.mil/TAMP), updated 15 May 2025, includes them. It also requires Selected Reserve affiliation immediately following release from regular active duty; agreement alone is incomplete. Its Guard/Reserve categories specify more than 30 consecutive days, whereas app shorthand says "30+." [Activation/deactivation scenarios](https://tricare.mil/Plans/Eligibility/NGRMandFamilies/CoverageScenarios), updated 17 June 2025, corroborate the more-than-30 threshold and coverage for the identified contingency/12304b/national-emergency scenarios. Service personnel determine eligibility and record it in DEERS; the app's incomplete checklist does not replace that determination.

**Verification:** S2 accessed the primary bodies on 10 September 2026 at Tier 1; no access wall was encountered. This canonical entry transcribes that reviewed evidence and does not claim a new source read. Retained evidence consists of tool-return text, not original HTTP/PDF bytes. No prior source baseline establishes when a policy changed. The linked TAMP Select page was read as a companion, not used to apply Prime enrollment rules to Select. CHCBP was read only to cross-check the app's post-TAMP 60-day bridge statement.

**App module:** TRICARE TRANSITION decision-window module; audited root index.html lines 3316, 3321, and 3323, with the rendered eligibility heading at 14658. The mapped statements also match the published app capture completed 10 September 2026 at 18:21:29.971 UTC; see the [scoped comparison and review brief](j1-s2-baseline-review-2026-09-10.md). This is mapped-statement equality, not a whole-app audit.

**Member-impact:** PENDING formal assessment. The reviewed correction inputs concern separating members, qualifying Guard/Reserve members, and eligible families who could infer wrong enrollment timing or rule themselves out. Preserve service personnel and milConnect/DEERS as the determination route. These inputs are not a completed A1-A4 assessment, member-facing copy, or release authority.

**Evidence packet:** [Reviewed source records](../scratchpad/j1-openai-local/private/evidence/cadence-pilot-2026-09-10/s2/baseline-review/proposed-verification-records.md), [source receipts and hashes](../scratchpad/j1-openai-local/private/evidence/cadence-pilot-2026-09-10/s2/baseline-review/source-receipt.json), and [independent review](../scratchpad/j1-openai-local/private/evidence/cadence-pilot-2026-09-10/force-mod/BASELINE-INDEPENDENT-REVIEW.json). Local private evidence; no new provider call or publication.

---



## V-2026-023 - GI Bill transfer allocations and Purple Heart/DES exception (verified 10 September 2026)

**Status:** CONFIRMED for the two existing app mismatches below, preserving the retained S2 rating and independently reviewed scope. Classification: existing_app_error. This is not a newly enacted transfer benefit or unrestricted authority to add dependents after separation.

**Post-separation allocations:** The app says people can "only reduce/revoke" transferred months after separation. [DoDI 1341.13, Change 1](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/134113p.pdf), section 3.3.g.(2)(a)2, PDF page 14, permits modifying allocations and distributing unused/unallocated months to family members who received transferred benefits before separation or retirement; changes use milConnect. Exact proof: "distribute unallocated and unused months of benefits". [VA's transfer page](https://www.va.gov/education/transfer-post-9-11-gi-bill-benefits/) corroborates changes to unused transfers and the milConnect route. Section 3.3.g.(1)(a), PDF page 13, identifies a limited death-of-original-transferee exception to the normal bar; it does not establish unrestricted new-dependent transfers.

**Purple Heart/DES qualification:** The app makes not being in an MEB an unqualified prerequisite, while placing its Purple Heart exception only beside the additional service obligation. DoDI section 3.3.b.(4)(e), PDF page 11, preserves TEB eligibility for otherwise eligible Purple Heart recipients still on active duty or in the Selected Reserve despite limited-duty/DES status. Exact proof: "regardless of whether they are on limited duty or processing through the DES". This exception must not be generalized to everyone undergoing a board.

**Checked distinction:** VA's summary says six years at approval; controlling DoDI section 3.3.b.(3) uses the application/election date. The app's request-date wording is supported by DoDI, and this review proposes no correction to it. The DoDI is dated 25 October 2022, with Change 1 effective 8 November 2023; it is not a September 2026 issuance.

**Verification:** S2 read the primary material at Tier 1 on 10 September 2026 without an access wall. The retained DoDI operative text covers sections 3.3.a-g relevant to these claims, with VA corroboration. This entry transcribes that reviewed evidence; it makes no new-read, original-PDF-byte, PDF-rendering, or recent-change claim. Independent force-mod review found no concrete sourcing correction required.

**App module:** GI BILL TRANSFER, audited root index.html lines 3299 and 3303. The mapped statements match the published app capture completed 10 September 2026 at 18:21:29.971 UTC; scope is documented in the [review brief](j1-s2-baseline-review-2026-09-10.md).

**Member-impact:** PENDING formal assessment. Reviewed correction inputs concern already-separated members with previously designated dependents and otherwise eligible serving Purple Heart recipients. The identified routes are milConnect and the service TEB office. No completed A1-A4 verdict, app copy, or release approval is recorded here.

**Evidence packet:** [Reviewed source records](../scratchpad/j1-openai-local/private/evidence/cadence-pilot-2026-09-10/s2/baseline-review/proposed-verification-records.md), [source receipts and hashes](../scratchpad/j1-openai-local/private/evidence/cadence-pilot-2026-09-10/s2/baseline-review/source-receipt.json), and [independent review](../scratchpad/j1-openai-local/private/evidence/cadence-pilot-2026-09-10/force-mod/BASELINE-INDEPENDENT-REVIEW.json). Local private evidence; no new provider call or publication.

---



## V-2026-024 - BDD examination availability wording (verified 10 September 2026)

**Status:** CONFIRMED wording mismatch, preserving the retained S2 rating and independent review. Classification: existing_app_error. The audit establishes no recent BDD policy change and does not globally re-rate related filing reminders or disability effective-date claims.

**Claim and proof:** The BDD CLAIM prerequisite says "Availability for VA medical exams 45+ days after filing". Both [VA pre-discharge instructions](https://www.va.gov/disability/how-to-file-claim/when-to-file/pre-discharge-claim/), updated 18 June 2026, and [VBA BDD requirements](https://benefits.va.gov/BENEFITS/benefits-delivery-discharge-program.asp), updated 16 April 2025, describe availability during the 45-day period starting when the claim is submitted. VBA's exact proof: "Be available for 45 days from the date the claim is submitted to attend VA exams". The reviewed record notes clearer within-45-days wording elsewhere in the app; the inconsistent prerequisite is the correction candidate.

**Checked/no correction in this sample:** The 180-to-90-day window, continuing standard pre-discharge claim route inside 90 days, SHA Part A requirement, and 30-day decision goal being a goal rather than a guarantee are supported by the two retained VA sources. These limited checks are not an audit of all disability/effective-date claims. Route-specific service-treatment-record handling remains a separate unresolved record, V-2026-025.

**Verification:** S2 accessed both primary bodies at Tier 1 on 10 September 2026 without an access wall. This entry transcribes the reviewed source evidence and does not claim another source read. The two-source timing check and independent force-mod review support this bounded wording finding. No prior source version establishes when a change occurred.

**App module:** BDD CLAIM prerequisite, audited root index.html line 3268. Its mapped statement matches the published app capture completed 10 September 2026 at 18:21:29.971 UTC; see the [review brief](j1-s2-baseline-review-2026-09-10.md).

**Member-impact:** PENDING formal assessment before app copy or correction release. No completed A1-A4 verdict is claimed.

**Evidence packet:** [Reviewed source records](../scratchpad/j1-openai-local/private/evidence/cadence-pilot-2026-09-10/s2/baseline-review/proposed-verification-records.md), [source receipts and hashes](../scratchpad/j1-openai-local/private/evidence/cadence-pilot-2026-09-10/s2/baseline-review/source-receipt.json), and [independent review](../scratchpad/j1-openai-local/private/evidence/cadence-pilot-2026-09-10/force-mod/BASELINE-INDEPENDENT-REVIEW.json). Local private evidence; no new provider call or publication.

---



## V-2026-025 - BDD online service-treatment-record instructions (reviewed 10 September 2026)

**Status:** PROBABLE app-clarification need; unresolved source reconciliation. This preserves the S2 source-rated ambiguity. Classification: unresolved_evidence, with a possible existing app clarification. It is not an access failure, a confirmed reversal, or an approved records-requirement correction.

**Claim and unresolved evidence:** [VA's current pre-discharge page](https://www.va.gov/disability/how-to-file-claim/when-to-file/pre-discharge-claim/), updated 18 June 2026, says VA will "get your service treatment records for you" when a BDD claim is filed online. The [older VBA BDD requirements page](https://benefits.va.gov/BENEFITS/benefits-delivery-discharge-program.asp), updated 16 April 2025, still broadly lists providing a copy, while distinguishing electronic STRs when not filing online. The app lists complete current-period STRs as a prerequisite. Route-specific guidance needs reconciliation before rewriting the records requirement; the unqualified app wording alone must not be used to tell a member to delay an online claim while obtaining a copy.

**Verification:** Both primary sources were read by S2 at Tier 1 on 10 September 2026 without an access wall. PROBABLE reflects evidence/interpretation ambiguity after access, not an unread or blocked source. This canonical record transcribes the retained review; no additional primary-source research was performed. Independent force-mod review explicitly preserved online STR handling as unresolved.

**App module:** BDD CLAIM prerequisite, audited root index.html line 3268. The mapped app statement matches the published app capture completed 10 September 2026 at 18:21:29.971 UTC, as documented in the [review brief](j1-s2-baseline-review-2026-09-10.md). Equality of app wording does not resolve the source ambiguity.

**Member-impact:** NOT RUN. Under member-impact, a finding below CONFIRMED is not assessed. Resolve the route-specific source question before any proposed records-requirement copy or release.

**Evidence packet:** [Reviewed source records](../scratchpad/j1-openai-local/private/evidence/cadence-pilot-2026-09-10/s2/baseline-review/proposed-verification-records.md), [source receipts and hashes](../scratchpad/j1-openai-local/private/evidence/cadence-pilot-2026-09-10/s2/baseline-review/source-receipt.json), and [independent review](../scratchpad/j1-openai-local/private/evidence/cadence-pilot-2026-09-10/force-mod/BASELINE-INDEPENDENT-REVIEW.json). Local private evidence; zero verified recent policy changes, no new provider call, and no app publication.


---



## S2-20260912-TRICARE-SPOUSE - Spouse-sponsored coverage pathway (verified September 12, 2026)

**CONFIRMED: existing spouse-sponsored TRICARE pathway omitted from two reviewed app fields.** Review date: September 12, 2026, America/Chicago (September 13 UTC). Assessor: s2-intel. App correction: PROPOSED / NOT PUBLISHED. No release approval or live-production verification is conveyed by this record.

### Verification

Claim: A separating member can retain TRICARE eligibility as the family member of a spouse who independently qualifies as a TRICARE sponsor. Eligible enrollment changes have a 90-day window measured from separation or TAMP ending. Sponsorship in DEERS must be updated. This is conditional eligibility, not a benefit for every married separating member. Citation of record: [TRICARE Separating From Active Duty](https://www.tricare.mil/LifeEvents/Separating), operative table, accessed September 12, 2026; page updated April 22, 2026. Rung 1, source read successfully.

Corroboration and executable instructions, all primary TRICARE pages read through rung 1 on the same access date:

| Source | Verified contribution |
|---|---|
| [Qualifying Life Events](https://www.tricare.mil/LifeEvents/QLE) | 90-day duration, DEERS update before eligible enrollment changes, required fees or premiums. |
| [Enroll or Purchase a Plan](https://www.tricare.mil/Plans/Enroll) | Independent page corroborates 90-day duration. Prime/Select enrollment rules differ from premium-based plans; late-enrollment reconsideration exists. No permanent-loss claim is supported. |
| [DEERS](https://tricare.mil/deers) | Sponsor adds eligible family members through a Uniformed Services ID card office. DEERS registration and health-plan enrollment are separate steps. |
| [Beneficiary Web Enrollment](https://tricare.mil/Plans/Eligibility/DEERS/BWE) | Enrollment route: milConnect, Benefits, Beneficiary Web Enrollment; some features depend on location. |
| [Active Duty Service Members and Families](https://tricare.mil/Plans/Eligibility/ADSMandFamilies) | Corroborates spouse eligibility for an active-duty sponsor when registered in DEERS. No assumption that every sponsor offers the same plan. |

Effective timing: operative guidance available now. No future effective date or termination appears in these sources. The page-update date is not treated as a policy effective date. The pilot already captured this rule September 10; this review establishes a preexisting app gap, not a newly announced rule. The duration has a second-page cross-check; the precise separation-or-TAMP anchor is stated in the topic-specific Separating page, not independently repeated in a second source read here.

Source caution: the current [spouse companion](https://tricare.mil/LifeEvents/Separating/SpouseInMilitary) contains inconsistent pronouns about whose separation occurs. It was read; the ambiguous sentence is excluded from proof. Its office procedure is independently corroborated by the DEERS page. The saved capture's [Guard/Reserve coverage-scenarios companion](https://tricare.mil/Plans/Eligibility/NGRMandFamilies/CoverageScenarios) was also read; it does not establish the spouse exception. No browser escalation was needed, and no member-specific eligibility record was accessed.

### App comparison

Surface: Critical Windows, TRICARE TRANSITION, `id:"tricare"`; current local `index.html:3316` actionSteps and `index.html:3320` decisionBranch. Both omit this spouse pathway and both match the pilot's September 10 mapped claims after Unicode-escape normalization. Saved app SHA: `f7a62cc39cb7c6d0c2d8f94106f78919065c5faf44117acc3f614bd4ee403b01`. Current local SHA: `b8b653776e7182afa9c09f7909869752a8c8a2a887ee2393d3148eec41cef27e` at HEAD `0fd3c45233c4c21437d55d646a310e6333d6825b`. Exact evidence: [bounded app comparison](j1-s2-value-review-20260912/s2-app-evidence.json).

Related record: V-2026-022 already documents the generic before-the-20th TAMP mismatch; reconcile the shared step under that retained review, without generalizing spouse timing to every plan.

No live-production fetch and no whole-app completeness assertion. A related local reminder, `r-9-tri26.why` at line 2983, calls separation a QLE unconditionally; that same-rule sentence needs its eligibility qualification if this correction proceeds.

### Member-impact assessment

This assessment follows the verified claim above. SHIP - ACT is a usefulness recommendation; app wording, implementation, validation and Dean's release approval remain required.

IMPACT: SHIP - ACT | A2/A3 | s2-intel | 2026-09-12 | revisit NONE

A1 population: ALREADY SEPARATED; SPOUSE/FAMILY. Band: Post-Separation, from separation through the applicable 90-day enrollment window, or from the actual TAMP end through that applicable window. These are the same enrollment act with different event anchors, not two different acts. Excluded: this spouse route does not apply without an independently eligible sponsor spouse and family-member eligibility; this assessment does not cover retirement or Guard/Reserve deactivation as separate events. Timing: ACT AVAILABLE NOW for eligible members within their applicable window.

A2 act: "Have your eligible sponsor spouse add you as a family member in DEERS at a Uniformed Services ID card office, then complete any required eligible plan enrollment changes through milConnect > Benefits > Beneficiary Web Enrollment within 90 days of separation or TAMP ending and pay any required fees or premiums."

A3 surface(s): Critical Windows, TRICARE TRANSITION decision branch and action steps; related Reminders sentence. Token: [CRITICAL WINDOWS], confirmed in the app MAP and Navigator manifest; `node scripts/nav-token-regression.js` passed all assertions. Sweep trigger: FIRED - spouse 90-day enrollment window versus existing TAMP/CHCBP clocks and the generic before-the-20th step; S3 validation owns the narrow reconciliation, not this assessment.

A4 cost: A CLOSED WINDOW. Missing the ordinary QLE enrollment-change period can restrict plan access; late reconsideration and other enrollment opportunities mean permanent forfeiture is not established. No savings amount or prevalence estimate is claimed.

EXPIRES: NONE for the general guidance while authoritative rules remain unchanged; each member's event-relative window expires individually.

Recommendation: stage a scoped correction for Dean's review. No automatic email to members, push, app update, merge, deployment, or Claude retirement follows from this rating.


---



---

## S2-20260915-TRICARE-REFRESH - verified correction package

CONFIRMED: existing app errors and a spouse-pathway omission; not a new September benefit or release approval. Source refresh and member-impact assessments retain V-2026-022 and S2-20260912-TRICARE-SPOUSE lineage. Assessor: S2 Intelligence; access date September 15, 2026 Central (September 16 UTC). Direct Tier 1 source read session began after 00:14:06 UTC; additional bounded reads are timestamped below. Provider crawl timestamps are not origin-fetch timestamps. No raw HTML/PDF archive is claimed. Local app SHA256 b8b653776e7182afa9c09f7909869752a8c8a2a887ee2393d3148eec41cef27e, HEAD 0fd3c45233c4c21437d55d646a310e6333d6825b. All line references from the packet are local, not relabeled production reads. S3 owns the fresh published/live comparison.

## Primary-source register and operative evidence

Each numbered source is a citation of record. Quotes are intentionally short; the surrounding findings paraphrase the opened body.

1. **TAMP eligibility and service determination:** https://www.tricare.mil/TAMP — displayed updated May 15, 2025; reader crawl today. Eligibility section and Benefits section read. Exact timing proof: "the day immediately following release from regular active duty service". The complete category set is: involuntary honorable separation (including VSI and VSP, with the page's retired/retainer-pay qualification on VSP); Guard/Reserve release after more than 30 consecutive active-duty days for a preplanned mission or contingency operation; National Guard release after more than 30 consecutive days under Title 32 §502(f) for a President/Secretary of Defense-declared national disaster; contingency stop-loss release; release following a voluntary contingency extension shorter than one year; sole-survivorship discharge; and regular active-duty separation with agreement **and immediate next-day Selected Reserve membership**. Service personnel determine eligibility and record it in DEERS; milConnect displays it. Eligible family members may be covered. TAMP provides a qualifying 180-day premium-free period. Terminal leave remains active-duty coverage. This list is not a member self-certification.

2. **TAMP Prime reenrollment:** https://www.tricare.mil/Plans/SpecialPrograms/TAMP/PrimeOptions — updated September 11, 2026; crawl two days ago. Reenroll section read. Exact proof: "Send it before you leave active duty so there is no break in coverage." An existing Prime-option enrollee must reenroll for TAMP; the effective enrollment date is retroactive to separation. Use online reenrollment or the regional contractor/USFHP. Available options and geography matter. This rule is specific to Prime options and does not establish a universal before-the-20th or first-of-next-month rule.

3. **TAMP Select companion:** https://www.tricare.mil/Plans/SpecialPrograms/TAMP/SelectOptions — updated April 17, 2025; crawl today. Body read. Select/Select Overseas remain options, with their own provider and claim rules. This source does not impose Prime's reenrollment wording. The initial guessed `/Select` URL returned a nonretryable safe-open error; the authoritative link on the TAMP page led successfully to `/SelectOptions`. No access wall remains for this companion.

4. **Separation and spouse exception:** https://www.tricare.mil/LifeEvents/Separating — updated April 22, 2026; crawl today. Event table and spouse qualification read. Ordinary separation is not itself a universal continuing-TRICARE QLE. Exception: an independently TRICARE-eligible sponsor spouse, and family-member eligibility under that spouse. The eligible enrollment-change period is 90 days from separation or TAMP end, as applicable. The sponsor updates the family relationship in DEERS. This is not automatic eligibility for every married separating member, nor a promise of every plan. The source separately distinguishes retirement and Guard/Reserve deactivation.

5. **Spouse process corroboration:** https://www.tricare.mil/LifeEvents/Separating/SpouseInMilitary — updated November 21, 2024; reader crawl 1.8 years ago. The actual body was read; its older provider cache is a freshness limit. Exact proof: "Visit a local ID card office with your spouse". It identifies the sponsor relationship, dependent ID and sponsor-status-dependent plan options. The newer separation and DEERS pages independently support the operative instructions; this older page is corroboration, not sole support.

6. **QLE timing and required steps:** https://www.tricare.mil/LifeEvents/QLE — updated April 22, 2026; crawl today. Exact proof: "Make the enrollment changes within 90 days following the QLE". Update DEERS, then make an eligible enrollment change once the record reflects it, paying required fees/premiums. Continued eligibility matters: someone who remains eligible for the same plan and wants to retain it may not need a plan change. The general QLE list does not override the specific spouse condition on the separation page.

7. **DEERS family addition:** https://tricare.mil/deers — updated February 23, 2026; crawl today. Exact proof: "Only sponsors can add or remove family members". Family addition uses a local ID card office, with appointment scheduling linked at https://idco.dmdc.osd.mil/ . Contact-detail self-service is not equivalent to adding an eligible family member. Registration establishes the record; it does not replace enrollment in a plan that requires enrollment.

8. **Enrollment and BWE:** https://www.tricare.mil/Plans/Enroll — updated September 23, 2025; crawl today; and https://www.tricare.mil/Plans/Eligibility/DEERS/BWE — updated February 23, 2026; crawl last month. Enrollment requirements, QLE rules and actual BWE navigation read. The latter's exact navigation is "Benefits" → "Beneficiary Web Enrollment (BWE)" after signing into milConnect. BWE supports specified eligible plans; it is not the CHCBP application route. The enrollment page distinguishes Prime/Select event enrollment from premium-plan purchase and explicitly offers contractor contact for late-enrollment reconsideration. No universal plan-selection or permanent-forfeiture promise follows.

9. **Guard/Reserve cross-checks:** https://tricare.mil/Plans/Eligibility/NGRMandFamilies/CoverageScenarios — updated June 17, 2025, crawl today; and https://www.tricare.mil/LifeEvents/Deactivating — updated April 22, 2026, crawl today. Both operative bodies read. These corroborate the **more-than-30-day** threshold and qualifying preplanned/contingency routes. Coverage scenarios also name §12304b and specified national-emergency scenarios; do not erase those by shortening everything to contingency orders. Qualifying TAMP lasts 180 days; the scenarios call day 181 the loss of TAMP eligibility. Deactivation is a QLE with a 90-day plan-change window; it is distinct from ordinary separation. Deactivating says TAMP starts the first day after active duty ends. Use each person's documented actual end date, not imprecise app arithmetic.

10. **CHCBP bridge and timing:** https://www.tricare.mil/Plans/SpecialPrograms/CHCBP — updated June 17, 2025; crawl today. Body read. Premium-based coverage remains a possible bridge for eligible members/families. The ordinary 60-day loss-of-TRICARE window includes TAMP loss. The listed service-member/TAMP scenarios permit up to 18 months; other populations may differ. This page also has a narrower TRS-loss sentence using 30 days. Do not generalize this package's regular-TRICARE/TAMP 60-day act to every TRS/TRR loss or resolve that separate textual issue by guesswork. Eligibility and plan-specific questions go to CHCBP contractor Humana Military, 800-444-5445.

11. **CHCBP actual application and late inquiry:** https://www.tricare.mil/Plans/Enroll/CHCBP_Purchase — updated March 31, 2026; crawl two months ago. Purchasing Coverage and reconsideration sections read. Exact proof: "late initial enrollment". For regular-TRICARE or TAMP loss, purchase within 60 days; submit DD Form 2837 with proof and the initial 90-day payment to Humana Military, Attn: CHCBP, P.O. Box 740072, Louisville, KY 40201-7472. A late applicant is directed to contact the contractor about reconsideration. This supports removing the app's absolute "No recovery path" statement, **not** promising approval or extra time. The older crawl timestamp is a limit; current overview corroborates the ordinary TAMP-loss window.

12. **Select enrollment route:** https://www.tricare.mil/Plans/Enroll/Select — updated March 31, 2026; crawl today. Actual enrollment instructions read. Exact proof: "Call your regional contractor first to discuss your options." BWE, phone and mail/fax routes exist. Humana is East; TriWest is West. Calling every regional contractor "Humana Military" is inaccurate. Use the regional-contractor link, preserving the separately named CHCBP contractor.

13. **Retirement branch safeguard:** https://www.tricare.mil/LifeEvents/Retiring — updated July 31, 2026; crawl today. Event table, reenrollment and retroactive-enrollment paragraphs read. Exact proof: "you may request a retroactive enrollment up to 12 months". Active-duty retirees who want continuous Prime/Select coverage reenroll within 90 days; a late request may be possible within 12 months, with required back fees, and claims wait until enrollment completes. TFL is shown with Medicare Part A **and** Part B; age 65 alone is insufficient. The general enrollment page (#8) independently corroborates the Medicare condition. Do not extend this active-duty retirement rule to every Reserve retirement scenario.

### Date and dollar cross-check disposition

- TAMP's 180 days and the more-than-30 threshold: #1 corroborated by #9; the scenario page also explicitly anchors loss of eligibility at day 181.
- Spouse enrollment's 90 days: #4 provides the separation/TAMP-end event anchors; #6 and #8 independently corroborate QLE timing and payment obligations.
- Prime's before-departure instruction and retroactive separation date: specific plan page #2; #1/#9 corroborate the transitional period around release. No second source read here repeats the exact Prime sentence; do not claim otherwise or broaden it.
- CHCBP's ordinary regular-TRICARE/TAMP 60 days: #10 and #11; specific TRS-loss language remains outside this act.
- Retirement's 90 days: #13 and #6. The optional 12-month request detail is stated by #13; no new independent source is claimed for that detail.
- No dollar amounts were introduced, reverified, or approved. Existing pharmacy figures, travel thresholds, emergency-room average and other healthcare costs remain outside this package.
- Optional statutory cross-check `https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title10-section1145&num=0&edition=prelim` returned "(400) Timeout fetching" at Tier 1. Reported to root for browser escalation; S2 did not retry/bypass. The successfully read implementing agency sources support the core correction; the unread statute is not used as proof. Do not claim the statutory cross-check succeeded without root evidence.

## A1–A4 core assessments, after existing canonical CONFIRMED entries

These are usefulness judgments for review preparation, not approval to publish. All citations below refer to the source register. Token verification on the unmodified local files: `node scripts/nav-token-regression.js`, exit 0, ALL ASSERTIONS PASS; all 16 tokens matched app MAP, function manifest and LIVE_TOKENS.

### V-2026-022 / T1 — determine eligibility without the incomplete checklist

IMPACT: SHIP — ACT | A2/A3 | s2-intel | 2026-09-15 | revisit NONE

A1 population: SEPARATING (active component); GUARD/RESERVE; SPOUSE/FAMILY; ALREADY SEPARATED. All four are justified only insofar as the member is in one of #1's service-determined categories, or an eligible family member. Band: 3 Months Out; 1 Month Out; Post-Separation, during the actual qualifying 180-day period. Timing: ACT AVAILABLE NOW. This does not confer TAMP on all people in those populations.

A2 act: "Ask your service personnel office to determine your TAMP eligibility under the full qualifying-category list, and verify the resulting DEERS record in milConnect."

A3 surfaces: Critical Windows eligibility and prerequisites; corresponding Guard/Reserve summary and healthcare timeline. Tokens: [CRITICAL WINDOWS], [GUARD/RESERVE], [RESOURCES]. Sweep trigger: FIRED — omitted categories, 30+ versus more than 30, immediate Selected Reserve affiliation, automatic-eligibility versus plan-enrollment confusion.

A4 cost: MONEY — failure to establish eligible coverage can expose the member to healthcare charges; no amount claimed.

EXPIRES: NONE for general guidance; individual TAMP coverage is event limited.

### V-2026-022 / T2 — existing Prime enrollment is not automatic TAMP enrollment

IMPACT: SHIP — ACT | A2/A3 | s2-intel | 2026-09-15 | revisit NONE

A1 population: SEPARATING (active component); GUARD/RESERVE; SPOUSE/FAMILY. Band: 1 Month Out. Excluded: this before-departure act does not apply to already-separated members or someone outside a qualifying TAMP Prime-option route. Timing: ACT AVAILABLE NOW for qualifying current Prime-option enrollees approaching release.

A2 act: "If you are TAMP-eligible and continuing an existing Prime option, submit your reenrollment through milConnect or your regional contractor/USFHP before leaving active duty to avoid a coverage break."

A3 surfaces: Critical Windows shared action steps; healthcare timeline and any automatic-enrollment representation. Tokens: [CRITICAL WINDOWS], [RESOURCES]. Sweep trigger: FIRED — before-the-20th, next-month effective date, automatic enrollment, and generic reenrollment wording.

A4 cost: MONEY — acting on the wrong enrollment instruction can interrupt access to covered care.

EXPIRES: NONE; the recommended advance act ends at the individual's departure. This is not a newly invented forfeiture deadline.

### S2-20260912-TRICARE-SPOUSE / T3 — qualified spouse route

IMPACT: SHIP — ACT | A2/A3 | s2-intel | 2026-09-15 | revisit NONE

A1 population: ALREADY SEPARATED; SPOUSE/FAMILY. Band: Post-Separation, event day through the applicable 90-day enrollment-change period from separation or actual TAMP end. Excluded: this route does not apply without an independently eligible sponsor spouse and eligibility as that spouse's family member; retirement/deactivation are separate events. Timing: ACT AVAILABLE NOW for those within the applicable window.

A2 act: "Have your independently eligible sponsor spouse add you as an eligible family member in DEERS through an ID card office, then complete any required eligible plan enrollment change through milConnect → Benefits → Beneficiary Web Enrollment within 90 days of separation or TAMP ending, as applicable, and pay required fees or premiums."

A3 surfaces: Critical Windows new conditional option, action steps, and r-9-tri26's QLE sentence. Tokens: [CRITICAL WINDOWS], [REMINDERS]. Sweep trigger: FIRED — spouse 90-day period versus TAMP and CHCBP clocks and the unconditional separation-QLE claim.

A4 cost: A CLOSED WINDOW — the ordinary event-enrollment window can close; no permanent forfeiture or guaranteed late remedy is asserted.

EXPIRES: NONE for the general rule; individual event window expires separately.

### Registered confirmed collateral claims

The following unique supplemental IDs register the confirmed collateral claims and assessments in this canonical append. Existing verification IDs remain intact.

### S2-20260915-TRICARE-ENROLLMENT / T4 — Select and deactivation are separate paths

Claim: CONFIRMED, #3/#8/#9/#12. Select requires eligible enrollment; Prime's before-departure rule must not be applied universally. Deactivation is a separate 90-day QLE.

IMPACT: SHIP — ACT | A2/A3 | s2-intel | 2026-09-15 | revisit NONE
A1 population: GUARD/RESERVE; SPOUSE/FAMILY. Band: Post-Separation, deactivation day through day 90; the app band label does not turn deactivation into leaving the Reserve. Excluded: this act does not apply to ordinary active-component separation lacking continuing TRICARE eligibility. Timing: ACT AVAILABLE NOW.
A2 act: "After Guard/Reserve deactivation, update DEERS and make any needed eligible plan change through milConnect → Benefits → Beneficiary Web Enrollment within 90 days, contacting your regional TRICARE contractor to resolve plan eligibility or special circumstances."
A3 surfaces: Critical Windows Guard note and its duplicated member-type callout; Guard/Reserve module. Tokens: [CRITICAL WINDOWS], [GUARD/RESERVE]. Sweep trigger: FIRED — separating versus deactivating, generic mandatory reenrollment, MTF-only shorthand.
A4 cost: A CLOSED WINDOW.
EXPIRES: NONE; individual event window expires separately.

### S2-20260915-TRICARE-CHCBP / T5 — preserve both ordinary bridge anchors

Claim: CONFIRMED, #10/#11. Regular-TRICARE loss without TAMP and actual TAMP end are both ordinary application anchors; CHCBP remains conditional and premium based.

IMPACT: SHIP — ACT | A2/A3 | s2-intel | 2026-09-15 | revisit NONE
A1 population: ALREADY SEPARATED; GUARD/RESERVE; SPOUSE/FAMILY. Band: Post-Separation, within 60 days of actual regular-TRICARE or TAMP eligibility loss. Excluded: this specific act does not set the clock for other losses such as TRS/TRR, and it does not apply before a qualifying loss. Timing: ACT AVAILABLE NOW for eligible applicants within that window.
A2 act: "If you want CHCBP after losing regular TRICARE or TAMP, confirm eligibility with Humana Military at 800-444-5445 and submit DD Form 2837, required proof and the initial payment using the official CHCBP purchase instructions within 60 days of that loss."
A3 surfaces: Critical Windows bridge steps and decision paths, timeline, related calendar/reminder text. Tokens: [CRITICAL WINDOWS], [RESOURCES], [REMINDERS], [TIMELINE]. Sweep trigger: FIRED — after-TAMP-only instructions, Day181+60 arithmetic, 90-day spouse clock versus 60-day bridge clock.
A4 cost: A CLOSED WINDOW.
EXPIRES: NONE; individual loss window expires separately.

### S2-20260915-TRICARE-CHCBP / T6 — remove categorical no-remedy claim

Claim: CONFIRMED for the official inquiry route, #11; approval of a late application remains UNVERIFIED for any particular member.

IMPACT: SHIP — ACT | A2/A3 | s2-intel | 2026-09-15 | revisit NONE
A1 population: ALREADY SEPARATED; GUARD/RESERVE; SPOUSE/FAMILY. Band: Post-Separation, after the person's ordinary initial-enrollment deadline; no authority-published new extended deadline established here. Excluded: this does not promise renewed qualification or additional time to an on-time applicant. Timing: ACT AVAILABLE NOW for an inquiry.
A2 act: "If you missed CHCBP initial enrollment, contact Humana Military at 800-444-5445 to ask about the official late-enrollment reconsideration process."
A3 surface: Critical Windows consequence. Token: [CRITICAL WINDOWS]. Sweep trigger: FIRED — no recovery path/permanent-forfeiture claim versus official reconsideration route.
A4 cost: A LOST OR FORECLOSED ELECTION — the app's absolute can cause a member to forgo a permissible request; success is not established.
EXPIRES: NONE; no new deadline inferred.

### S2-20260915-TRICARE-RETIREMENT / T7 — preserve separate active-duty retirement route

Claim: CONFIRMED, #13 corroborated on the 90-day window by #6. Medicare qualification uses #13/#8.

IMPACT: SHIP — ACT | A2/A3 | s2-intel | 2026-09-15 | revisit NONE
A1 population: ALREADY SEPARATED; SPOUSE/FAMILY. Band: Post-Separation, retirement through day 90. Excluded: this is for active-duty retirement and eligible family members, not ordinary separation, Guard/Reserve deactivation or every Reserve retirement situation. Timing: ACT AVAILABLE NOW.
A2 act: "If retiring from active duty and keeping Prime or Select, complete eligible enrollment through milConnect → Benefits → Beneficiary Web Enrollment within 90 days of retirement and pay required enrollment fees."
A3 surfaces: existing retirement branch and retirement callout. Token: [CRITICAL WINDOWS]. Sweep trigger: FIRED — separation, TAMP, retirement and age-65-only TFL shorthand.
A4 cost: MONEY.
EXPIRES: NONE; individual event window expires separately.

### S2-20260915-TRICARE-RETIREMENT / T8 — distinct late-retirement act

Claim: CONFIRMED inquiry/request route, #13; individual acceptance is not guaranteed.

IMPACT: SHIP — ACT | A2/A3 | s2-intel | 2026-09-15 | revisit NONE
A1 population: ALREADY SEPARATED; SPOUSE/FAMILY. Band: Post-Separation, after day 90 and no later than 12 months from active-duty retirement. Excluded: this does not apply to regular separation, deactivation or requests outside that authority's window. Timing: ACT AVAILABLE NOW for the identified eligible group.
A2 act: "If you missed Prime or Select enrollment after active-duty retirement, request retroactive enrollment through your TRICARE contractor within 12 months of retirement and pay any required back enrollment fees."
A3 surfaces: retirement pathway if the package discusses missed enrollment. Token: [CRITICAL WINDOWS]. Sweep trigger: FIRED — no-remedy absolute and confusion with spouse/CHCBP windows.
A4 cost: A CLOSED WINDOW.
EXPIRES: NONE for general guidance; 12-month individual window.



### Resolved root handoff and additional bounded conditions

## Statute access resolved at ladder Tier 2

On September 15, 2026 (Central), root read the exact requested source in the orchestrator browser: https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title10-section1145&num=0&edition=prelim . The first navigation timed out; a later observed tab successfully showed `10 USC 1145: Health benefits`, current edition with laws in effect September 14, 2026. Root read (a)(1)-(4) and amendment history and handed the text to S2. The browser accessibility body was observed; export was unsupported, so no HTML byte archive or independent S2 browser read is claimed. The successful handoff was received before the recorded 2026-09-16 00:19:05 UTC observation. This is an orchestrator Tier 2 read, not human verification.

The statute confirms the 180-day transitional period and categories including involuntary separation; Reserve active duty for more than 30 days under 12304b or 101(a)(13)(B); qualifying stop-loss; voluntary contingency extension shorter than one year; sole-survivorship; agreement to Selected Reserve membership; and qualifying Title 32 502(f) duty. The latter statutory category specifies a Congress/President-declared national emergency, President/Secretary of Defense authorization and federal funding. The amendment history identifies addition of (G) in 2022 and broadening of (B) in 2017; this is not a new September 2026 benefit.

**Statute/agency distinction:** (a)(2)(F) says agreement to Selected Reserve membership; the immediately-next-day detail is in the implementing TRICARE TAMP guidance. The agency's Title 32 summary describes national-disaster orders using different declaring-authority language than statutory (G). Do not claim the two summaries are exhaustive verbatim equivalents or resolve that legal scope by inference. Keep service-personnel determination, link both sources, and describe the displayed list as TRICARE's qualifying-category guidance. For concise app wording, `qualifying Title 32 section 502(f) orders` plus the service determination route preserves the category without restating a disputed shorthand. The source-and-impact record's earlier failed statutory-fetch note is superseded only as to access; the initial failure remains historical evidence.

## Additional primary reads for existing-branch coherence

Both sources were opened and their actual operative bodies read at Tier 1 between **2026-09-16 00:19:36 and 00:19:37 UTC**, September 15 Central; reader crawl today. No origin-byte archive or new provider/model request is claimed.

- https://www.va.gov/health-care/eligibility/ , displayed updated April 3, 2026: the basic requirements and enhanced/other eligibility paths show that a service-connected rating is not a universal condition of VA healthcare eligibility. **CONFIRMED bounded correction:** `VA health care if eligible`, linked to that official page, may replace the existing service-connected-only parenthetical in the already-present civilian option. This is a neutral qualification of an existing option, not a new application instruction, blanket eligibility promise or whole-VA-benefits verification. No expanded A2 is supplied or authorized. The earlier requirement #9's unresolved status is resolved only for that bounded phrase.
- https://www.tricare.mil/LifeEvents/Activating , displayed updated April 22, 2026: members get active-duty-category benefits and family coverage on activation, subject to qualifying orders; Prime enrollment is described at arrival at the final duty station. **CONFIRMED safeguard:** do not turn the existing pre-mobilization reminder into a universal plan-enrollment deadline before departure. A service-personnel/DEERS eligibility check follows the existing verified act; active-duty eligibility and actual plan enrollment remain separate. The more-than-30-day threshold is supported by the already-read activation/deactivation scenarios. No new pre-activation filing deadline is inferred.

## S2-20260915-TRICARE-SELECT — additional distinct Select act

Claim: CONFIRMED. https://www.tricare.mil/Plans/SpecialPrograms/TAMP/SelectOptions and https://www.tricare.mil/Plans/Enroll/Select support eligible TAMP Select enrollment and regional-contractor questions; https://www.tricare.mil/Plans/Eligibility/DEERS/BWE supplies the portal. These were read at Tier 1 in the same source session documented in the source-and-impact record. This does not extend Prime's timing sentence to Select or impose a calendar-month cutoff.

IMPACT: SHIP - ACT | A2/A3 | s2-intel | 2026-09-15 | revisit NONE
A1 population: SEPARATING (active component); GUARD/RESERVE; SPOUSE/FAMILY; ALREADY SEPARATED. All four are included only as qualifying TAMP members/family selecting an available plan. Band: 1 Month Out for arranging the route and Post-Separation during the actual qualifying 180-day period; the same contractor/enrollment act applies, without an invented advance deadline. Timing: ACT AVAILABLE NOW for resolving the route; actual plan enrollment requires eligibility.
A2 act: "If you qualify for TAMP and choose Select, contact your regional TRICARE contractor to confirm the applicable enrollment and effective-date requirements, then complete eligible enrollment through milConnect > Benefits > Beneficiary Web Enrollment."
A3 surfaces: Critical Windows shared plan-selection/action step and healthcare timeline. Tokens: [CRITICAL WINDOWS], [RESOURCES]. Sweep trigger: FIRED - Prime-specific reenrollment versus Select enrollment and blanket calendar-month cutoff.
A4 cost: MONEY - failure to complete applicable enrollment can interrupt access to covered care; no dollar magnitude claimed.
EXPIRES: NONE for the rule; the person's TAMP eligibility is time limited.



## S2-20260915-GIBILL-BDD-REFRESH - verified corrective acts

CONFIRMED: existing GI Bill transfer and BDD timing errors, retaining V-2026-023 and V-2026-024 lineage. Refreshed September 15, 2026 Central by S2 at Tier 1. No new law, policy publication or app release is claimed. The following source record precedes its formal impact assessments.

## Current primary evidence

All five official sources below were opened successfully at policy-verification ladder tier 1 today. No source wall, secondary citation, authentication, or model-provider request was used.

| Primary source | Actual material read and result |
|---|---|
| [DoDI 1341.13 PDF](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/134113p.pdf) | Actual page-indexed PDF text, especially printed pages 10–14: 3.3.a, b.(4), f and g. Document is October 25, 2022, Change 1 November 8, 2023. General eligibility, limited-duty/DES exception, eligible-family conditions, initial designation, later modification and milConnect route were read together. |
| [Official DoD issuance index](https://www.esd.whs.mil/Directives/issuances/dodi/) | The 1341.13 row still identifies Post-9/11 GI Bill, October 25, 2022, Change 1 November 8, 2023, linking the same issuance. This checks the currently listed version; no superseding version was listed in that row. |
| [VA transfer guidance](https://www.va.gov/education/transfer-post-9-11-gi-bill-benefits/) | Current page, updated September 1, 2026. Read eligibility, Purple Heart note, milConnect transfer/change steps, unused dependent benefits and branch help. Corroborates modifying unused transfers through milConnect. The DoDI controls the specifically stated post-separation and Selected Reserve/DES scope. |
| [VA pre-discharge guidance](https://www.va.gov/disability/how-to-file-claim/when-to-file/pre-discharge-claim/) | Actual eligibility/exclusion and filing sections: full-time active duty, known separation 180–90 days away, VA exam availability within the 45-day period beginning at claim submission. |
| [VBA BDD guidance](https://benefits.va.gov/BENEFITS/benefits-delivery-discharge-program.asp) | Actual Program Requirements and How Do You Get Started sections. Independently states availability for 45 days from submission to attend VA exams; corroborates the 180–90-day filing window. |

The PDF's text page boundaries identify printed pages 11, 13 and 14. Three web screenshot requests returned reference identifiers without visible raster images to this agent; **no visual PDF inspection is claimed**. These provisions are prose, and the complete operative wording and section/page boundaries were read from actual PDF text. `source-read-transcript.txt` retains returned primary text; the exact completion of page 14's operative provision is transcribed below. This packet is not an original-PDF-byte archive.

### V-2026-023A — post-separation allocation: CONFIRMED

DoDI 3.3.g.(2)(a)2, printed page 14, expressly permits a separated/retired individual to modify a previously approved allocation of unused benefits and to "distribute unallocated and unused months of benefits" for family members who received transferred benefits before separation or retirement. Section 3.3.g.(2)(b) directs modifications/revocations through the DMDC milConnect web application. VA's change/unused-benefits sections independently identify milConnect for changing transferred months, returning months, and transferring unused months to another eligible dependent.

This does **not** permit an ordinary first transfer after separation or unrestricted addition of new dependents. DoDI 3.3.g.(1)(a), printed page 13, says new family members may not normally be added after separation/retirement and identifies a limited exception upon the originally designated family member's death. Do not turn the normal restriction into an absolute assertion that erases this exception; do not add detailed death-exception instructions without separately verifying that process.

Current local mismatch: `index.html:3303` says "can only reduce/revoke"; `3297` also broadly says the door closes permanently. These need a clear distinction between obtaining initial approval while serving and later managing already approved transfers. Existing family-use limits and service-obligation consequences are not waived by modification.

IMPACT: SHIP — ACT | A2/A3 | s2-intel | 2026-09-15 | revisit NONE

A1 population: ALREADY SEPARATED; SPOUSE/FAMILY as the previously designated beneficiaries. Band: Post-Separation, T+0 onward, condition-triggered when unused entitlement needs reallocation; there is no universal post-separation day cutoff for this modification act. Existing entitlement and dependent-use conditions still apply. This does not apply to a person seeking an ordinary first transfer after separation, or permit unrestricted new dependents. Timing: ACT AVAILABLE NOW for an eligible existing transfer.

A2 act: "If you have an approved transfer from before separation or retirement and unused entitlement to reallocate, use milConnect's Transfer of Education Benefits service to change the allocation or distribute unused/unallocated months only to eligible family members who received transferred benefits before you left service."

A3 surface(s): Critical Windows → GI BILL TRANSFER, particularly consequence, whyMatters and explanatory action context; Navigator corpus only if S3's scoped consistency review finds equivalent claims. Token: [CRITICAL WINDOWS], live in the app MAP, Navigator manifest and LIVE_TOKENS; existing token regression passed today. Sweep trigger: FIRED — correction of the existing "only reduce/revoke" and permanent-door claims must reconcile initial approval versus later modification. S3 owns the sweep; S2 has not executed it.

A4 cost: MONEY — failing to use an available reallocation can leave educational expenses without available transferred entitlement. No fixed amount or guarantee is claimed.

EXPIRES: NONE for the rule; an individual's remaining entitlement and transferee-use eligibility constrain the act.

### V-2026-023B — limited Purple Heart/DES exception: CONFIRMED

DoDI 3.3.b.(4)(a), printed page 11, ordinarily requires members on limited duty or undergoing DES who have not applied for TEB to wait until that process is complete. Paragraph (e) expressly exempts Purple Heart recipients who remain on active duty or in the Selected Reserve, "regardless of whether they are on limited duty or processing through the DES." DoDI 3.3.a.(3), printed page 10, separately preserves all other applicable requirements and active-duty/Selected Reserve status at election. It exempts eligible Purple Heart recipients from the six-year and additional four-year service requirements. VA's Purple Heart note corroborates the service-requirement exception, although its compressed wording says active duty; use DoDI for the explicitly included Selected Reserve scope.

DoDI uses the date of the member's application/election for the six-year calculation (3.3.b.(3)); VA's summary says approval date. Preserve the app's DoDI-supported request-date wording rather than copying that summary discrepancy.

Current local mismatch: `index.html:3299` has an unqualified "Not currently flagged, MEB, or retention board" item, an unqualified six-year item, and a four-year ETS item. The neighboring policyUpdate mentions Purple Heart but does not resolve each contradictory prerequisite. The exception is **not** permission to bypass other service eligibility or disciplinary/retention restrictions, and eligibility is not guaranteed approval.

IMPACT: SHIP — ACT | A2/A3 | s2-intel | 2026-09-15 | revisit NONE

A1 population: SEPARATING (active component); GUARD/RESERVE while on active duty or in the Selected Reserve; SPOUSE/FAMILY as the proposed eligible recipients. Band: condition-triggered while the eligible Purple Heart recipient is still serving; no fixed transition band or month threshold is imposed by this exception. It can arise before final separation at any planning stage. This does not apply to already-separated people initiating an ordinary first transfer or to everyone undergoing limited duty/DES without the Purple Heart exception; other eligibility requirements remain. Timing: ACT AVAILABLE NOW for otherwise eligible serving recipients.

A2 act: "If you are an otherwise eligible Purple Heart recipient still on active duty or in the Selected Reserve, submit your transfer request through milConnect's Transfer of Education Benefits service even if you are on limited duty or undergoing DES, and check the service's approval letter and request status there before you leave eligible service."

A3 surface(s): Critical Windows → GI BILL TRANSFER prerequisites, policyUpdate and actionSteps, with adjacent initial-approval wording reconciled. Token: [CRITICAL WINDOWS], confirmed by the same passing token check. Sweep trigger: FIRED — limited exception versus the card's blanket MEB/retainability, six-year and four-year conditions. S3 owns execution; no general exception is approved for flagged or retention-board members.

A4 cost: A LOST OR FORECLOSED ELECTION — treating DES status as an absolute bar can prevent an otherwise eligible serving Purple Heart recipient from electing transfer before leaving eligible service.

EXPIRES: NONE for the policy; this initial-election route requires eligible service status at the time of election. No invented calendar deadline.

### V-2026-024 — BDD exam availability: CONFIRMED

VA's eligibility list says availability for VA exams within 45 days of claim submission; its exclusion list specifically concerns inability to attend during that period. VBA independently states: "Be available for 45 days from the date the claim is submitted to attend VA exams." The app's `index.html:3268` prerequisite instead says "45+ days after filing," which can imply waiting until after day 45. The correction concerns availability during the period beginning with submission, not a guaranteed exam date, a guaranteed decision date, or an instruction to delay filing.

IMPACT: SHIP — ACT | A2/A3 | s2-intel | 2026-09-15 | revisit NONE

A1 population: SEPARATING (active component); GUARD/RESERVE on qualifying full-time active duty. Band: 6 Months Out and 3 Months Out, covering the actual T−180 through T−90 BDD submission interval and the ensuing 45-day availability period. This does not apply to spouses/dependents or already-separated applicants, and does not override VA's other BDD eligibility/special-handling exclusions. Timing: ACT AVAILABLE NOW when the VA BDD eligibility checklist applies.

A2 act: "If VA's Pre-discharge Claim eligibility checklist applies to you, be available for VA exams during the 45 days beginning on the date you submit your BDD claim."

A3 surface(s): Critical Windows → BDD CLAIM prerequisites. Token: [CRITICAL WINDOWS], confirmed by the same passing token check. Sweep trigger: FIRED — misleading "45+" versus existing within-45-day wording in milestones/reminders and Lead Comms; the exam-availability period must also remain distinct from the 180–90-day submission window and SHA/separation-physical clocks. S3 owns that limited consistency sweep.

A4 cost: A CLOSED WINDOW — losing access to the BDD processing channel when required exam availability is absent. This does not mean losing the right to file a standard disability claim or a guaranteed monetary loss.

EXPIRES: NONE for the rule; member-specific availability is measured from that member's submission date.



**Boundaries:** V-2026-025 remains PROBABLE/unresolved for online BDD STR handling; no records-requirement correction is authorized by the exam-timing finding. No new dollar magnitude, unrestricted new-dependent transfer, blanket DES exemption or automatic approval is supported. Canonical registration enables PAO/S3 review preparation; it does not authorize app publication, Git staging, merge or deployment. No app, pilot state, provider call, email or schedule changed in this append.


<!-- Append-only release packet. Append the records below to the isolated release verification log; do not replace existing records. Prepared 2026-09-16 from implementation-content.md. -->

## GRC-01 - Family Assistance Center referral route

CONFIRMED | 2026-09-16 | S2 | Primary source, rung 1 direct read.
Source: https://www.militaryonesource.mil/resources/tools/national-guard-family-program-lookup/
Claim: The official locator describes referral services for geographically dispersed families and retirees from all military components. The descriptive page was read; individual state results were not audited. Referral access does not establish eligibility for every referred program.
IMPACT: SHIP - ACT | A2 | S2 | 2026-09-16 | revisit NONE
A1 population: GUARD/RESERVE; SPOUSE/FAMILY; ALREADY SEPARATED where covered as retirees/families. Band: condition-triggered, no fixed separation band or day offset. Excluded: this does not promise every downstream service to every caller. Timing: ACT AVAILABLE NOW.
A2 act: "Use the National Guard Family Program Lookup to find a Family Assistance Center for referral support."
A3 surface: Guard/Reserve Home support links. Token: NONE; no Navigator token added. Sweep trigger: NONE.
A4 cost: NOTHING established beyond the usefulness of a direct support route.
EXPIRES: NONE identified.

## GRC-02 - Wisconsin support office route

CONFIRMED | 2026-09-16 | S2 | Primary source, rung 1 direct read.
Source: https://dma.wi.gov/service-member-support-division/
Claim: Wisconsin DMA publishes its Service Member Support Division and referral services, including employment/financial, TRICARE and ID/DEERS topics. Supports a Wisconsin office route, not a universal J9 title or benefit entitlement.
IMPACT: SHIP - ACT | A2 | S2 | 2026-09-16 | revisit NONE
A1 population: GUARD/RESERVE; SPOUSE/FAMILY; ALREADY SEPARATED within the office's published service-member/veteran/family scope. Band: condition-triggered, no fixed separation band or day offset. Excluded: this does not identify Wisconsin as the national office or establish eligibility for its individual programs. Timing: ACT AVAILABLE NOW.
A2 act: "Contact Wisconsin's Service Member Support Division through its official page for a support referral."
A3 surface: Guard/Reserve Home support links, explicitly labeled Wisconsin. Token: NONE. Sweep trigger: NONE.
A4 cost: NOTHING established.
EXPIRES: NONE identified.

## GRC-03 - Army Reserve Family Programs route

CONFIRMED | 2026-09-16 | S2 | Primary source, rung 1 direct read.
Source: https://www.usar.army.mil/arfp/
Claim: Army Reserve Family Programs supports Soldiers and families assigned to the command and links coordinators. This is an Army Reserve route, not a universal federal Reserve office.
IMPACT: SHIP - ACT | A2 | S2 | 2026-09-16 | revisit NONE
A1 population: GUARD/RESERVE, specifically Army Reserve; SPOUSE/FAMILY within the program's stated scope. Band: condition-triggered, no fixed separation band. Excluded: this does not designate the Army Reserve office as the support channel for other Reserve branches. Timing: ACT AVAILABLE NOW.
A2 act: "Use Army Reserve Family Programs' official page to find its support contacts."
A3 surface: Guard/Reserve Home support links. Token: NONE. Sweep trigger: NONE.
A4 cost: NOTHING established.
EXPIRES: NONE identified.

## GRC-04 - Military OneSource serving-member route

CONFIRMED | 2026-09-16 | S2 | Primary source, rung 1 direct read.
Source: https://www.militaryonesource.mil/resources/millife-guides/eligibility-for-military-onesource-services/
Claim: Serving Guard and Reserve members are listed regardless of activation status; immediate families are also listed. Former members, extended families and specific subprograms have separate rules. No indefinite veteran access is asserted.
IMPACT: SHIP - ACT | A2 | S2 | 2026-09-16 | revisit NONE
A1 population: GUARD/RESERVE; SPOUSE/FAMILY within immediate-family eligibility. Band: condition-triggered, no fixed separation band. Excluded: this serving-member statement does not establish indefinite access for former members or full eligibility for all extended family/subprograms. Timing: ACT AVAILABLE NOW.
A2 act: "Use Military OneSource's eligibility page and contact options to confirm the support available for your situation."
A3 surface: Guard/Reserve Home support links. Token: NONE. Sweep trigger: NONE.
A4 cost: NOTHING established.
EXPIRES: NONE identified.

## GRC-05 - ESGR Statement of Support meaning

CONFIRMED | 2026-09-16 | S2 | Rung 2: root read official page in Chrome and handed text down to analyst; direct retrieval had returned 502.
Source: https://www.esgr.mil/Employers/Statement-of-Support
Claim: The pledge concerns USERRA compliance, equipping managers to support Guard/Reserve employees, valuing service skills and encouraging hiring opportunities, and continuing member/family support. Signing alone establishes neither an award nor an actual vacancy or hiring guarantee. No individual employer's compliance is verified.
IMPACT: SHIP - ACT | A2 | S2 | 2026-09-16 | revisit NONE
A1 population: GUARD/RESERVE; SPOUSE/FAMILY helping with employer research. Band: condition-triggered career exploration, no fixed separation band. Excluded: this does not certify an employer, establish an opening or guarantee hiring for any applicant. Timing: ACT AVAILABLE NOW.
A2 act: "Read ESGR's Statement of Support page to understand the pledge and use its official supportive-employer finder."
A3 surface: Guard/Reserve Home employer disclosure. Token: NONE. Sweep trigger: NONE; recognition is explicitly distinguished from jobs and awards.
A4 cost: NOTHING established; bounded explanation prevents an unsupported inference.
EXPIRES: NONE identified.

## GRC-06 - ESGR official pledge map

CONFIRMED | 2026-09-16 | S2 | Rung 2: root followed the official Statement page link and tested the map in Chrome.
Source: https://maps.esgrevents.mil/
Claim: Public SoS map exposes Company and Signed Date Range controls. One company-name query returned a matching dated signing record. This verifies that tested search path, not completeness, current hiring, company-wide support or every record. Results are signing-date filtered. No test company, result count or fixed default range is published in app copy.
IMPACT: SHIP - ACT | A2 | S2 | 2026-09-16 | revisit NONE
A1 population: GUARD/RESERVE; SPOUSE/FAMILY helping with employer research. Band: condition-triggered career exploration, no fixed separation band. Excluded: this does not establish current vacancies or employment guarantees for any applicant. Timing: ACT AVAILABLE NOW.
A2 act: "Use ESGR's official pledge map to find recorded signers, then check the employer's current careers page for openings."
A3 surface: Guard/Reserve Home employer discovery link; member manually records a chosen role/reference in existing Career Gap fields. Token: NONE. Sweep trigger: NONE; pledge discovery is distinct from a live job feed.
A4 cost: NOTHING established.
EXPIRES: NONE identified.
Access limitation: the in-app browser produced a certificate-authority error; Chrome loaded normally without override. The Statement page is the descriptive fallback. No claim that all browser surfaces were successful.

## GRC-07 - Recognize a supportive supervisor

CONFIRMED | 2026-09-16 | S2 | Rung 2: root read official nomination information in Chrome and handed text down.
Source: https://www.esgr.mil/Service-Members-Family/Nominate-your-Employer
Claim: Patriot Award recognition concerns supervisors/bosses nominated by Guard/Reserve employees for direct support; spouses may also nominate their supervisors. It is distinct from signing a Statement of Support. Official linked form: https://esgr.csd.disa.mil/fan/PatriotAwardNomination . Form not tested or submitted; route goes to the information page. No nomination dates or additional award eligibility is asserted.
IMPACT: SHIP - ACT | A2 | S2 | 2026-09-16 | revisit NONE
A1 population: GUARD/RESERVE; SPOUSE/FAMILY specifically eligible spouses. Band: condition-triggered recognition, no fixed separation band. Excluded: this does not authorize every family member or every former member to nominate under the verified employee/spouse scope. Timing: ACT AVAILABLE NOW for official information; form submission not tested.
A2 act: "Use ESGR's official nomination information page to learn how to recognize a supportive supervisor."
A3 surface: Guard/Reserve Home employer disclosure. Token: NONE. Sweep trigger: NONE; award nomination is distinguished from a signed pledge.
A4 cost: NOTHING established.
EXPIRES: NONE identified.

Implementation evidence is separate from these external-source records. These entries do not verify persistence, privacy, employer-plan usability, production availability, retention or job placement. Member-entered status is not an official submission or receipt.

## PG-DD214-20260927 - Edition-aware DD214 review fields

CONFIRMED | 2026-09-27 | S2 dd214_verify | Primary-source direct review.
Sources: https://www.dol.gov/node/178814 and https://www.archives.gov/personnel-records-center/dd-214
Claim: DD214 field numbering varies by edition; service dates/totals, specialty, awards, education, remarks, characterization and separation-code fields must be identified by their names on the member's copy. DOL's comparison distinguishes current-period net active service from prior active service. NARA lists relevant service-record categories but does not establish every skill, achievement or current credential.
App disposition: replace the fixed-number checklist with neutral field-name prompts and a linked DOL edition comparison. Remove the incorrect legacy 12d label and unsupported highest-rank/every-award/all-schools-and-certifications/Honorable-only instructions. No new eligibility, correction-process or benefits claim.
Member action: review the named fields against service records, then manually select only relevant career entries for the separate career-notes worksheet flow.
Scope: DD214 page checklist and career-record context only; neighboring BDD, executive-order and Reserve-office text was not re-verified by this entry. DoDI PDF returned 403 and was not used as evidence.
Evidence: [source review](personal-guide-20260927/dd214-source-review.md). Implementation and release gates remain separate; no production publication implied.

## V-2026-10-13-WI-WORK-COSTS - Wisconsin work-cost support referral

CONFIRMED on October 13, 2026 (America/Chicago), primary-source direct read, ladder tier 1. Bounded new resource; no new law or guaranteed individual funding. Evidence: `intel/wi-workforce-20261013/S2-verification.md`.

Sources: [DWD supportive services 8.6.2, 8.6.3, 8.6.6](https://dwd.wisconsin.gov/wioa/policy/08/08.6.htm), [eligibility 8.2](https://dwd.wisconsin.gov/wioa/policy/08/08.2.htm), [ETPL search](https://dwd.wisconsin.gov/etpl/home/programsearch), [official service directory](https://wisconsinjobcenter.org/directory/) corroborated by [DWD contacts](https://dwd.wisconsin.gov/det/contact.htm).

IMPACT: SHIP - ACT | A2/A3 | S2 Intelligence | 2026-10-13 | revisit NONE

A1 population: SEPARATING (active component), GUARD/RESERVE, ALREADY SEPARATED, SPOUSE/FAMILY; all may ask for assessment, not all qualify. Band: condition-triggered Wisconsin career/training expense; no fixed phase or day-offset. Timing: ACT AVAILABLE NOW.

A2 act: "Contact a Wisconsin Job Center through its Workforce Services Directory before paying for work tools or starting training, and ask the career planner to assess eligibility, available support and required prior approval."

A3 surfaces: Career/Resources Wisconsin guide; tokens [CAREER]/[RESOURCES] exist in app MAP and Navigator manifest. Sweep trigger: NONE.

A4 cost: MONEY. EXPIRES: NONE.

Do not publish meeting-only dollar caps, private contacts/employer details, automatic eligibility, blanket SkillBridge funding or tool ownership guarantees. This assessment authorizes only verified bounded copy; QA and publication status are separate.

## WIOA work tools resource, October 13, 2026

Added participant-facing employment resource and career timeline task. Nationwide allowable assistance, not a guaranteed award or enrollment. Local provider determines eligibility, need and funding. Prior approval before purchases; no dollar amounts or universal ownership claim. No personal data collection added.

Sources reviewed: https://www.govinfo.gov/content/pkg/CFR-2025-title20-vol4/pdf/CFR-2025-title20-vol4-sec680-900.pdf (work tools allowable); https://www.dol.gov/agencies/eta/workforce-investment/adult (national AJC network); https://dwd.wisconsin.gov/wioa/policy/08/08.6.htm (Wisconsin local policy and prior approval); https://dwd.wisconsin.gov/wioa/policy/08/08.2.htm (eligibility). Local client discussion is implementation context, not proof of universal funding.

Release reconciliation note, October 13, 2026: retain the nationwide resource and timeline task from main `2e0dfdf`; display its funding as conditional and exclude it from the FREE cost filter. The conditional policy wording, local approval and existing population tags are unchanged. This corrects the directory label, not an eligibility or funding decision.

# Wisconsin pathway verification-log append

Prepared 2026-10-16 for S3 to append to `intel/verification-log.md` before inserting the corresponding app copy. Keep IDs intact. Sources establish bounded referrals, not comprehensive coverage or individual entitlement. Full inventory and maintained gaps: `intel/wisconsin-pathway-20261016/source-coverage.md`. No amount or deadline is added.


## WI-20261016-01 — Local benefits adviser

CONFIRMED: County and tribal offices provide a route to benefits assistance.

Primary source(s): https://dva.wi.gov/resources/find-my-cvso-tvso/
Access date: 2026-10-16. Highest ladder tier used: 1 (direct primary page).

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four: SEPARATING (active component), GUARD/RESERVE, SPOUSE/FAMILY, ALREADY SEPARATED; the source names service members, veterans and families. Band: condition-triggered information/application inquiry; no separation-date band or day offset applies. Timing: ACT AVAILABLE NOW.
A2 act: "Use WDVA's Find My CVSO/TVSO directory to contact the county or tribal office for your Wisconsin benefits questions."
A3 surface(s): RESOURCES state/local-help guide; existing national/Guard routes retained. Token: NONE (direct links, not Navigator citations). Sweep trigger: NONE.
A4 cost: NOTHING.
EXPIRES: NONE. Source maintenance remains required; no permanent availability assurance.


## WI-20261016-02 — MyWisVets

CONFIRMED: WDVA's public portal describes state-benefit applications and agency review; an account is not an award.

Primary source(s): https://apps.dva.wisconsin.gov/mywisvets | https://dva.wi.gov/get-started-with-wdva/
Access date: 2026-10-16. Highest ladder tier used: 1 (direct primary page).

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four for information and appropriate referral; the portal separates veteran applications and family information. Current service or a planned move alone does not establish veteran-benefit eligibility. Band: condition-triggered information/application inquiry; no separation-date band or day offset applies. Timing: ACT AVAILABLE NOW.
A2 act: "Open MyWisVets to see the state-benefit process and WDVA review requirements, or use a county/tribal office for help."
A3 surface(s): RESOURCES state/local-help guide; existing national/Guard routes retained. Token: NONE (direct links, not Navigator citations). Sweep trigger: NONE.
A4 cost: NOTHING.
EXPIRES: NONE. Source maintenance remains required; no permanent availability assurance.


## WI-20261016-03 — Wisconsin GI Bill

CONFIRMED: State and federal GI Bills differ; WDVA certification and school determination are distinct. No award, amount or residency finding is made for a visitor.

Primary source(s): https://dva.wi.gov/benefits/education/wi-gi-bill/
Access date: 2026-10-16. Highest ladder tier used: 1 (direct primary page).

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four as prospective applicants seeking the appropriate veteran or dependent determination; no automatic eligibility from population membership. Band: condition-triggered information/application inquiry; no separation-date band or day offset applies. Timing: ACT AVAILABLE NOW.
A2 act: "Follow WDVA's Wisconsin GI Bill application guidance and contact your school's Veteran Certifying Official about the school determination and benefit use."
A3 surface(s): RESOURCES state/local-help guide; existing national/Guard routes retained. Token: NONE (direct links, not Navigator citations). Sweep trigger: FIRED: Wisconsin GI Bill / federal GI Bill / Guard tuition confusion; validation owns sweep.
A4 cost: MONEY.
EXPIRES: NONE. Source maintenance remains required; no permanent availability assurance.


## WI-20261016-04 — Wisconsin Guard tuition

CONFIRMED: DMA has a separate state tuition program for Wisconsin National Guard members at qualifying schools. Detailed caps, term windows and coordination rules are outside this record.

Primary source(s): https://dma.wi.gov/wisconsin-national-guard-tuition-grant/ | https://dma.wi.gov/wisconsin-national-guard-tuition-grant-reference-manual/
Access date: 2026-10-16. Highest ladder tier used: 1 (direct primary page); reference-manual corroboration at tier 2 (root browser), retained wing-manual-browser-20261016.txt.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: GUARD/RESERVE, specifically Wisconsin National Guard applicants. This does not establish entitlement for members solely of another Reserve component, nonmember veterans or family members. Band: condition-triggered information/application inquiry; no separation-date band or day offset applies. Timing: ACT AVAILABLE NOW.
A2 act: "Open DMA's Wisconsin National Guard Tuition Grant page and use its administrator contact to check application and school requirements."
A3 surface(s): RESOURCES state/local-help guide; existing national/Guard routes retained. Token: NONE (direct links, not Navigator citations). Sweep trigger: FIRED: Guard tuition / Wisconsin GI Bill confusion; validation owns sweep.
A4 cost: NOTHING.
EXPIRES: NONE. Source maintenance remains required; no permanent availability assurance.


## WI-20261016-05 — Work and training support

CONFIRMED: DWD provides Job Center referral and job-search routes; locally administered WIOA support is conditional. Existing work-cost guide is reused.

Primary source(s): https://dwd.wisconsin.gov/veterans/employment/ | https://wisconsinjobcenter.org/directory/ | https://dwd.wisconsin.gov/wioa/policy/08/08.6.htm
Access date: 2026-10-16. Highest ladder tier used: 1 (direct primary page).

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four can inquire about work/training services. Program-funded support and any priority rules remain separately assessed. Band: condition-triggered information/application inquiry; no separation-date band or day offset applies. Timing: ACT AVAILABLE NOW.
A2 act: "Contact a Wisconsin Job Center about job-search help and eligibility and approval for training or work-cost support before spending."
A3 surface(s): RESOURCES state/local-help guide; existing national/Guard routes retained. Token: NONE (direct links, not Navigator citations). Sweep trigger: NONE.
A4 cost: MONEY.
EXPIRES: NONE. Source maintenance remains required; no permanent availability assurance.


## WI-20261016-06 — Professional licensing

CONFIRMED: DSPS identifies military-related training equivalency, fee assistance and reciprocity pathways; profession-specific requirements still apply.

Primary source(s): https://dsps.wi.gov/credentialing/military-benefits-related-to-credentialing/
Access date: 2026-10-16. Highest ladder tier used: 1 (direct primary page).

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: SEPARATING (active component), GUARD/RESERVE, ALREADY SEPARATED, SPOUSE/FAMILY (eligible spouse pathways only). This does not establish a dependent child's credential entitlement or a blanket spouse fee waiver. Band: condition-triggered information/application inquiry; no separation-date band or day offset applies. Timing: ACT AVAILABLE NOW.
A2 act: "Open DSPS military credentialing guidance and check your profession's requirements for training credit, reciprocity and fee assistance."
A3 surface(s): RESOURCES state/local-help guide; existing national/Guard routes retained. Token: NONE (direct links, not Navigator citations). Sweep trigger: FIRED: credential fee waiver versus training equivalency/reciprocity; validation owns sweep.
A4 cost: MONEY.
EXPIRES: NONE. Source maintenance remains required; no permanent availability assurance.


## WI-20261016-07 — Housing instability

CONFIRMED: VHRP gives referral/application contacts for veterans homeless or at risk. Spouses/children cannot reside at VHRP sites; staff can help find family alternatives.

Primary source(s): https://dva.wi.gov/services/housing-and-financial-services/veterans-housing-and-recovery/
Access date: 2026-10-16. Highest ladder tier used: 1 (direct primary page).

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four may seek the appropriate referral; admission is a separate veteran assessment. This does not permit spouses or children to reside at VHRP sites. Band: condition-triggered information/application inquiry; no separation-date band or day offset applies. Timing: ACT AVAILABLE NOW.
A2 act: "If housing is unstable, contact the VHRP office on WDVA's page about referrals, applications and family housing alternatives when applicable."
A3 surface(s): RESOURCES state/local-help guide; existing national/Guard routes retained. Token: NONE (direct links, not Navigator citations). Sweep trigger: NONE.
A4 cost: NOTHING.
EXPIRES: NONE. Source maintenance remains required; no permanent availability assurance.


## WI-20261016-08 — Health-care/subsistence aid

CONFIRMED: WDVA describes limited conditional aid after other support is exhausted, with applications through a county/tribal office. No general emergency-cash promise.

Primary source(s): https://dva.wi.gov/services/mental-health-and-emergency-services/subsistence-aid-health-care-aid-grants/
Access date: 2026-10-16. Highest ladder tier used: 1 (direct primary page).

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four can ask about the relevant veteran or military-family rules; grant recipients are defined separately by WDVA. Band: condition-triggered information/application inquiry; no separation-date band or day offset applies. Timing: ACT AVAILABLE NOW.
A2 act: "Contact your county or tribal Veterans Service Office through WDVA's directory to ask whether Health Care Aid or Subsistence Aid requirements fit your situation."
A3 surface(s): RESOURCES state/local-help guide; existing national/Guard routes retained. Token: NONE (direct links, not Navigator citations). Sweep trigger: FIRED: health-care aid versus insurance coverage; validation owns sweep.
A4 cost: NOTHING.
EXPIRES: NONE. Source maintenance remains required; no permanent availability assurance.


## WI-20261016-09 — VORP recovery support

CONFIRMED: WDVA describes regional community-service connections for people who served, including current Guard/Reserve members; no emergency-response claim.

Primary source(s): https://dva.wi.gov/services/mental-health-and-emergency-services/veterans-outreach-and-recovery/
Access date: 2026-10-16. Highest ladder tier used: 1 (direct primary page).

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: SEPARATING (active component), GUARD/RESERVE, ALREADY SEPARATED who have served. This does not establish treatment eligibility for family members solely by relation to a service member. Band: condition-triggered information/application inquiry; no separation-date band or day offset applies. Timing: ACT AVAILABLE NOW.
A2 act: "Use WDVA's VORP page to contact your Wisconsin region's coordinator about support and community services."
A3 surface(s): RESOURCES state/local-help guide; existing national/Guard routes retained. Token: NONE (direct links, not Navigator citations). Sweep trigger: NONE.
A4 cost: NOTHING.
EXPIRES: NONE. Source maintenance remains required; no permanent availability assurance.


## WI-20261016-10 — Moving and taxes

CONFIRMED: DOR's military/veteran hub routes residency, income and credit questions. WDVA separately provides veteran property-tax-credit certification guidance. No individualized tax determination.

Primary source(s): https://www.revenue.wi.gov/Pages/Individuals/military.aspx | https://dva.wi.gov/services/housing-and-financial-services/property-tax-credit/
Access date: 2026-10-16. Highest ladder tier used: 1 (direct primary page).

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four can have residency, military-income or survivor-tax questions; military affiliation alone establishes no credit. Band: condition-triggered information/application inquiry; no separation-date band or day offset applies. Timing: ACT AVAILABLE NOW.
A2 act: "Open DOR's military/veteran tax hub for residency and tax questions and use WDVA's certification guidance if seeking the veteran property tax credit."
A3 surface(s): RESOURCES state/local-help guide; existing national/Guard routes retained. Token: NONE (direct links, not Navigator citations). Sweep trigger: FIRED: property tax credit versus exemption; validation owns sweep.
A4 cost: NOTHING.
EXPIRES: NONE. Source maintenance remains required; no permanent availability assurance.


## WI-20261016-11 — Service and family support

CONFIRMED: DMA describes service/member/family referral support across the deployment cycle; individual programs have separate rules.

Primary source(s): https://dma.wi.gov/service-member-support-division/
Access date: 2026-10-16. Highest ladder tier used: 1 (direct primary page).

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four: source describes service members, veterans and families; referral access is distinct from eligibility for a grant or benefit. Band: condition-triggered information/application inquiry; no separation-date band or day offset applies. Timing: ACT AVAILABLE NOW.
A2 act: "Contact Wisconsin's Service Member Support team through DMA's support page to identify the office for your current service or family question."
A3 surface(s): RESOURCES state/local-help guide; existing national/Guard routes retained. Token: NONE (direct links, not Navigator citations). Sweep trigger: NONE.
A4 cost: NOTHING.
EXPIRES: NONE. Source maintenance remains required; no permanent availability assurance.


## WI-20261016-12 — Retirement and survivors

CONFIRMED: DMA lists retiree offices for information and referral, not a pension award or an independently validated catalog of every linked legacy resource.

Primary source(s): https://dma.wi.gov/retiree-activities-office/
Access date: 2026-10-16. Highest ladder tier used: 1 (direct primary page).

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: SEPARATING (active component) approaching retirement, GUARD/RESERVE retirement inquiries, ALREADY SEPARATED retirees, SPOUSE/FAMILY survivors. This is not a retirement-pay entitlement for every separated veteran. Band: condition-triggered information/application inquiry; no separation-date band or day offset applies. Timing: ACT AVAILABLE NOW.
A2 act: "Use DMA's Retiree Activities Office page to contact an office for military-retiree or survivor information and referrals."
A3 surface(s): RESOURCES state/local-help guide; existing national/Guard routes retained. Token: NONE (direct links, not Navigator citations). Sweep trigger: NONE.
A4 cost: NOTHING.
EXPIRES: NONE. Source maintenance remains required; no permanent availability assurance.


## WI-20261016-HEALTH-DIRECTORY — Wisconsin health coverage directory

CONFIRMED: DHS provides a directory of care and coverage information, including state health-program options. No visitor-specific coverage or enrollment conclusion is made.

Primary source(s): https://www.dhs.wisconsin.gov/health-care-coverage/index.htm
Access date: 2026-10-16. Highest ladder tier used: 1 (direct primary page).

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four may need care/coverage information; individual Medicaid, BadgerCare, VA or TRICARE requirements are not determined by this directory. Band: condition-triggered information/application inquiry; no separation-date band or day offset applies. Timing: ACT AVAILABLE NOW.
A2 act: "Open Wisconsin DHS's Health Care and Coverage directory to find official information for the health program or care option you need."
A3 surface(s): RESOURCES state/local-help guide; existing national/Guard routes retained. Token: NONE (direct links, not Navigator citations). Sweep trigger: FIRED: state health programs versus VA/TRICARE and health-care aid; validation owns sweep.
A4 cost: NOTHING.
EXPIRES: NONE. Source maintenance remains required; no permanent availability assurance.


## WI-20261016-NATIONAL — Find another state's veterans office

CONFIRMED: The VA external-resource directory contains state veterans-office entries, including Wisconsin and surrounding states. Do not promise a preselected filter.

Primary source(s): https://discover.va.gov/external-resources/?_per_page=100&_resource_type=state-veterans-affairs-office
Access date: 2026-10-16. Highest ladder tier used: 2 (root browser), retained national-locator-browser-20261016.txt.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four can locate the state office for their question; each destination establishes its own program rules. Band: condition-triggered information/application inquiry; no separation-date band or day offset applies. Timing: ACT AVAILABLE NOW.
A2 act: "Open VA's external-resource directory and find the veterans office for your state."
A3 surface(s): RESOURCES state/local-help guide; existing national/Guard routes retained. Token: NONE (direct links, not Navigator citations). Sweep trigger: NONE.
A4 cost: NOTHING.
EXPIRES: NONE. Source maintenance remains required; no permanent availability assurance.


## WI-20261016-USERRA — Civilian employment after service

CONFIRMED: DOL VETS provides official USERRA information and help with service-related civilian-employment problems. No specific deadline, reinstatement result or personal legal determination.

Primary source(s): https://www.dol.gov/agencies/vets/programs/userra
Access date: 2026-10-16. Highest ladder tier used: 2 (root browser), retained dol-userra-browser-20261016.txt.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: SEPARATING (active component), GUARD/RESERVE and ALREADY SEPARATED with service-related civilian-employment questions. This does not establish a spouse's independent USERRA protection based solely on military marriage. Band: condition-triggered information/application inquiry; no separation-date band or day offset applies. Timing: ACT AVAILABLE NOW.
A2 act: "Open DOL VETS' USERRA page for official guidance and assistance with a service-related civilian-employment question."
A3 surface(s): RESOURCES state/local-help guide; existing national/Guard routes retained. Token: NONE (direct links, not Navigator citations). Sweep trigger: NONE.
A4 cost: NOTHING.
EXPIRES: NONE. Source maintenance remains required; no permanent availability assurance.


## WI-20261016-ESGR — Optional deployment resource

CONFIRMED: ESGR page and assistance links are readable, but root accessibility text did not include the checklist body. Referral existence only is confirmed.

Primary source(s): https://esgr.mil/Service-Members-Family/Deployment-Tips-and-Checklist
Access date: 2026-10-16. Highest ladder tier used: 2 (root browser), retained esgr-browser-20261016.txt.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: GUARD/RESERVE and SEPARATING (active component) with deployment/employer-support questions. This does not establish an individual reemployment entitlement or a family member's independent right. Band: condition-triggered information/application inquiry; no separation-date band or day offset applies. Timing: ACT AVAILABLE NOW.
A2 act: "Open ESGR's deployment resource page and use its official USERRA or assistance links for employer-support questions."
A3 surface(s): RESOURCES state/local-help guide; existing national/Guard routes retained. Token: NONE (direct links, not Navigator citations). Sweep trigger: NONE.
A4 cost: NOTHING.
EXPIRES: NONE. Source maintenance remains required; no permanent availability assurance.

# Iteration 2 verification append packet

Checked 2026-10-16, America/Chicago. Stage these records in intel/verification-log.md before copying member text. CONFIRMED means the narrow claim only. Employer-directory identity is first-party evidence; cohort membership is Dean-reported, not federal certification. No new rates, caps, benefit deadlines or personal eligibility decisions are added.

## WI2-20261016-SKILLBRIDGE — Before accepting SkillBridge support

Rating: **CONFIRMED**. The official SkillBridge overview confirms continued military compensation and benefits during participation. The official MOU prohibits provider compensation or gifts for services performed during SkillBridge. Its cost provisions and current FAQ distinguish conditional subsistence, lodging and travel assistance; the FAQ directs legal review before accepting an offer. Active-duty Guard/Reserve participation has service-specific rules.

Source(s):
- [SB-OVERVIEW](https://skillbridge.mil/programoverview)
- [SB-FAQ](https://skillbridge.mil/faq)
- [SB-MOU](https://www.skillbridge.mil/docs/DoD_SkillBridge_MOU_Aug_2024_Release.pdf)

Tier 1 primary direct reads on 2026-10-16. FAQ initial HTML shell resolved by root tier 2; retained skillbridge-faq-browser.txt. Overview read at root tier 2 and retained in skillbridge-overview-browser.txt. MOU read directly.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: SEPARATING (active component); GUARD/RESERVE considering authorized active-duty participation. band: Condition-triggered inquiry or planning; no fixed separation milestone or day-offset. excluded: This does not establish SkillBridge participation or these military compensation rules for already-separated veterans or spouses/family merely because a company offers a civilian training program. timing: ACT AVAILABLE NOW
A2 act: "Use the SkillBridge FAQ and ask your installation SkillBridge office and servicing legal office to review proposed pay, gifts or travel/lodging support before accepting; Guard and Reserve members should also confirm participation rules with their Education or Transition Office."
A3 surface(s): RESOURCES; existing Career income/reminder/resource surfaces only for INCOME and VA-OJT bounded correction. token: NONE; direct official links. sweep trigger: FIRED — SkillBridge vs paid civilian work; state vs federal funding; GI Bill OJT vs VR&E vs employer reimbursement; unsupported fixed income totals and active-duty payment implications. Validation-gate owns the sweep.
A4 cost: MONEY
EXPIRES: NONE; changing source status and individual arrangements require rechecking.

Runtime summary: During SkillBridge, military pay and benefits continue. Provider pay for SkillBridge work is prohibited; an offer to help with travel or lodging has separate conditions.
Runtime boundary: Do not assume an offer is permitted. Your service rules, approved program and legal review matter; ordinary paid employment is a separate arrangement.

## WI2-20261016-WIOA — Ask about work and training costs

Rating: **CONFIRMED**. DWD allows locally assessed support for participation in career/training services, including tools and transport. VA education/training benefits need not be exhausted before WIOA consideration. Funding coordination and eligibility remain separate decisions; duplicate payments are improper.

Source(s):
- [WIOA-TRAIN](https://dwd.wisconsin.gov/wioa/policy/08/08.5.htm)
- [WIOA-SUPPORT](https://dwd.wisconsin.gov/wioa/policy/08/08.6.htm)
- [WIOA-PAYMENT](https://dwd.wisconsin.gov/wioa/policy/04/04.11.htm)
- [JOB-CENTER](https://wisconsinjobcenter.org/directory/)

Tier 1 primary direct reads on 2026-10-16.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four may seek an assessment: SEPARATING (active component), GUARD/RESERVE, SPOUSE/FAMILY and ALREADY SEPARATED; payment depends on the applicable program rather than military affiliation. band: Condition-triggered inquiry or planning; no fixed separation milestone or day-offset. excluded: No categorical award follows from military service, Wisconsin interest, employer participation or referral. timing: ACT AVAILABLE NOW
A2 act: "Contact a Wisconsin Job Center to review eligibility, proposed work or training costs, other funding and approval before spending, identifying whether you are in SkillBridge, starting paid work or already employed."
A3 surface(s): RESOURCES; existing Career income/reminder/resource surfaces only for INCOME and VA-OJT bounded correction. token: NONE; direct official links. sweep trigger: FIRED — SkillBridge vs paid civilian work; state vs federal funding; GI Bill OJT vs VR&E vs employer reimbursement; unsupported fixed income totals and active-duty payment implications. Validation-gate owns the sweep.
A4 cost: MONEY
EXPIRES: NONE; changing source status and individual arrangements require rechecking.

Runtime summary: A Wisconsin Job Center can review help with training, tools, transportation or other work costs. Veterans and eligible spouses do not have to use up VA training benefits first.
Runtime boundary: A SkillBridge placement does not itself establish WIOA eligibility or payment for an expense. Ask which program will pay each cost before spending.

## WI2-20261016-OJT — Paid training after hiring

Rating: **CONFIRMED**. WIOA OJT is occupational training for a paid participant under a local WDB/provider contract with the employer or apprenticeship sponsor. The wage-based training reimbursement goes to the employer, not an automatic member bonus.

Source(s):
- [WIOA-TRAIN](https://dwd.wisconsin.gov/wioa/policy/08/08.5.htm)
- [JOB-CENTER](https://wisconsinjobcenter.org/directory/)

Tier 1 primary direct reads on 2026-10-16.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: ALREADY SEPARATED; GUARD/RESERVE in eligible civilian paid work; SPOUSE/FAMILY as independently eligible workers; SEPARATING (active component) for planning a later civilian hire only. band: Condition-triggered inquiry or planning; no fixed separation milestone or day-offset. excluded: This does not authorize employer wages for work performed during SkillBridge or make every new hire eligible. timing: ACT AVAILABLE NOW
A2 act: "Ask a Wisconsin Job Center and the employer whether a WIOA on-the-job training agreement fits the paid job and which training costs it would cover."
A3 surface(s): RESOURCES; existing Career income/reminder/resource surfaces only for INCOME and VA-OJT bounded correction. token: NONE; direct official links. sweep trigger: FIRED — SkillBridge vs paid civilian work; state vs federal funding; GI Bill OJT vs VR&E vs employer reimbursement; unsupported fixed income totals and active-duty payment implications. Validation-gate owns the sweep.
A4 cost: MONEY
EXPIRES: NONE; changing source status and individual arrangements require rechecking.

Runtime summary: An approved on-the-job training agreement may help an employer train an eligible paid employee.
Runtime boundary: This is employer training support, not extra SkillBridge pay. The Job Center and employer must check the worker, job and agreement.

## WI2-20261016-IWT — Training for people already employed

Rating: **CONFIRMED**. DWD incumbent worker training is coordinated with employers for established employees and requires employer/worker review. It is distinct from OJT for a new hire and from an unpaid SkillBridge placement.

Source(s):
- [WIOA-TRAIN](https://dwd.wisconsin.gov/wioa/policy/08/08.5.htm)
- [JOB-CENTER](https://wisconsinjobcenter.org/directory/)

Tier 1 primary direct reads on 2026-10-16.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four only in the capacity of an independently qualifying existing civilian employee or as planning information; no military-status eligibility inferred. band: Condition-triggered inquiry or planning; no fixed separation milestone or day-offset. excluded: A SkillBridge placement alone does not establish the required employer-employee relationship or work history. timing: ACT AVAILABLE NOW
A2 act: "Ask a Wisconsin Job Center and your employer whether incumbent worker training fits your established employment and skill needs."
A3 surface(s): RESOURCES; existing Career income/reminder/resource surfaces only for INCOME and VA-OJT bounded correction. token: NONE; direct official links. sweep trigger: FIRED — SkillBridge vs paid civilian work; state vs federal funding; GI Bill OJT vs VR&E vs employer reimbursement; unsupported fixed income totals and active-duty payment implications. Validation-gate owns the sweep.
A4 cost: MONEY
EXPIRES: NONE; changing source status and individual arrangements require rechecking.

Runtime summary: Incumbent worker training may help an employer build the skills of established employees.
Runtime boundary: Prior employment, the training purpose and local rules matter. This is not a benefit promised to every new hire or SkillBridge participant.

## WI2-20261016-APPRENTICESHIP-WIOA — Coordinate apprenticeship costs

Rating: **CONFIRMED**. DWD permits WIOA OJT agreements for the job-training portion of registered apprenticeship and individual training accounts for related instruction. Combined payment methods must cover separate training components and depend on individual need/local policy.

Source(s):
- [WIOA-TRAIN](https://dwd.wisconsin.gov/wioa/policy/08/08.5.htm)
- [JOB-CENTER](https://wisconsinjobcenter.org/directory/)

Tier 1 primary direct reads on 2026-10-16.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four can explore an independently eligible civilian apprenticeship; separating members plan for the appropriate duty-status and employment stage. band: Condition-triggered inquiry or planning; no fixed separation milestone or day-offset. excluded: No specific employer, apprenticeship, worker or same-time combination is approved by this referral. timing: ACT AVAILABLE NOW
A2 act: "Ask a Wisconsin Job Center and the apprenticeship sponsor to identify approved job-training and classroom costs and which program would pay each component."
A3 surface(s): RESOURCES; existing Career income/reminder/resource surfaces only for INCOME and VA-OJT bounded correction. token: NONE; direct official links. sweep trigger: FIRED — SkillBridge vs paid civilian work; state vs federal funding; GI Bill OJT vs VR&E vs employer reimbursement; unsupported fixed income totals and active-duty payment implications. Validation-gate owns the sweep.
A4 cost: MONEY
EXPIRES: NONE; changing source status and individual arrangements require rechecking.

Runtime summary: A registered apprenticeship can combine paid work and related instruction. A Job Center can review which parts may qualify for workforce funding.
Runtime boundary: Registered apprenticeship, VA approval and SkillBridge approval are separate checks. One does not establish the others.

## WI2-20261016-VA-OJT — Check GI Bill support for paid training

Rating: **CONFIRMED**. Eligible people in a VA-approved OJT/apprenticeship program may receive VA support while earning employer wages. VA expressly excludes active-duty members and active-duty spouses using transferred benefits from its OJT benefit. Program and individual eligibility must both be checked.

Source(s):
- [VA-OJT](https://www.va.gov/education/about-gi-bill-benefits/how-to-use-benefits/on-the-job-training-apprenticeships/)
- [VA-RATES](https://www.va.gov/education/benefit-rates/post-9-11-gi-bill-rates/)

Tier 1 primary direct reads on 2026-10-16.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: ALREADY SEPARATED; eligible GUARD/RESERVE not excluded by active-duty status; eligible SPOUSE/FAMILY under the specified education programs; SEPARATING (active component) only for future planning. band: Condition-triggered inquiry or planning; no fixed separation milestone or day-offset. excluded: This does not apply as a current OJT payment to active-duty members or spouses using transferred benefits while the member is active duty. timing: ACT AVAILABLE NOW
A2 act: "Use VA's on-the-job training guidance and linked GI Bill Comparison Tool to check the employer's program, then confirm your benefit eligibility and application with VA before counting on payments."
A3 surface(s): RESOURCES; existing Career income/reminder/resource surfaces only for INCOME and VA-OJT bounded correction. token: NONE; direct official links. sweep trigger: FIRED — SkillBridge vs paid civilian work; state vs federal funding; GI Bill OJT vs VR&E vs employer reimbursement; unsupported fixed income totals and active-duty payment implications. Validation-gate owns the sweep.
A4 cost: MONEY
EXPIRES: NONE; changing source status and individual arrangements require rechecking.

Runtime summary: Eligible trainees who are not on active duty may receive GI Bill support while earning wages in a VA-approved apprenticeship or on-the-job training program.
Runtime boundary: VA must approve the training program and your benefit eligibility. Active-duty members cannot receive this GI Bill OJT benefit; spouses using transferred benefits while the member is active duty are also excluded.

## WI2-20261016-VRE — Ask about support for a service-connected condition

Rating: **CONFIRMED**. VR&E is an employment program with counselor-determined entitlement, including some eligible active-duty members. It differs from the GI Bill. VA tells people eligible for both to choose the benefit; an optional GI Bill-based subsistence rate is an election within VR&E, not two concurrent allowances. Employer incentives require separate VA review.

Source(s):
- [VA-VRE](https://www.va.gov/careers-employment/vocational-rehabilitation/eligibility/)
- [VA-VRE-LONG](https://www.va.gov/careers-employment/vocational-rehabilitation/programs/long-term-services/)
- [VA-VRE-EMPLOYER](https://www.benefits.va.gov/vocrehab/employers.asp)

Tier 1 primary direct reads on 2026-10-16.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: SEPARATING (active component), GUARD/RESERVE and ALREADY SEPARATED who meet the relevant service-connected disability and entitlement rules. band: Condition-triggered inquiry or planning; no fixed separation milestone or day-offset. excluded: This does not establish Chapter 31 entitlement for spouses/family through relationship alone, or automatic approval for everyone with a VA rating. timing: ACT AVAILABLE NOW
A2 act: "Open VA's VR&E eligibility and application guidance and ask a Vocational Rehabilitation Counselor which employment plan and benefit election fit your needs before committing training benefits."
A3 surface(s): RESOURCES; existing Career income/reminder/resource surfaces only for INCOME and VA-OJT bounded correction. token: NONE; direct official links. sweep trigger: FIRED — SkillBridge vs paid civilian work; state vs federal funding; GI Bill OJT vs VR&E vs employer reimbursement; unsupported fixed income totals and active-duty payment implications. Validation-gate owns the sweep.
A4 cost: MONEY
EXPIRES: NONE; changing source status and individual arrangements require rechecking.

Runtime summary: If a service-connected condition affects work, VR&E may help you prepare for or keep suitable employment.
Runtime boundary: A VA Vocational Rehabilitation Counselor decides entitlement and the plan. VR&E is separate from the GI Bill; a GI Bill-based VR&E allowance is not a second payment.

## WI2-20261016-INCOME — Plan around confirmed income

Rating: **CONFIRMED**. Current VA housing and training payments depend on personal eligibility, duty status, training/enrollment and payment rules. Work Study needs a separate application and approved work. The app's fixed combined totals do not establish a member's expected income.

Source(s):
- [VA-RATES](https://www.va.gov/education/benefit-rates/post-9-11-gi-bill-rates/)
- [VA-WORKSTUDY](https://www.va.gov/education/about-gi-bill-benefits/how-to-use-benefits/work-study/)

Tier 1 primary direct reads on 2026-10-16.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four may plan household income; each actual payment has distinct member, dependent, enrollment and duty-status rules. band: Condition-triggered inquiry or planning; no fixed separation milestone or day-offset. excluded: The planning action creates no entitlement or combined monthly amount. timing: ACT AVAILABLE NOW
A2 act: "Use VA's current education payment guidance and Work Study application guidance to confirm eligibility and payment timing with VA, and ask your school's financial aid office about your approved costs before adding those amounts to a budget."
A3 surface(s): RESOURCES; existing Career income/reminder/resource surfaces only for INCOME and VA-OJT bounded correction. token: NONE; direct official links. sweep trigger: FIRED — SkillBridge vs paid civilian work; state vs federal funding; GI Bill OJT vs VR&E vs employer reimbursement; unsupported fixed income totals and active-duty payment implications. Validation-gate owns the sweep.
A4 cost: MONEY
EXPIRES: NONE; changing source status and individual arrangements require rechecking.

Runtime summary: Build your budget from confirmed pay and benefit decisions. Training payments and Work Study depend on your eligibility, approval and schedule.
Runtime boundary: Do not count employer reimbursement as personal income or assume every payment begins together. Confirm VA payments with VA and school costs with your school.

## WI2-20261016-PARKS — Find a place to explore

Rating: **CONFIRMED**. Wisconsin DNR provides a Find a Park directory with activity and accessible-feature filters. Its visitor guide supplies property information, admission/trail-pass requirements and conditions to check.

Source(s):
- [DNR-FIND](https://dnr.wisconsin.gov/topic/parks/findapark)
- [DNR-NEW](https://dnr.wisconsin.gov/topic/parks/newtoparks)

Tier 1 primary direct reads on 2026-10-16.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four, as visitors or residents seeking ordinary public recreation information; no military or residency eligibility inferred. band: Condition-triggered inquiry or planning; no fixed separation milestone or day-offset. excluded: A directory listing does not guarantee current access, free admission or a military discount. timing: ACT AVAILABLE NOW
A2 act: "Use Wisconsin DNR's Find a Park directory to choose a place and open its property information for access, conditions and pass requirements before visiting."
A3 surface(s): RESOURCES; existing Career income/reminder/resource surfaces only for INCOME and VA-OJT bounded correction. token: NONE; direct official links. sweep trigger: FIRED — SkillBridge vs paid civilian work; state vs federal funding; GI Bill OJT vs VR&E vs employer reimbursement; unsupported fixed income totals and active-duty payment implications. Validation-gate owns the sweep.
A4 cost: NOTHING
EXPIRES: NONE; changing source status and individual arrangements require rechecking.

Runtime summary: Find a Wisconsin park, trail or recreation area that fits the activities and accessible features you want.
Runtime boundary: Check the property's conditions and admission or trail-pass requirements before visiting. No military discount is promised here.

## WI2-20261016-AIRTECH — Air Tech Heating, Inc.

Rating: **CONFIRMED**. The company's own website confirms its identity, career page and the bounded field description. Dean reports the company as part of his Wisconsin employer cohort; this is relationship provenance, not government approval.

Source(s):
- [AIRTECH](https://airtechhtg.com/careers/)

Tier 1 primary direct reads on 2026-10-16. Root first-party reads and Dean's cohort statement supplied to S2; Air Tech also independently read by S2. Only identity and career subject verified.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four may explore civilian career information; eligibility for employment, training or SkillBridge is separately determined. band: Condition-triggered inquiry or planning; no fixed separation milestone or day-offset. excluded: Cohort membership does not establish a current opening, VA training approval, SkillBridge authorization, preferred access or an endorsement. timing: ACT AVAILABLE NOW
A2 act: "Open Air Tech Heating, Inc.'s official careers page to review its role information and application instructions."
A3 surface(s): RESOURCES; existing Career income/reminder/resource surfaces only for INCOME and VA-OJT bounded correction. token: NONE; direct official links. sweep trigger: FIRED — SkillBridge vs paid civilian work; state vs federal funding; GI Bill OJT vs VR&E vs employer reimbursement; unsupported fixed income totals and active-duty payment implications. Validation-gate owns the sweep.
A4 cost: NOTHING
EXPIRES: NONE; changing source status and individual arrangements require rechecking.

Runtime summary: HVAC installation and service in the Fond du Lac and Ripon area.
Runtime boundary: Employer career information. Confirm openings, location, requirements and any SkillBridge arrangement directly; no job, benefit or approved placement is promised.

## WI2-20261016-WMC — Wisconsin Management Company

Rating: **CONFIRMED**. The company's own website confirms its identity, career page and the bounded field description. Dean reports the company as part of his Wisconsin employer cohort; this is relationship provenance, not government approval.

Source(s):
- [WMC](https://www.wisconsinmanagement.com/careers)

Tier 1 primary direct reads on 2026-10-16. Root first-party reads and Dean's cohort statement supplied to S2; Air Tech also independently read by S2. Only identity and career subject verified.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four may explore civilian career information; eligibility for employment, training or SkillBridge is separately determined. band: Condition-triggered inquiry or planning; no fixed separation milestone or day-offset. excluded: Cohort membership does not establish a current opening, VA training approval, SkillBridge authorization, preferred access or an endorsement. timing: ACT AVAILABLE NOW
A2 act: "Open Wisconsin Management Company's official careers page to review its role information and application instructions."
A3 surface(s): RESOURCES; existing Career income/reminder/resource surfaces only for INCOME and VA-OJT bounded correction. token: NONE; direct official links. sweep trigger: FIRED — SkillBridge vs paid civilian work; state vs federal funding; GI Bill OJT vs VR&E vs employer reimbursement; unsupported fixed income totals and active-duty payment implications. Validation-gate owns the sweep.
A4 cost: NOTHING
EXPIRES: NONE; changing source status and individual arrangements require rechecking.

Runtime summary: Property management and maintenance.
Runtime boundary: Employer career information. Confirm openings, location, requirements and any SkillBridge arrangement directly; no job, benefit or approved placement is promised.

## WI2-20261016-KRIETE — Kriete Truck Centers

Rating: **CONFIRMED**. The company's own website confirms its identity, career page and the bounded field description. Dean reports the company as part of his Wisconsin employer cohort; this is relationship provenance, not government approval.

Source(s):
- [KRIETE](https://krietetrucks.com/careers/)
- [KRIETE-TECH](https://krietetrucks.com/careers/service-technicians/)

Tier 1 primary direct reads on 2026-10-16. Root first-party reads and Dean's cohort statement supplied to S2; Air Tech also independently read by S2. Only identity and career subject verified.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four may explore civilian career information; eligibility for employment, training or SkillBridge is separately determined. band: Condition-triggered inquiry or planning; no fixed separation milestone or day-offset. excluded: Cohort membership does not establish a current opening, VA training approval, SkillBridge authorization, preferred access or an endorsement. timing: ACT AVAILABLE NOW
A2 act: "Open Kriete Truck Centers's official careers page to review its role information and application instructions."
A3 surface(s): RESOURCES; existing Career income/reminder/resource surfaces only for INCOME and VA-OJT bounded correction. token: NONE; direct official links. sweep trigger: FIRED — SkillBridge vs paid civilian work; state vs federal funding; GI Bill OJT vs VR&E vs employer reimbursement; unsupported fixed income totals and active-duty payment implications. Validation-gate owns the sweep.
A4 cost: NOTHING
EXPIRES: NONE; changing source status and individual arrangements require rechecking.

Runtime summary: Truck service, technician and body-shop careers.
Runtime boundary: Employer career information. Confirm openings, location, requirements and any SkillBridge arrangement directly; no job, benefit or approved placement is promised.

## Declined or unresolved material

- DECLINE / LOG ONLY: No new employer reimbursement percentage, allowance amount, tax-free income total or grant deadline is needed to route the member. Numeric details were intentionally not drafted or cross-checked for publication.
- UNVERIFIED combination: WIOA paying a particular SkillBridge participant's expense, WIOA and VA paying the same employer wage/training cost, a named company's program approval, or a specific person's entitlement. Do not run A1–A4 for these assumed combinations. The separately confirmed referral records provide the useful act.
- WI education stacking is deferred: the first-iteration state GI Bill and Guard tuition referrals remain valid within their original narrow scope. No new simultaneous-use instruction is established here.

## WI2-20261016-SKILLBRIDGE-FINDER — Find an official SkillBridge opportunity

Rating: **CONFIRMED**, referral only. The official finder provides keyword, state/ZIP and service filters. Its notice identifies the approval records underlying listed opportunities. No named company, vacancy, or member approval was checked.

Source: [SB-FINDER](https://skillbridge.mil/locations). Checked 2026-10-16 via root tier 2, following the visible official FAQ footer link. Full visible record retained as `skillbridge-finder-browser.txt`. This verifies a usable directory destination, not results for Wisconsin or any cohort company.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: SEPARATING (active component); GUARD/RESERVE considering authorized participation. band: Condition-triggered program exploration, no fixed separation offset. excluded: No SkillBridge participation for already-separated veterans or spouses/family is established by this referral. No named company or member approval established. timing: ACT AVAILABLE NOW
A2 act: "Use the official SkillBridge opportunity finder to check a specific program and position, then confirm participation with your service Education or Transition Office and the provider."
A3 surface(s): RESOURCES, immediately before local company referrals. token: NONE; direct official link. sweep trigger: FIRED — local company/cohort identity must remain separate from official program and position approval.
A4 cost: NOTHING
EXPIRES: NONE; individual listings and service rules require checking when acting.

Runtime summary: Search official SkillBridge opportunities by career, state or ZIP code.
Runtime boundary: Check the exact program and position with your service and the provider. A company in this local directory is not automatically an approved SkillBridge opportunity.

# Iteration 3 verification append packet

Checked October 16, 2026, America/Chicago. Government referral records only; no copied employer roster, new numeric benefit amount, deadline, personalized eligibility decision, nonprofit endorsement or current-vacancy claim. Existing routes are reused when noted. Import into the verification log before runtime copy.

## WI3-20261016-LOCAL-HELP — Start with local benefits help

Rating: **CONFIRMED**. WDVA directs veterans, service members and families to county/tribal officers for federal, state and local benefit assistance. Its official page links the office locator.

Sources read directly on 2026-10-16 (tier 1):
- https://dva.wi.gov/resources/find-my-cvso-tvso/
- https://dva.wi.gov/community-legacy/tribal-veterans/tribal-veterans-service-offices/

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four: SEPARATING (active component), GUARD/RESERVE, SPOUSE/FAMILY and ALREADY SEPARATED may seek the described public referral; each underlying service or benefit has separate eligibility. band: Condition-triggered need or inquiry; no fixed separation band or day-offset. excluded: No specific officer accreditation, service capacity or individual benefit award is certified here. timing: ACT AVAILABLE NOW
A2 act: "Use WDVA's Find My CVSO/TVSO page to contact the appropriate county or tribal veterans office about your benefits questions."
A3 surface(s): RESOURCES / State benefits and local help; existing claims-help locator for CLAIMS-HELP. Placement: reuse existing WI-20261016-01 route; do not duplicate card. token: NONE; direct links. sweep trigger: FIRED — awards vs ownership certification vs current jobs/SkillBridge; claims accreditation vs organization membership; member vs employer grants. Validation-gate owns execution.
A4 cost: NOTHING
EXPIRES: NONE

Runtime summary: A county or tribal veterans office can help you work through benefits questions and find the right local support.
Runtime boundary: Ask the office which services and benefits fit your service history, family situation and Wisconsin connection. A referral does not establish eligibility.

## WI3-20261016-CLAIMS-HELP — Find accredited VA claims help

Rating: **CONFIRMED**. VA provides representative guidance and an accreditation search. Accredited VSO claims representation is free; accredited attorneys and claims agents may charge permitted fees. Availability and appointment are separate.

Sources read on 2026-10-16 (guidance and OGC tier 1; finder tier 2):
- https://www.va.gov/get-help-from-accredited-representative/
- https://www.va.gov/ogc/apps/accreditation/index.asp
- https://www.benefits.va.gov/vso/

Root tier 2 resolved the finder HTML shell: public search form without login, no individual search or appointment. Receipt: `va-representative-browser.txt`. Primary destination: https://www.va.gov/get-help-from-accredited-representative/find-rep/ . Guidance and OGC remain the sources for fee/accreditation distinctions.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four: SEPARATING (active component), GUARD/RESERVE, SPOUSE/FAMILY and ALREADY SEPARATED may seek the described public referral; each underlying service or benefit has separate eligibility. band: Condition-triggered need or inquiry; no fixed separation band or day-offset. excluded: This does not approve an individual claim, guarantee a representative is available, or make every service from a listed organization free. timing: ACT AVAILABLE NOW
A2 act: "Use VA's accredited-representative guidance and OGC Accreditation Search to check the representative, then contact them about availability and fees before appointing them."
A3 surface(s): RESOURCES / State benefits and local help; existing claims-help locator for CLAIMS-HELP. Placement: claims/help destination plus bounded existing locator copy correction. token: NONE; direct links. sweep trigger: FIRED — awards vs ownership certification vs current jobs/SkillBridge; claims accreditation vs organization membership; member vs employer grants. Validation-gate owns execution.
A4 cost: MONEY
EXPIRES: NONE

Runtime summary: Find a VA-accredited representative for help with a claim or decision review. Accredited VSO representatives provide claims help free of charge; attorneys and claims agents may charge fees.
Runtime boundary: Check accreditation and availability before appointing someone. Membership in an organization does not by itself establish that a particular person is accredited.

## WI3-20261016-JOB-HELP — Get help finding your next job

Rating: **CONFIRMED**. DWD directs job seekers to local Job Centers for one-on-one support. DVOP individualized services target eligible people with specified employment barriers; LVER contacts serve employer outreach.

Sources read directly on 2026-10-16 (tier 1):
- https://dwd.wisconsin.gov/veterans/
- https://dwd.wisconsin.gov/veterans/employment/
- https://dwd.wisconsin.gov/veterans/vetreps.htm
- https://wisconsinjobcenter.org/directory/

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four: SEPARATING (active component), GUARD/RESERVE, SPOUSE/FAMILY and ALREADY SEPARATED may seek the described public referral; each underlying service or benefit has separate eligibility. band: Condition-triggered need or inquiry; no fixed separation band or day-offset. excluded: Do not promise DVOP eligibility to every veteran or send job seekers to the employer-only LVER route. timing: ACT AVAILABLE NOW
A2 act: "Use the Wisconsin Job Center directory to contact a nearby center and ask for one-on-one employment support and any veteran services that fit your situation."
A3 surface(s): RESOURCES / State benefits and local help; existing claims-help locator for CLAIMS-HELP. Placement: reuse existing WI work guide; optional local help choice. token: NONE; direct links. sweep trigger: FIRED — awards vs ownership certification vs current jobs/SkillBridge; claims accreditation vs organization membership; member vs employer grants. Validation-gate owns execution.
A4 cost: NOTHING
EXPIRES: NONE

Runtime summary: A Wisconsin Job Center can help you plan a job search and connect with employment or training services.
Runtime boundary: Ask which services fit your situation. Specialized veteran services have eligibility rules; an appointment or referral does not guarantee a job or funding.

## WI3-20261016-VETS-READY — Find employers recognized for veteran support

Rating: **CONFIRMED**. DWD operates Vets Ready, an employer-recognition initiative. The official page read today lists 2025 winners, corroborated by DWD's 2025 recipient announcement. DWD says JCW lets job seekers search jobs posted by Vets Ready employers. Root tier 2 verified the public Advanced Search filter and tagged job results without signing in. The base link does not select the filter automatically; result counts and availability are transient.

Sources read 2026-10-16:
- https://dwd.wisconsin.gov/veterans/hirevets/vetsready.htm
- https://www.dwd.wisconsin.gov/press/2025/251111-vets-ready-employers.htm
- https://jobcenterofwisconsin.com/Presentation/JobSeekers/JobSearch.aspx

DWD program/list and dated release: tier 1 direct. JCW: tier 1 403, resolved root tier 2; `jcw-vets-ready-browser.txt` contains public search/results. No account or personal data used. No live-result counts or vacancy guarantees copied.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four: SEPARATING (active component), GUARD/RESERVE, SPOUSE/FAMILY and ALREADY SEPARATED may seek the described public referral; each underlying service or benefit has separate eligibility. band: Condition-triggered need or inquiry; no fixed separation band or day-offset. excluded: No employment benefit or program eligibility follows from browsing the list. No 2026 recipient list or named-company current vacancy is claimed. timing: ACT AVAILABLE NOW
A2 act: "Open Job Center of Wisconsin Job Search, choose Advanced Search, then set Vets Ready Employers to All Vets Ready Employers and search; check each posting before applying."
A3 surface(s): RESOURCES / existing Wisconsin employer section. token: NONE; direct public search link plus optional DWD award-list link. sweep trigger: FIRED — recognition vs ownership vs live jobs vs SkillBridge approval.
A4 cost: NOTHING
EXPIRES: NONE for directory referral; individual postings expire and must be checked. The award list remains explicitly 2025 history.

Runtime summary: Find current job listings from employers recognized by Wisconsin's Vets Ready initiative.
Runtime instructions: Advanced Search → Vets Ready Employers → All Vets Ready Employers
Runtime boundary: An award recognizes veteran support; it does not establish a current opening, job quality for every worker, hiring preference, or SkillBridge approval. Check current postings and the support that matters to you.
Award-list caption if included: Published recognition list reviewed October 16, 2026: 2025 recipients.

## WI3-20261016-RETRAINING — Ask about help paying for retraining

Rating: **CONFIRMED**. WDVA offers a needs-based Retraining Grant route for qualifying veterans facing unemployment/underemployment. Other funding is considered; OJT support is paid to the employer. The current fact sheet names WDVA 2019 and 2039 and WDVA review.

Sources read directly on 2026-10-16 (tier 1):
- https://dva.wi.gov/benefits/grants/employment-grants/
- https://dva.wi.gov/wp-content/uploads/2025/06/WDVA_2469-Retraining-Grant-Fact-Sheet.pdf

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: ALREADY SEPARATED and GUARD/RESERVE only where independently qualified under WDVA veteran and program criteria; SEPARATING (active component) may plan for a later qualifying circumstance. band: Condition-triggered need or inquiry; no fixed separation band or day-offset. excluded: This does not apply to spouses/family by relationship alone or establish a grant for a current SkillBridge placement. timing: ACT AVAILABLE NOW
A2 act: "Ask the WDVA Grants Unit through its Employment Grants page to review your retraining situation and the appropriate WDVA 2019 and, for OJT, WDVA 2039 forms before counting on grant support."
A3 surface(s): RESOURCES / State benefits and local help; existing claims-help locator for CLAIMS-HELP. Placement: conditional training/work-cost detail; avoid another first-screen card. token: NONE; direct links. sweep trigger: FIRED — awards vs ownership certification vs current jobs/SkillBridge; claims accreditation vs organization membership; member vs employer grants. Validation-gate owns execution.
A4 cost: MONEY
EXPIRES: NONE

Runtime summary: If a job loss or reduced work means you need retraining, ask WDVA whether its Retraining Grant fits your situation.
Runtime boundary: Veteran status, work history, financial need and training approval matter. Other funding is reviewed; this is not automatic extra income. OJT payments go to the employer.

## WI3-20261016-EMPLOYMENT-GRANT — Employer support for qualifying veteran hires

Rating: **CONFIRMED**. WDVA currently lists an ongoing Veterans Employment Grant for qualifying employers hiring qualifying veterans with a specified service-connected disability. Employer application and WDVA employee certification are separate forms.

Sources read directly on 2026-10-16 (tier 1):
- https://dva.wi.gov/benefits/grants/employment-grants/
- https://dva.wi.gov/wp-content/uploads/2024/05/WDVA_2643-Application-for-Veterans-Employment-Grant-Program.pdf
- https://dva.wi.gov/wp-content/uploads/2024/05/WDVA_2642-Certification-Request-For-Veterans-Employment-Grant.pdf

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: ALREADY SEPARATED; GUARD/RESERVE only if independently qualifying as the covered veteran; SEPARATING (active component) for future-hire planning only. band: Condition-triggered need or inquiry; no fixed separation band or day-offset. excluded: This does not apply to spouses/family by relationship alone or to every veteran hire; government-agency employers are excluded by the current application. timing: ACT AVAILABLE NOW
A2 act: "Use WDVA Employment Grants to ask the WDVA Grants Unit about the employer application WDVA 2643 and employee certification WDVA 2642 for the proposed hire."
A3 surface(s): RESOURCES / State benefits and local help; existing claims-help locator for CLAIMS-HELP. Placement: collapsed employer detail only. token: NONE; direct links. sweep trigger: FIRED — awards vs ownership certification vs current jobs/SkillBridge; claims accreditation vs organization membership; member vs employer grants. Validation-gate owns execution.
A4 cost: MONEY
EXPIRES: NONE

Runtime summary: WDVA has an employer grant for qualifying veteran hires with a service-connected disability. The employer receives the grant.
Runtime boundary: The worker, employer and employment conditions must be reviewed by WDVA. This is not member cash, SkillBridge wages, or approval to combine reimbursements for the same cost.

## WI3-20261016-VETERAN-OWNED — Find Wisconsin veteran-owned businesses

Rating: **CONFIRMED**. WDVA provides a certified veteran-owned-business directory with county and business-type filters. This is ownership certification, separate from DWD veteran-support recognition or current hiring.

Sources read directly on 2026-10-16 (tier 1):
- https://dva.wi.gov/benefits/employment/veteran-owned-business/
- https://apps.dva.wisconsin.gov/veteranownedbusiness

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four: SEPARATING (active component), GUARD/RESERVE, SPOUSE/FAMILY and ALREADY SEPARATED may seek the described public referral; each underlying service or benefit has separate eligibility. band: Condition-triggered need or inquiry; no fixed separation band or day-offset. excluded: The directory does not certify a job vacancy or determine eligibility for a contracting preference. timing: ACT AVAILABLE NOW
A2 act: "Use WDVA's certified veteran-owned-business directory to find a business by county or category and review its own website for the service or opportunity you need."
A3 surface(s): RESOURCES / State benefits and local help; existing claims-help locator for CLAIMS-HELP. Placement: optional business ownership/networking detail; not primary job results. token: NONE; direct links. sweep trigger: FIRED — awards vs ownership certification vs current jobs/SkillBridge; claims accreditation vs organization membership; member vs employer grants. Validation-gate owns execution.
A4 cost: NOTHING
EXPIRES: NONE

Runtime summary: Explore WDVA's directory of certified veteran-owned businesses by county or type of business.
Runtime boundary: Veteran ownership does not establish a job opening, Vets Ready recognition, nonprofit status, or SkillBridge approval.

## WI3-20261016-STATE-JOBS — Explore Wisconsin state careers

Rating: **CONFIRMED**. DWD and WDVA identify Wisc.Jobs as the state-government job portal. DPM separately describes a non-competitive appointment route for qualifying disabled veterans, subject to conditions and vacancies.

Sources read directly on 2026-10-16 (tier 1):
- https://dva.wi.gov/benefits/employment/state-of-wisconsin-employment/
- https://dpm.wi.gov/Pages/Job_Seekers/VeteranHiring.aspx

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four: SEPARATING (active component), GUARD/RESERVE, SPOUSE/FAMILY and ALREADY SEPARATED may seek the described public referral; each underlying service or benefit has separate eligibility. band: Condition-triggered need or inquiry; no fixed separation band or day-offset. excluded: The ordinary careers portal is open to job seekers; a family connection or military service alone does not establish eligibility for the specialized appointment route. timing: ACT AVAILABLE NOW
A2 act: "Use WDVA's State of Wisconsin Employment page to reach Wisc.Jobs and the veteran appointment instructions; ask the Division of Personnel Management about eligibility or the application process."
A3 surface(s): RESOURCES / State benefits and local help; existing claims-help locator for CLAIMS-HELP. Placement: optional job-search detail; no new first-screen destination. token: NONE; direct links. sweep trigger: FIRED — awards vs ownership certification vs current jobs/SkillBridge; claims accreditation vs organization membership; member vs employer grants. Validation-gate owns execution.
A4 cost: NOTHING
EXPIRES: NONE

Runtime summary: Explore Wisconsin state-government careers and check whether a veteran hiring route fits your situation.
Runtime boundary: Job requirements still apply. Veteran hiring routes have separate criteria and do not guarantee selection.

## WI3-20261016-FAMILY-HOUSING — Find housing support for your household

Rating: **CONFIRMED**. VA SSVF serves low-income veteran families experiencing or at imminent risk of homelessness and directs visitors to a provider list. This differs from a veteran-only residential bed or a universal grant.

Sources read directly 2026-10-16:
- https://department.va.gov/homeless/supportive-services-for-veteran-families/
- https://department.va.gov/homeless/supportive-services-for-veteran-families/program-library/

Root tier 2 verified the SSVF Providers destination as the official FY26 intake workbook: https://department.va.gov/homeless/wp-content/uploads/sites/72/2026/03/SSVF_Provider_Intake_List_FY26.xlsx . Receipt: `ssvf-provider-route-browser.txt`. Tier 1 cannot parse that workbook (400 Unsupported content-type). Directory route confirmed; workbook rows and provider capacity not certified.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: ALREADY SEPARATED and SPOUSE/FAMILY in an eligible veteran household; GUARD/RESERVE only where independently meeting the program veteran criteria. band: Condition-triggered housing instability; no fixed separation offset. excluded: This does not establish eligibility from current military service or family relationship alone; it is not routine relocation assistance for every household. timing: ACT AVAILABLE NOW
A2 act: "Open VA's Supportive Services for Veteran Families page and use its SSVF Providers link to locate an organization serving your area, then ask that provider to review your household's situation."
A3 surface(s): RESOURCES / State benefits and local help. token: NONE. sweep trigger: FIRED — household support vs veteran-only housing and routine moving; program referral vs individual entitlement.
A4 cost: MONEY
EXPIRES: NONE; service availability and provider eligibility must be checked

Runtime summary: If your household is at risk of losing housing or is already without a home, VA Supportive Services for Veteran Families may be a route to housing support.
Runtime boundary: The provider reviews veteran-family eligibility, income, housing need, local service area and available help. This is not a guarantee of a payment or place to stay.

## WI3-20261016-WOMEN-VETERANS — Connect with Wisconsin women veterans support

Rating: **CONFIRMED**. WDVA maintains a Women Veterans Program with outreach, advocacy, connection resources and a named program contact.

Sources read directly 2026-10-16:
- https://dva.wi.gov/community-legacy/women-veterans/

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: Women in ALREADY SEPARATED; women in GUARD/RESERVE with qualifying veteran status; SEPARATING (active component) may ask about transition connections. band: Condition-triggered support or connection inquiry; no fixed separation offset. excluded: This does not establish a women-veterans service or benefit for spouses/family solely through relationship; general county/tribal help remains available. timing: ACT AVAILABLE NOW
A2 act: "Open WDVA's Women Veterans page and contact the Women Veterans Program using the published program contact to ask about resources and connections for your situation."
A3 surface(s): RESOURCES / State benefits and local help. token: NONE. sweep trigger: FIRED — household support vs veteran-only housing and routine moving; program referral vs individual entitlement.
A4 cost: NOTHING
EXPIRES: NONE; current services checked with program

Runtime summary: WDVA's Women Veterans Program offers a place to ask about support, advocacy and connections for women veterans in Wisconsin.
Runtime boundary: Ask the program which resources fit your needs. A referral does not establish eligibility for a benefit, event or clinical service.

# Iteration 3 nonprofit verification append packet

Checked October 16, 2026. Three narrow referral acts cleared. Codex performed source vetting; root supplied public browser receipts where direct readers could not complete checks. Actual Claude was a scout, not a citation of record. This is not a comprehensive service-quality, financial-health or availability audit. Ratings stay internal.

## WI3-NP-20261016-VETSNET — Wisconsin Veterans Network (VetsNet)

Rating: **CONFIRMED** for the narrow referral. Tier 2 disposition: **AUTO-INGEST RECOMMENDED**. Dean's current request authorizes verified nonprofit referrals; no outreach, donation or application was performed.

Source-supported act: Contact VetsNet through its official transition page to ask about a navigator or transition sponsor for your Wisconsin plans.
Scope: Wisconsin; ask about support in your community. Ask which services fit your needs. Its Onward Ops sponsorship route is a separate service from Transition OPS.

Primary provider/government pages read directly (source ladder tier 1):
- https://wisvetsnet.org/transitioning-service-members-services/
- https://wisvetsnet.org/current-veterans-services/
- https://www.va.gov/HEALTHPARTNERSHIPS/vspn.asp

Organization check (source ladder tier 2): IRS TEOS <https://apps.irs.gov/app/eos/> and its details view confirmed legal identity/EIN **82-1043745**, Publication 78 Yes and code PC. Receipt: `irs-vetsnet-browser.txt`. No unobserved revocation status or tax guarantee is claimed.
Independent rating assessment: Charity Navigator direct read: 89%, three stars, one of four beacons; accountability/finance only. No member-outcome conclusion. Source: https://www.charitynavigator.org/ein/821043745
Accreditation applicability: Not a claims-representation referral; OGC not applicable to the narrow navigation act. Keep official accredited-claims route separate.
Operating history and source conflicts: see `nonprofit-source-review.md`; no automatic rejection flag was established for this narrow referral from the checks performed. This is not an all-clear for every service offered.

IMPACT: SHIP — ACT | A2/A3 | S2 bounded nonprofit verifier | 2026-10-16 | revisit NONE
A1 population: SEPARATING (active component), GUARD/RESERVE, SPOUSE/FAMILY and ALREADY SEPARATED may ask about community navigation; sponsor suitability is reviewed by the provider. band: Condition-triggered inquiry; no fixed separation band or day-offset. excluded: No VA benefit enrollment, VA endorsement, accredited claims representation, guaranteed sponsor availability or Transition OPS affiliation is established. timing: ACT AVAILABLE NOW
A2 act: "Contact VetsNet through its official transition page to ask about a navigator or transition sponsor for your Wisconsin plans."
A3 surface(s): RESOURCES / State benefits and local help / Wisconsin, optional collapsed local support. Need routing: start, service. token: NONE; public external links. Sweep trigger: FIRED — geography, household eligibility, peer vs clinical support, navigation vs accredited claims representation. Validation-gate owns execution.
A4 cost: NOTHING
EXPIRES: NONE; provider service area, availability and operating information must be checked when contacting it.

## WI3-NP-20261016-CVI-SSVF — Center for Veterans Issues (CVI)

Rating: **CONFIRMED** for the narrow referral. Tier 2 disposition: **AUTO-INGEST RECOMMENDED**. Dean's current request authorizes verified nonprofit referrals; no outreach, donation or application was performed.

Source-supported act: Review the county list on CVI's SSVF page, then contact its intake team for a housing assessment.
Scope: Participating Wisconsin counties; check CVI's county list. CVI reviews your housing situation, eligibility and county. A referral does not guarantee funding or a place to stay.

Primary provider/government pages read directly (source ladder tier 1):
- https://www.cvivet.org/supportive-services-for-veteran-families/
- https://www.cvivet.org/cvi-office-locations/
- https://www.va.gov/milwaukee-health-care/news-releases/three-historic-buildings-on-milwaukee-va-campus-to-be-renovated-for-service-of-veterans/

Organization check (source ladder tier 2): IRS TEOS <https://apps.irs.gov/app/eos/> and its details view confirmed legal identity/EIN **39-1712359**, Publication 78 Yes and code PC. Receipt: `irs-cvi-browser.txt`. No unobserved revocation status or tax guarantee is claimed.
Independent rating assessment: Charity Navigator direct read: 90%, four stars, one of four beacons; accountability/finance only. No housing-outcome conclusion. Source: https://www.charitynavigator.org/ein/391712359
Accreditation applicability: Housing/intake referral, not claims representation; OGC not applicable to the narrow act.
Operating history and source conflicts: see `nonprofit-source-review.md`; no automatic rejection flag was established for this narrow referral from the checks performed. This is not an all-clear for every service offered.

IMPACT: SHIP — ACT | A2/A3 | S2 bounded nonprofit verifier | 2026-10-16 | revisit NONE
A1 population: ALREADY SEPARATED and SPOUSE/FAMILY within eligible veteran households; GUARD/RESERVE only where independently qualified under SSVF veteran criteria. SEPARATING members may inquire for planning, not assume current eligibility. band: Condition-triggered inquiry; no fixed separation band or day-offset. excluded: Not all Wisconsin counties; not every CVI program has the same area. No automatic eligibility from Guard/Reserve service, family relationship or app state selection. No current housing vacancy or benefit amount is certified. timing: ACT AVAILABLE NOW
A2 act: "Review the county list on CVI's SSVF page, then contact its intake team for a housing assessment."
A3 surface(s): RESOURCES / State benefits and local help / Wisconsin, optional collapsed local support. Need routing: moving. token: NONE; public external links. Sweep trigger: FIRED — geography, household eligibility, peer vs clinical support, navigation vs accredited claims representation. Validation-gate owns execution.
A4 cost: NOTHING
EXPIRES: NONE; provider service area, availability and operating information must be checked when contacting it.

## WI3-NP-20261016-VOW-MARKET — Veterans Outreach of Wisconsin (VOW)

Rating: **CONFIRMED** for the narrow referral. Tier 2 disposition: **AUTO-INGEST RECOMMENDED**. Dean's current request authorizes verified nonprofit referrals; no outreach, donation or application was performed.

Source-supported act: Open the Veterans Marketplace page, check its registration requirements and hours, and contact VOW with questions before visiting.
Scope: Racine; in-person Veterans Marketplace. Check registration requirements and shopping hours before visiting. This is a food-support referral, not a housing placement.

Primary provider/government pages read directly (source ladder tier 1):
- https://vowvillages.com/veterans-marketplace
- https://vowvillages.com/about-veterans-outreach-wisconsin

Organization check (source ladder tier 2): IRS TEOS <https://apps.irs.gov/app/eos/> and its details view confirmed legal identity/EIN **46-4449307**, Publication 78 Yes and code PC. Receipt: `irs-vow-browser.txt`. No unobserved revocation status or tax guarantee is claimed.
Independent rating assessment: Root browser read Charity Navigator 97%, four stars, one of four beacons, Accountability & Finance FY2024. This is not a member-outcome or service-quality measure. Receipt charity-vow-browser.txt. Source: https://www.charitynavigator.org/ein/464449307
Accreditation applicability: Food-support referral, not claims representation; OGC not applicable.
Operating history and source conflicts: see `nonprofit-source-review.md`; no automatic rejection flag was established for this narrow referral from the checks performed. This is not an all-clear for every service offered.

IMPACT: SHIP — ACT | A2/A3 | S2 bounded nonprofit verifier | 2026-10-16 | revisit NONE
A1 population: ALREADY SEPARATED and SPOUSE/FAMILY limited here to surviving spouses; current GUARD/RESERVE or SEPARATING members must ask the provider whether their circumstances and service proof qualify. band: Condition-triggered inquiry; no fixed separation band or day-offset. excluded: Not all spouses, no statewide mobile market claim, no housing vacancy, no imported stale pantry hours or address. timing: ACT AVAILABLE NOW
A2 act: "Open the Veterans Marketplace page, check its registration requirements and hours, and contact VOW with questions before visiting."
A3 surface(s): RESOURCES / State benefits and local help / Wisconsin, optional collapsed local support. Need routing: moving. token: NONE; public external links. Sweep trigger: FIRED — geography, household eligibility, peer vs clinical support, navigation vs accredited claims representation. Validation-gate owns execution.
A4 cost: NOTHING
EXPIRES: NONE; provider service area, availability and operating information must be checked when contacting it.

## WI3-20261016-AJC-PRIORITY — Job Center priority and specialist access

Rating: **CONFIRMED** for the narrow correction. The directly read DOL VPL 05-24 attachment distinguishes covered persons for priority of service from DVOP-eligible populations. Its background and appendix describe priority for DOL-funded programs; sections VI and IX require screening for specialist services. The appendix defines eligible spouses, rather than all military spouses, as covered persons. No new amounts, time windows, eligibility percentages or demographic estimates are proposed.

Sources read directly 2026-10-16:
- https://www.dol.gov/node/179224 — DOL-hosted full text of VPL 05-24, attached to TEGL 03-24. Relevant sections: IV; VI.A; IX.A–B; appendix E. The page contains the operative attachment text, not only a search snippet.
- https://dwd.wisconsin.gov/veterans/employment/ — DWD directs jobseekers to their local Job Center for one-on-one help; current Wisconsin referral corroboration.

Access limitations: the guessed DOL `/agencies/vets/programs/priority-of-service` route failed; direct `/agencies/eta/jobs-for-veterans-act` returned 403; `/node/159628` and the existing CareerOneStop locator could not be fetched by this web tool. None supplied the evidentiary basis. The fully readable DOL operative attachment above supports this narrower correction. The locator is an existing unchanged app destination; its page was not newly certified here.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four: SEPARATING (active component), GUARD/RESERVE, SPOUSE/FAMILY and ALREADY SEPARATED may seek ordinary Job Center help and ask for a service review. This does not give every visitor priority or specialist eligibility. band: Condition-triggered employment or training need; no fixed separation band or day-offset. excluded: Military connection or spouse status alone is not a priority-of-service or DVOP determination. timing: ACT AVAILABLE NOW
A2 act: "Use the American Job Center locator to contact a center and ask staff which employment, training, priority-of-service and specialist services fit your situation."
A3 surface(s): RESOURCES record `american-job-centers` and the same contradictory sentence in the historical v81 in-app release note; bounded correction adjacent to the Wisconsin Job Center route. token: NONE. sweep trigger: FIRED — priority of service versus specialized DVOP eligibility; ordinary access versus eligibility for priority. Validation-gate owns execution.
A4 cost: NOTHING
EXPIRES: NONE

Acceptance: searching the directory for Job Centers must not promise priority to every spouse or specialist help to every disabled veteran. The record must retain an executable center-contact action and must not imply that an ineligible priority applicant is excluded from ordinary jobsearch help.


# Wisconsin benefit-gap verification packet

Checked October16,2026. S2 primary-source verifier. Read standing orders, shared-development instructions, policy-verification, member-impact and brand-voice. No app edits, form submissions, accounts, credentials, outreach or paid calls. Narrow descriptions only; amounts and detailed eligibility windows remain with the responsible agency.

## WI4-20261016-DMV — Driver license and vehicle help

Rating: **CONFIRMED**. WisDOT provides a current military/veteran hub linking Veteran-identifier certification, special plate rules, disability parking and military CDL options. The marker requires WDVA eligibility review before DMV application. National Guard plates confer no special parking privileges.

Sources directly read 2026-10-16 (tier1):
- https://wisconsindot.gov/Pages/dmv/license-drvs/rnew-and-chge/veterans.aspx
- https://wisconsindot.gov/Pages/dmv/vehicles/title-plates/wng.aspx
- https://wisconsindot.gov/Pages/dmv/com-drv-vehs/cdl-how-aply/cdl-military.aspx

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four may use the public DMV route for a relevant vehicle or license question; individual military/veteran products have separate eligibility. band: Condition-triggered need or planning inquiry; no fixed separation band or day-offset. excluded: Family connection, military service or a state choice in this app alone does not establish entitlement to a marker, special plate, disability parking or CDL waiver. DMV licensing is separate from DSPS occupational licensing. timing: ACT AVAILABLE NOW
A2 act: "Open Wisconsin DMV's Military veterans page and follow the instructions for the license, plate or permit you need; confirm Veteran-marker eligibility with WDVA before applying at DMV."
A3 surface(s): RESOURCES / State benefits and local help. Placement: Optional DMV/vehicle detail; preserve the primary moving answer and the maximum-three local-help block. Do not append a fourth housing help row. token: NONE. sweep trigger: FIRED — DMV versus DSPS; nursing care versus homeless housing; cemetery eligibility/pre-registration versus funeral honors; Guard/Reserve service versus program-specific eligibility. Validation-gate owns execution.
A4 cost: NOTHING
EXPIRES: NONE

Runtime summary: Check Wisconsin DMV options for a Veteran license or ID marker, military plates, parking permits and military driving experience.
Runtime boundary: WDVA must confirm eligibility for the Veteran marker. Each plate, permit and CDL option has separate rules. Military service does not automatically qualify you.

Evidence limit: Special plates page currently reports its online service unavailable. Refer to current official instructions; do not promise online ordering works. CDL time window requires the separate correction record.

## WI4-20261016-VETERANS-HOMES — Explore long-term nursing care

Rating: **CONFIRMED**. WDVA links to its Homes site, which identifies skilled nursing homes and home-specific admissions processes. Official home pages describe veteran, spouse/surviving-spouse and qualifying parent categories and admission priorities. The current WDVA4006 checklist lists service, relationship, health and insurance documentation.

Sources directly read 2026-10-16 (tier1):
- https://dva.wi.gov/services/
- https://wisvetshomes.com/
- https://wisvetshomes.com/chippewa-falls/
- https://wisvetshomes.com/king/
- https://wisvetshomes.com/union-grove/
- https://wisvetshomes.com/wp-content/uploads/2026/08/WDVA-4006-Applicant-Checklist-for-Admission.pdf

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: ALREADY SEPARATED and qualifying SPOUSE/FAMILY applicants; GUARD/RESERVE only if independently meeting the applicable veteran or family admission criteria. Other visitors may use this public route on behalf of a qualifying relative. band: Condition-triggered need or planning inquiry; no fixed separation band or day-offset. excluded: This does not establish admissions eligibility for every currently serving member, drilling Reservist, spouse or dependent child. It is not a VHRP homeless-housing placement or a guarantee of free care. timing: ACT AVAILABLE NOW
A2 act: "Open the Wisconsin Veterans Homes site, choose a home, and contact admissions about eligibility, care needs, costs and availability; use its Admissions Inquiry or WDVA4000 application instructions if appropriate."
A3 surface(s): RESOURCES / State benefits and local help. Placement: Optional health/family help, separate from VHRP or household housing routes. token: NONE. sweep trigger: FIRED — DMV versus DSPS; nursing care versus homeless housing; cemetery eligibility/pre-registration versus funeral honors; Guard/Reserve service versus program-specific eligibility. Validation-gate owns execution.
A4 cost: NOTHING
EXPIRES: NONE

Runtime summary: Wisconsin Veterans Homes provide skilled nursing and long-term care for eligible veterans and certain family members.
Runtime boundary: Ask admissions about service or family eligibility, care needs, costs and available beds. These are care homes, not temporary housing.

Evidence limit: No applicant or care decision was evaluated; no form was submitted. Official pages accept out-of-state applications but describe residency priorities; no runtime residency threshold or admission promise is proposed.

## WI4-20261016-CEMETERY — Plan a Wisconsin veterans cemetery burial

Rating: **CONFIRMED**. WDVA identifies state cemetery locations, veteran/family eligibility, pre-registration via MyWisVets or form2111, separate gravesite assignment rules and funeral-director scheduling. Family fees and other charges differ from eligible veteran interment.

Sources directly read 2026-10-16 (tier1):
- https://dva.wi.gov/services/state-veterans-cemeteries/
- https://apps.dva.wisconsin.gov/mywisvets

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four may plan or ask on behalf of an eligible veteran or family member; burial eligibility is based on the deceased veteran/service and family rules, not on the person browsing. band: Condition-triggered need or planning inquiry; no fixed separation band or day-offset. excluded: Current Guard/Reserve service alone does not establish cemetery eligibility, and being a spouse or relative alone does not establish eligibility for every family member. No particular gravesite, eligibility result or complete funeral payment is promised. timing: ACT AVAILABLE NOW
A2 act: "Use WDVA's Wisconsin Veteran Memorial Cemeteries page to contact a cemetery about eligibility and fees and find MyWisVets pre-registration instructions; for a burial now, ask the funeral director to contact the cemetery."
A3 surface(s): RESOURCES / State benefits and local help. Placement: Optional benefits/family planning detail; separate from military funeral honors. token: NONE. sweep trigger: FIRED — DMV versus DSPS; nursing care versus homeless housing; cemetery eligibility/pre-registration versus funeral honors; Guard/Reserve service versus program-specific eligibility. Validation-gate owns execution.
A4 cost: NOTHING
EXPIRES: NONE

Runtime summary: Use WDVA's cemetery page to check eligibility and pre-register, or ask a funeral director to contact the cemetery when arranging a burial.
Runtime boundary: Veteran and eligible-family rules and fees differ. Pre-registration checks eligibility; it does not by itself reserve a gravesite or request funeral honors.

Evidence limit: The official page documents limited exceptions to advance reservations. The statement is specifically that pre-registration by itself does not reserve a site. No dollar figure or burial-eligibility threshold is copied.

## WI4-20261016-FUNERAL-HONORS — Arrange military funeral honors

Rating: **CONFIRMED**. WDVA coordinates funeral honors, provides an eligibility-review route and a family/funeral-director request process. Current form2800 expressly covers honors conducted in Wisconsin and describes the ceremony request, rather than cemetery interment or a funeral-expense payment.

Sources directly read 2026-10-16 (tier1):
- https://dva.wi.gov/services/military-funeral-honors/
- https://dva.wi.gov/wp-content/uploads/2024/05/WDVA_2800_Military_Funeral_Honors_Request.pdf

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: All four may seek information or arrange honors on behalf of a qualifying deceased service member or veteran; service and discharge eligibility apply to the deceased. band: Condition-triggered need or planning inquiry; no fixed separation band or day-offset. excluded: An eligible family member for cemetery burial does not automatically qualify for military funeral honors through that relationship. This is not a cash burial allowance or an automatic accompaniment to cemetery registration. timing: ACT AVAILABLE NOW
A2 act: "Use WDVA's Military Funeral Honors page to ask the funeral director or Honors Coordination Office about eligibility and submitting WDVA Form2800 for honors in Wisconsin."
A3 surface(s): RESOURCES / State benefits and local help. Placement: Optional benefits/family planning detail, distinct from cemetery burial. token: NONE. sweep trigger: FIRED — DMV versus DSPS; nursing care versus homeless housing; cemetery eligibility/pre-registration versus funeral honors; Guard/Reserve service versus program-specific eligibility. Validation-gate owns execution.
A4 cost: NOTHING
EXPIRES: NONE

Runtime summary: For a funeral in Wisconsin, ask the funeral director or WDVA Honors Coordination Office how to request military funeral honors.
Runtime boundary: Qualifying military service and discharge rules apply. Honors are a separate request from cemetery burial and do not pay other funeral expenses.

Evidence limit: No personal identifiers are collected in Transition OPS. No ceremony composition or availability is guaranteed. No phone number was copied.



# WI4-20261016-CDL-COORDINATION — Military CDL waiver and state decision

Rating: **CONFIRMED** for the narrow correction and state-review action. Checked October16,2026. The temporary federal waiver is **active on this review date**, not expired. Wisconsin adoption of its expanded period is **not established** by the state page inspected; neither universal adoption nor rejection is asserted.

Sources directly read (tier1):
- https://www.fmcsa.dot.gov/90DayMilitaryWaiver — operative agency text, effective July30,2026 through October29,2026. Applies a two-year qualifying-military-employment lookback where adopted; state application and remaining conditions apply.
- https://www.fmcsa.dot.gov/sites/fmcsa.dot.gov/files/2026-07/Waiver%20For%20Current%20and%20Former%20Military%20Service%20Members_1.pdf — signed four-page operative waiver independently opened. Dates and scope crosschecked against the agency HTML. Both are versions of the same primary authority, not two independent policy decisions.
- https://www.transportation.gov/briefing-room/president-trump-transportation-secretary-duffy-host-vets-white-house-promote-new — separate DOT announcement corroborates the initiative and expansion. Its broader promotional shorthand does not override the operative waiver's qualifying-employment and state-participation conditions.
- https://www.fmcsa.dot.gov/military-skills-test-waiver — current program page, linked from DOT, still describes the permanent one-year rule and directs applicants to the state licensing agency.
- https://wisconsindot.gov/Pages/dmv/com-drv-vehs/cdl-how-aply/cdl-military.aspx — state requirements, applications and separate endorsement/permit fees. Still describes a one-year window; no statement adopting the current temporary expansion was found in this page.

Correction basis: existing resource3372 and policy-history3186 say the window doubled after active duty. The operative waiver measures the qualifying experience period and permits state adoption; military service or separation date alone is insufficient. The existing resource also implies a universally free route and housing support during training. Those promises are not established by this CDL waiver. Refer VA education decisions separately rather than recertifying them through DOT promotional copy.

Exact runtime replacements are in `adjacent-cdl-copy.json`. They deliberately avoid a date-specific eligibility promise. They preserve the potential value of temporary relief and send the applicant to the state DMV to determine whether a current waiver applies. The source link points to the readable operative waiver, which publishes its own dates; it does not imply renewal after its stated expiration.

IMPACT: SHIP — ACT | A2/A3 | S2 primary-source verifier | 2026-10-16 | revisit NONE
A1 population: SEPARATING (active component), GUARD/RESERVE and ALREADY SEPARATED with qualifying military commercial-vehicle experience. band: Condition-triggered CDL application or training decision; no fixed separation band or day-offset because qualifying employment and application dates are distinct. excluded: This military test-waiver route does not apply to SPOUSE/FAMILY solely by relationship or to applicants without the required military driving experience. timing: ACT AVAILABLE NOW
A2 act: "Read FMCSA's military waiver and ask your state DMV whether any current temporary waiver applies to your military driving record, what proof and tests are required, and which fees remain before applying or paying for training; verify any VA training benefit separately with VA."
A3 surface(s): RESOURCES `cdl-veteran-fast-track`; existing July30 policy-history row; optional Wisconsin DMV route. token: NONE. sweep trigger: FIRED — temporary federal authority versus state adoption/permanent rules; qualifying employment versus separation date; test waiver versus automatic license/free training/VA allowance. Validation-gate owns bounded sweep execution.
A4 cost: A CLOSED WINDOW
EXPIRES: The recorded temporary federal authority ends2026-10-29 unless amended or replaced; no such later authority was established by this check. The evergreen DMV-referral correction has no fixed expiry but must not be represented as confirmation of an extension.

Access ledger: the old app destination `https://www.fmcsa.dot.gov/registration/commercial-drivers-license/military-driver-programs` returned404 to the web tool; the alternate `/commercial-drivers-license/military-driver-programs` returned a cache miss. No website-wide outage is inferred. The new operative URL and program URL both opened fully. No PDF, application, command certification, or DMV transaction was submitted.

Acceptance: a qualifying synthetic Guard/Reserve applicant sees a possible route to a test waiver, can find the state decision point, and is not promised automatic eligibility, an extension after separation, all tests waived, no fees or a VA housing allowance. Both directly adjacent runtime summaries must be corrected together.


# Wisconsin iteration4 education and housing verification append

Checked2026-10-16 by Codex S2/force-mod. Authoritative agency and public-system sources read directly, except the VORP map recovered by root browser. Existing nonprofit vetting is reused without expansion. Separate conflicting claims remain below CONFIRMED and do not enter the impact assessment.

## WI4-20261016-PUBLIC-EDUCATION — UW or Wisconsin technical college

Rating: CONFIRMED. Access: Tier1 direct public source read2026-10-16; no account or member data submitted.
Vetting: TIER 1 government/public-system referral; AUTO-INGEST RECOMMENDED for the narrow claim
Claim: WDVA describes separate agency certification and school determination. Public university and technical-college systems provide campus veterans-service routes. Referral and process only; no numerical residency rule is published.
Sources: https://dva.wi.gov/benefits/education/wi-gi-bill/ ; https://www.wisconsin.edu/veteran-military-connected-student-resources/ ; https://mywtcs.wtcsystem.edu/educational-services/student-services/veterans-services/

IMPACT: SHIP — ACT | A2/A3 | Codex S2 | 2026-10-16 | revisit NONE
A1 population: All four may seek this planning or eligibility-review route: SEPARATING (active component), GUARD/RESERVE, SPOUSE/FAMILY, ALREADY SEPARATED. Each person and benefit requires separate qualification. band: Condition-triggered planning or need; no fixed separation band or day-offset. excluded: No claim that all four populations qualify for the Wisconsin GI Bill. No private-school tuition-remission claim. timing: ACT AVAILABLE NOW
A2 act: "Use WDVA's Wisconsin GI Bill guidance to request veteran certification through MyWisVets or WDVA 2030, then contact the school's Veteran Certifying Official about WDVA 2029, student residency and the other education benefits you plan to use before enrolling."
A3 surface(s): RESOURCES / State benefits and local help. education only; enrich/reuse WI-20261016-03, not a duplicate primary card. token: NONE; fixed direct links. sweep trigger: FIRED — state versus federal GI Bill; agency versus school residency; Guard versus other Reserve; tuition reimbursement versus member cash; VORP versus family housing. Validation-gate owns execution.
A4 cost: MONEY
EXPIRES: NONE; contacts and eligibility require current agency review

Runtime summary: Ask your school's veterans office to help coordinate tuition support before you enroll.
Runtime boundary: The Wisconsin GI Bill is separate from federal benefits. WDVA reviews veteran certification; the school decides student eligibility, including residency for tuition. Moving to Wisconsin does not settle either decision.

## WI4-20261016-FEDERAL-EDUCATION — Check federal benefits before choosing

Rating: CONFIRMED. Access: Tier1 direct public source read2026-10-16; no account or member data submitted.
Vetting: TIER 1 government/public-system referral; AUTO-INGEST RECOMMENDED for the narrow claim
Claim: VA describes different programs for members, veterans, qualifying dependents/survivors and Selected Reserve, including cases where a program election restricts later choices; its GI Bill contact route answers education-benefit questions.
Sources: https://www.va.gov/education/eligibility/ ; https://www.benefits.va.gov/gibill/contact_us.asp ; https://www.va.gov/education/about-gi-bill-benefits/montgomery-selected-reserve/

IMPACT: SHIP — ACT | A2/A3 | Codex S2 | 2026-10-16 | revisit NONE
A1 population: All four may seek the official information route: SEPARATING (active component), GUARD/RESERVE, SPOUSE/FAMILY, ALREADY SEPARATED. Eligibility and election effects are individual and program-specific. band: Condition-triggered planning or need; no fixed separation band or day-offset. excluded: This does not promise transferred benefits, dependent eligibility, added entitlement or reversal of a past election. timing: ACT AVAILABLE NOW
A2 act: "Use VA's Education and Training Contact Us page to ask the GI Bill team about the federal benefit choice for your service or family history before applying, and discuss the result with your school's certifying official."
A3 surface(s): RESOURCES / State benefits and local help. education coordination note/link; also available in family context. token: NONE; fixed direct links. sweep trigger: FIRED — state versus federal GI Bill; agency versus school residency; Guard versus other Reserve; tuition reimbursement versus member cash; VORP versus family housing. Validation-gate owns execution.
A4 cost: A LOST OR FORECLOSED ELECTION
EXPIRES: NONE; contacts and eligibility require current agency review

Runtime summary: Ask VA which education benefits fit your service or family history before choosing a benefit.
Runtime boundary: Federal benefits and Wisconsin programs have different rules. Some federal choices affect what you can use later; the app does not choose or combine benefits for you.

## WI4-20261016-WING-EDUCATION — Serving in the Wisconsin National Guard

Rating: CONFIRMED. Access: Tier1 direct public source read2026-10-16; no account or member data submitted.
Vetting: TIER 1 government/public-system referral; AUTO-INGEST RECOMMENDED for the narrow claim
Claim: DMA lists the administrator and current online portal. Its FAQ requires an application each term, pays the school and states eligibility and interaction conditions. No award amount or application-window number is repeated.
Sources: https://dma.wi.gov/wisconsin-national-guard-tuition-grant/ ; https://dma.wi.gov/wisconsin-national-guard-tuition-grant-faqs/

IMPACT: SHIP — ACT | A2/A3 | Codex S2 | 2026-10-16 | revisit NONE
A1 population: GUARD/RESERVE, specifically otherwise-qualifying current Wisconsin National Guard members. band: Condition-triggered planning or need; no fixed separation band or day-offset. excluded: This does not apply to other Reserve components, separated veterans or spouses/family through that status alone; active-duty component service is not Wisconsin Guard membership. timing: ACT AVAILABLE NOW
A2 act: "Use the Wisconsin National Guard Tuition Grant page to contact the Tuition Grant Administrator about eligibility, other education funding and the current online term application before relying on the grant."
A3 surface(s): RESOURCES / State benefits and local help. reuse WI-20261016-04; promote only explicit guard context, never combined serving/reserve. token: NONE; fixed direct links. sweep trigger: FIRED — state versus federal GI Bill; agency versus school residency; Guard versus other Reserve; tuition reimbursement versus member cash; VORP versus family housing. Validation-gate owns execution.
A4 cost: MONEY
EXPIRES: NONE; contacts and eligibility require current agency review

Runtime summary: Use the Wisconsin Guard tuition-grant portal for each term and ask the program administrator how your other funding affects the application.
Runtime boundary: The program has member, school and term requirements. It pays the school. Other Reserve service or a family relationship does not qualify you for this Guard grant.

## WI4-20261016-SELECTED-RESERVE — Serving in another Reserve component

Rating: CONFIRMED. Access: Tier1 direct public source read2026-10-16; no account or member data submitted.
Vetting: TIER 1 government/public-system referral; AUTO-INGEST RECOMMENDED for the narrow claim
Claim: VA directs eligible Selected Reserve members to obtain DD2384-1 from their unit and confirm program approval before enrollment. Current membership alone is insufficient, and there are qualified exceptions after departure.
Sources: https://www.va.gov/education/about-gi-bill-benefits/montgomery-selected-reserve/ ; https://www.va.gov/education/eligibility/

IMPACT: SHIP — ACT | A2/A3 | Codex S2 | 2026-10-16 | revisit NONE
A1 population: GUARD/RESERVE where the person meets Selected Reserve program requirements; explicit other-Reserve UI is a navigation preference, not a qualification. band: Condition-triggered planning or need; no fixed separation band or day-offset. excluded: This does not apply to spouses/family by relationship alone or promise active-duty-component eligibility; separated people must check the specific VA exception rules. timing: ACT AVAILABLE NOW
A2 act: "Ask your unit about the Notice of Basic Eligibility, DD Form 2384-1, and use VA's Montgomery GI Bill Selected Reserve guidance to check the program with the school before enrolling."
A3 surface(s): RESOURCES / State benefits and local help. education detail; relevant in reserve/serving/orders/guard contexts; never hide other federal options. token: NONE; fixed direct links. sweep trigger: FIRED — state versus federal GI Bill; agency versus school residency; Guard versus other Reserve; tuition reimbursement versus member cash; VORP versus family housing. Validation-gate owns execution.
A4 cost: MONEY
EXPIRES: NONE; contacts and eligibility require current agency review

Runtime summary: For the federal Selected Reserve GI Bill, start with your unit and check that VA approves your training program.
Runtime boundary: Selected Reserve eligibility is separate from Wisconsin Guard tuition. Membership alone does not settle eligibility, and leaving the Selected Reserve can affect the benefit.

## WI4-20261016-PRIVATE-EDUCATION — Wisconsin private nonprofit college

Rating: CONFIRMED. Access: Tier1 direct public source read2026-10-16; no account or member data submitted.
Vetting: TIER 1 government/public-system referral; AUTO-INGEST RECOMMENDED for the narrow claim
Claim: HEAB has a distinct private-nonprofit tuition grant. The November2025 application has student and school parts and directs WDVA certification; it includes veteran/spouse/child categories. HEAB verifies awards; its Q&A describes school payment and coordination with federal tuition support.
Sources: https://heab.state.wi.us/features/vets.html ; https://heab.state.wi.us/files/features/wiveterans.pdf ; https://heab.state.wi.us/files/features/wivets-qanda.pdf

IMPACT: SHIP — ACT | A2/A3 | Codex S2 | 2026-10-16 | revisit NONE
A1 population: ALREADY SEPARATED and SPOUSE/FAMILY where individually qualified; GUARD/RESERVE only if independently qualifying under the program. SEPARATING (active component) may use the public planning route before later enrollment. band: Condition-triggered planning or need; no fixed separation band or day-offset. excluded: No automatic eligibility for all veterans, Guard/Reserve members, spouses, children or private schools; no certificate-program award or living-expense claim. timing: ACT AVAILABLE NOW
A2 act: "Check HEAB's participating-school list, request the WDVA certification required by its Wisconsin Veteran Grant application, and take the student portion to the school's Financial Aid Office to review eligibility and other tuition funding."
A3 surface(s): RESOURCES / State benefits and local help. education-only detail; distinct from UW/WTCS remission. token: NONE; fixed direct links. sweep trigger: FIRED — state versus federal GI Bill; agency versus school residency; Guard versus other Reserve; tuition reimbursement versus member cash; VORP versus family housing. Validation-gate owns execution.
A4 cost: MONEY
EXPIRES: NONE; contacts and eligibility require current agency review

Runtime summary: Ask the school's financial aid office about the Wisconsin Veteran Grant for Private Non-Profit Schools.
Runtime boundary: Only participating schools and qualifying students are covered. The school and HEAB coordinate the award with other tuition funding; it is paid to the school, not extra spending money.

## WI4-20261016-VETED-REVIEW — Ask whether VetEd fits

Rating: CONFIRMED. Access: Tier1 direct public source read2026-10-16; no account or member data submitted.
Vetting: TIER 1 government/public-system referral; AUTO-INGEST RECOMMENDED for the narrow claim
Claim: Both sources support a conditional reimbursement program, no-bachelor restriction and official application/help route. Exact interaction rules conflict between the webpage and linked fact sheet and are NOT cleared; only the deciding-office review is cleared.
Sources: https://dva.wi.gov/benefits/education/vet-ed-reimbursement-grant/ ; https://dva.wi.gov/wp-content/uploads/2025/06/WDVA_2468-VetEd-Fact-Sheet.pdf

IMPACT: SHIP — ACT | A2/A3 | Codex S2 | 2026-10-16 | revisit NONE
A1 population: ALREADY SEPARATED and GUARD/RESERVE only where independently qualifying as a covered veteran; SEPARATING (active component) may plan for review before a later course. band: Condition-triggered planning or need; no fixed separation band or day-offset. excluded: This does not apply to spouses/family by relationship alone. This referral does not establish eligibility alongside Post-9/11, Guard or Reserve tuition assistance. timing: ACT AVAILABLE NOW
A2 act: "Contact WDVA through its VetEd Reimbursement Grant page, or your county or tribal veterans office, to have your service and other education benefits reviewed and confirm the WDVA 2200 application deadline before the course begins."
A3 surface(s): RESOURCES / State benefits and local help. secondary education detail; do not promote as a stack or default Guard route. token: NONE; fixed direct links. sweep trigger: FIRED — state versus federal GI Bill; agency versus school residency; Guard versus other Reserve; tuition reimbursement versus member cash; VORP versus family housing. Validation-gate owns execution.
A4 cost: MONEY
EXPIRES: NONE; contacts and eligibility require current agency review

Runtime summary: VetEd reimburses approved tuition and fees after successful coursework for eligible veterans who have not earned a bachelor's degree.
Runtime boundary: Ask WDVA to check your service, other education benefits and the application deadline before you count on reimbursement. It is not automatic extra funding.

## WI4-20261016-HOUSING-NAVIGATOR — Find local housing and utility support

Rating: CONFIRMED. Access: Tier1 page successful; map direct returned Cache miss, root Tier2 browser read succeeded and captured vorp-county-map-browser.png.
Vetting: TIER 1 government/public-system referral; AUTO-INGEST RECOMMENDED for the narrow claim
Claim: Current WDVA page explicitly covers housing/utilities and all who served, including current Guard/Reserve. It provides regional contacts and supervisor coverage for vacancies. Root browser read the current county map; no capacity verified.
Sources: https://dva.wi.gov/services/mental-health-and-emergency-services/veterans-outreach-and-recovery/ ; https://dva.wi.gov/wp-content/uploads/2025/07/VORP_Map_2025_11_Regions_Cropped.avif

IMPACT: SHIP — ACT | A2/A3 | Codex S2 | 2026-10-16 | revisit NONE
A1 population: SEPARATING (active component), GUARD/RESERVE, ALREADY SEPARATED as people who served. SPOUSE/FAMILY may seek assistance with the person who served, but this is not an independently established family-treatment or housing entitlement. band: Condition-triggered planning or need; no fixed separation band or day-offset. excluded: A family relationship alone does not establish individual VORP eligibility. Keep the separately cleared SSVF household route and VHRP family-occupancy boundary. timing: ACT AVAILABLE NOW
A2 act: "Open WDVA's Veterans Outreach and Recovery page, find your county on its regional map, and contact the listed coordinator or vacancy-covering supervisor about housing, utilities and community-service connections; use the published VORP referral contact if you cannot identify the region."
A3 surface(s): RESOURCES / State benefits and local help. moving/housing related official help, reusing WI-20261016-09 rather than duplicating the provider; retain household/SSVF alternatives. token: NONE; fixed direct links. sweep trigger: FIRED — state versus federal GI Bill; agency versus school residency; Guard versus other Reserve; tuition reimbursement versus member cash; VORP versus family housing. Validation-gate owns execution.
A4 cost: NOTHING
EXPIRES: NONE; contacts and eligibility require current agency review

Runtime summary: Use WDVA's county map to find the VORP coordinator for your area and ask for help connecting with housing, utilities and community services.
Runtime boundary: People who have served, including current Guard and Reserve members, can contact VORP. Use the listed supervisor when a regional position is vacant. A referral does not guarantee funding, a bed or immediate intake.


---

## V-2026-11-14-TRICARE-OPEN-SEASON - TRICARE Open Season 2026 dates and scope (verified 14 November 2026)

**Status:** CONFIRMED. Wording was put to Dean in PR #211 on 14 November 2026 and he ordered release in chat the same day ("push and merge now"). Carried on branch `claude/calendar-home-tricare-notice-20261114`.

**Claim:** TRICARE Open Season runs Nov. 9 to Dec. 8, 2026. Changes take effect Jan. 1, 2027. A member who wants to keep the current plan takes no action and coverage continues in 2027 while eligible. It applies to people who have or are eligible for TRICARE Prime options or TRICARE Select. It does not apply to active duty service members or to TRICARE For Life, TRICARE Reserve Select, TRICARE Retired Reserve, or TRICARE Young Adult coverage. Enrollment or change is made online through milConnect, by phone with the regional contractor or designated provider, or by mail or fax.

**Source:** https://www.tricare.mil/About/Changes/OpenSeason , page "TRICARE Open Season", "Last Updated 11/13/2026". Read 14 November 2026.

**Ladder tier:** Tier 2, orchestrator browser (Claude in Chrome, Dean's session). Tier 1 WebFetch was refused by the workspace allowlist, an access limit and not a source wall. No CAPTCHA was presented or solved.

**Cross-check:** A second tricare.mil page (East Region enrollment, "Last Updated 10/8/2026") and the tricare.mil Open Season road map PDF returned the same Nov. 9 and Dec. 8, 2026 dates in search retrieval. Those two were not opened directly. The Federal Register CY 2027 notice was not read; one secondary outlet reports an internal date inconsistency in it. The app copy rests on the tricare.mil page read above.

**Not carried into the app:** The same page gives Federal Benefits Open Season (FEDVIP dental and vision) as Nov. 9 to Dec. 14, 2026. That date is not in the notice and has not been cross-checked against OPM or BENEFEDS.

**App module:** Reminders screen, dated notice `tops-tricare-open-season-2026`, gated by `topsTricareOpenSeason2026Active` to local dates 2026-11-09 through 2026-12-08.

IMPACT: SHIP - ACT | A2/A3 | Claude (chat session, at Dean's direction) | 2026-11-14 | revisit NONE
A1 population: ALREADY SEPARATED (retirees and others who have or are eligible for TRICARE Prime or Select), SPOUSE/FAMILY (family members who have or are eligible for Prime or Select).   band: condition-triggered calendar window; no separation band or day-offset.   excluded: This does not apply to active duty service members, or to people with TRICARE For Life, TRICARE Reserve Select, TRICARE Retired Reserve, or TRICARE Young Adult coverage.   timing: ACT AVAILABLE NOW through 8 December 2026.
A2 act: "If you have or are eligible for TRICARE Prime or TRICARE Select and want to enroll or change plans for 2027, sign in to milConnect or call your TRICARE regional contractor by Dec. 8, 2026."
A3 surface(s): reminders (dated notice above the list).   token: NONE   sweep trigger: FIRED - confusable-adjacent: the FEDVIP retirement-window reminders (`r-1-fedvip`, `r-p1-fedvip`) versus Federal Benefits Open Season; and `r-9-tri26`, which says Open Season "runs Nov-Dec annually" and still describes 1 JAN 2026 costs. Detection only. validation-gate owns the sweep; it has NOT been executed.
A4 cost: A CLOSED WINDOW
EXPIRES: 2026-12-08

## V-2026-11-14-VA-RATES-2027-HOLD - 2027 VA disability compensation tables (checked 14 November 2026)

**Status:** UNVERIFIED for any 2027 dollar figure. Does not ship. No app change staged. The runtime stays on the official 2026 table.

**Checked:** https://www.va.gov/disability/compensation-rates/veteran-rates/ read 14 November 2026 at Tier 2 (orchestrator browser). The page is titled "Current Veterans disability compensation rates", says "Review 2026 Veterans disability compensation rates", shows "Effective December 1, 2025", and carries "Last updated: November 2, 2026". No 2027 table is posted.

**Tips only, not citations:** Secondary outlets report a 3.6% adjustment effective December 1, 2026 with a first payment on December 31, 2026, and at least one reported in late October that the annual compensation COLA act had not passed. Enactment status was not read at Congress.gov in this session.

**Member-impact:** NOT RUN. A finding below CONFIRMED is not assessed.

**Standing release conditions:** unchanged from `intel/va-rates-2027-staging-20261025/README.md`. Recheck VA.gov before 1 December 2026. The estimator's "2026 rates" label stays true until VA posts the new table.


---

## V-2026-11-14-BDD-WINDOW-CARD - BDD window close and the [BDD CLAIM] window cards (verified 14 November 2026)

**Status:** CONFIRMED. Release ordered by Dean in chat on 14 November 2026 ("do them all and merge"). Carried on branch `claude/guard-calendar-bdd-context-20261114`.

**Claim:** A pre-discharge claim through the Benefits Delivery at Discharge (BDD) program is filed 180 to 90 days before leaving the military. With less than 90 days left on active duty, a member cannot file through BDD and can still file a pre-discharge disability claim before separating.

**Source:** https://www.va.gov/disability/how-to-file-claim/when-to-file/pre-discharge-claim/ , "Last updated: June 18, 2026". Read 14 November 2026.

**Ladder tier:** Tier 2, orchestrator browser (Claude in Chrome, Dean's session). No CAPTCHA was presented or solved.

**App change:** logic only. No sentence was added or reworded. The generated `[BDD CLAIM]` window cards (ids `cw-bdd-*`) now follow the same close as reminder `r-6-bdd2`. Once fewer than 90 days remain, a card is no longer treated as a current item: it loses the immediate highlight, it is grouped under "Earlier milestones to confirm" and not "Around now", and when opened it shows the sentence `r-6-bdd2` already shows in that state: "This reminder's scheduled period has passed. You can still review its steps and update your progress. This is not a current alert or an eligibility decision. You can still file a standard disability claim. Review VA's requirements using the resource link below." The card's resource link is the VA page above. Before and during the window the cards behave as before, and with no date saved they show no timing note, as before.

**Wording check, not changed:** the app's existing sentence says "standard disability claim". VA's page says "pre-discharge disability claim before you separate from active duty". The existing sentence also has to hold after separation, so it was left as written. Adopting VA's phrase for the pre-separation case is a wording call for Dean.

IMPACT: SHIP - ACT | A2/A3 | Claude (chat session, at Dean's direction) | 2026-11-14 | revisit NONE
A1 population: SEPARATING (active component); GUARD/RESERVE members on qualifying full-time active duty with a known separation date.   band: 3 Months Out and 1 Month Out (fewer than 90 days remaining), and Post-Separation at any day-offset, where the card still appears as an earlier milestone.   excluded: This does not apply to SPOUSE/FAMILY profiles, for which no window cards are generated, or to members whose claims need the special handling VA lists on the same page.   timing: ACT AVAILABLE NOW.
A2 act: "If you have less than 90 days left on active duty, open VA's instructions for filing a claim less than 90 days before discharge from the pre-discharge claim page and file a pre-discharge disability claim before you separate."
A3 surface(s): reminders (window cards `cw-bdd-*`, list view and focused view).   token: NONE   sweep trigger: NONE. `r-6-bdd2` carries the same sentence for the same window, by design.
A4 cost: A CLOSED WINDOW
EXPIRES: NONE; re-verify when VA updates the page.

## V-2026-11-14-TRICARE-PHARMACY-CARD - Pharmacy copays and Prime travel distance on reminder r-9-tri26 (verified 14 November 2026)

**Status:** CONFIRMED current. No app change.

**Claims checked (existing card text):** retail network, 30-day supply: $16 generic, $48 brand-name. Home delivery, 90-day supply: $14 generic, $44 brand-name, $85 non-formulary. Military pharmacies: $0 for covered drugs. Prime travel benefit distance: 75 miles for active duty family members, 100 miles for retirees.

**Sources, both read 14 November 2026 at Tier 2 (orchestrator browser):**
- https://www.tricare.mil/Costs/PharmacyCosts , "Last Updated 4/10/2026". The page states "Costs are for calendar years 2026 and 2027." Its table for all beneficiaries except medically retired sponsors and certain survivors matches every dollar figure on the card.
- https://tricare.mil/PrimeTravel , "Last Updated 5/27/2026". 75 miles one-way for dependents of members of an armed uniformed service on active duty. 100 miles for retirees and retiree family members.

**Corroboration, search retrieval only:** the TRICARE Newsroom article "Preview your 2026 TRICARE pharmacy costs" states the costs are in effect through Dec. 31, 2027.

**Finding:** the card is accurate today, and its dollar figures hold through 31 December 2027. It was flagged as stale on 14 November 2026 in error. The flag is withdrawn.

**Gaps noted, not changed. Wording is Dean's call:**
1. The card gives the general copays with no exclusion line. The same page lists lower copays, frozen at 2017 rates, for medically retired service members and their family members and for survivors of active duty service members: home delivery $0 generic, $20 brand-name, $49 non-formulary; retail network $10, $24, $50.
2. The same page states that, as of Feb. 28, active duty family members with TRICARE Prime Remote in the U.S. have no costs for covered drugs at military pharmacies, home delivery and retail network pharmacies. The card does not carry this.
3. The Prime travel page keeps 100 miles for dependents of members of a non-armed uniformed service (PHS, NOAA). The card's "active-duty family members" does not draw that line.
4. The card's title says "TRICARE 2026". Its figures run through 2027.

**Member-impact:** NOT RE-RUN. Nothing new ships from this entry. An exclusion line, if Dean wants one, gets its own assessment first.

EXPIRES: 2027-12-31 for the copay figures.

## V-2026-11-14-BDD-PHRASE-RECHECK - "standard disability claim" is VA's own wording (verified 14 November 2026)

**Status:** CONFIRMED. No app change. This entry corrects the "Wording check" note in V-2026-11-14-BDD-WINDOW-CARD.

**Claim checked (existing app sentence, unchanged):** "You can still file a standard disability claim. Review VA's requirements using the resource link below." Shown on reminder `r-6-bdd2` and on the `[BDD CLAIM]` window cards once fewer than 90 days remain.

**Source:** https://www.va.gov/disability/how-to-file-claim/when-to-file/pre-discharge-claim/ , "Last updated: June 18, 2026". Read 14 November 2026, including the collapsed sections under "How do I file a claim for disability compensation before I leave the service?"

**Ladder tier:** Tier 2, orchestrator browser (Claude in Chrome, Dean's session). No CAPTCHA was presented or solved.

**Finding:** VA uses both phrases on the same page for a member with less than 90 days left on active duty.
- The question "What if I have less than 90 days left on active duty?" is answered with: "You can't file a pre-discharge claim through the BDD program. But you can still file a pre-discharge disability claim before you separate from active duty."
- The filing instructions carry a section titled "If you have less than 90 days left on active duty: File a standard claim". Its first sentence reads: "If you have less than 90 days left on active duty, you can file a standard disability claim." The section links to https://www.va.gov/disability/how-to-file-claim/evidence-needed/standard-claims .

The app's sentence uses the term VA uses in its filing instructions. The earlier note quoted only the first passage. The second sits in a collapsed section that a visible-text read does not return. The wording flag raised to Dean on 14 November 2026 is withdrawn. Nothing was changed in the app.

**Method note for the next verifier:** VA.gov and tricare.mil both hold content in collapsed sections. Read those sections before recording that a page does not say something.

**Member-impact:** NOT RE-RUN. Nothing new ships from this entry. The IMPACT block on V-2026-11-14-BDD-WINDOW-CARD stands.

EXPIRES: NONE; re-verify when VA updates the page.

## V-2026-11-14-TRICARE-COPAY-EXCEPTIONS - Who the general pharmacy copays leave out, and the years they cover (verified 14 November 2026)

**Status:** CONFIRMED. Wording staged for Dean's approval on branch `claude/tricare-card-exceptions-20261114`. Not released at the time of this entry.

**Claims:**
1. TRICARE lists its pharmacy costs for calendar years 2026 and 2027.
2. Active duty service members have no costs for covered drugs at a military pharmacy, TRICARE Pharmacy Home Delivery, or a TRICARE retail network pharmacy.
3. Active duty family members with TRICARE Prime Remote in the U.S. have no costs for covered drugs at military pharmacies, home delivery, and retail network pharmacies, as of Feb. 28, 2026.
4. Medically retired service members and their family members, and survivors of active duty service members, pay copays frozen at 2017 rates. Retail network pharmacy, up to a 30-day supply: $10 generic, $24 brand-name, $50 non-formulary. Home delivery, up to a 90-day supply: $0 generic, $20 brand-name, $49 non-formulary.

**Sources, both read 14 November 2026 at Tier 2 (orchestrator browser, Claude in Chrome, Dean's session). No CAPTCHA was presented or solved:**
- https://www.tricare.mil/Costs/PharmacyCosts , "Last Updated 4/10/2026". Claims 1, 2, 3 and 4. The frozen table sits in the section "Costs for medically retired sponsors and certain survivors", which cites Section 702 of the NDAA for FY 2018 and names two groups: medically retired service members and their family members, and survivors of active duty service members.
- https://www.tricare.mil/changes , "Last Updated 10/6/2026". Claim 3, with the year: "TRICARE Prime Remote pharmacy copayment waiver (effective Feb. 28, 2026)". This page names home delivery and retail network pharmacies.

**Corroboration, search retrieval only:** the TRICARE Newsroom article "Preview your 2026 TRICARE pharmacy costs" states that 2026 copayments do not change for survivors of active duty service members and for medically retired service members and their family members. The page tricare.mil/FAQs/Pharmacy/PharmProg_Copays states that the same groups have lower costs.

**Second primary source for the frozen dollar figures:** none found beyond the Pharmacy Costs page. The figures were read twice on 14 November 2026.

**Page note for the next verifier:** the Pharmacy Costs page source also holds an older table ($13, $38, $76 home delivery; $16, $43, $76 retail network) inside a collapsed block that has no heading and no control to open it. A visitor cannot reach it. The two sections a visitor can open carry the figures in claim 4 and the figures already on the card. Do not read the unreachable block as current.

**Link finding:** reminder `r-9-tri26` and the POLICY_CHANGES entry dated 1 JAN 2026 both linked to https://www.tricare.mil/changes . On 14 November 2026 that page lists three changes (myAuth logins, TENS coverage, and the Prime Remote waiver). It no longer shows the 1 January 2026 copays or the Prime travel distance. Both links now point to the Pharmacy Costs page, which shows the copay figures.

**App change (wording staged for Dean's approval):**
- Reminder `r-9-tri26`, three items added after the military pharmacy line:
  - "TRICARE lists these copays for calendar years 2026 and 2027"
  - "Exception: active duty service members, and active duty family members in TRICARE Prime Remote in the U.S., pay $0 for covered drugs at military, retail network and home delivery pharmacies"
  - "Exception: medically retired service members, their family members, and survivors of active duty service members pay lower copays: retail (30-day) $10 generic / $24 brand-name / $50 non-formulary; home delivery (90-day) $0 generic / $20 brand-name / $49 non-formulary"
- Reminder `r-9-tri26`: resource link changed to https://www.tricare.mil/Costs/PharmacyCosts .
- Notification `n34` and the POLICY_CHANGES entry dated 1 JAN 2026, one sentence added to each: "Medically retired members, their families, and survivors of active duty service members pay less."
- POLICY_CHANGES entry dated 1 JAN 2026: source label changed from "Changes" to "Pharmacy Costs", and its link changed to the Pharmacy Costs page.
- The dollar figures already on these three surfaces are unchanged.

IMPACT: SHIP - ACT | A2/A3 | Claude (chat session, at Dean's direction) | 2026-11-14 | revisit NONE
A1 population: SEPARATING (active component); GUARD/RESERVE; SPOUSE/FAMILY; ALREADY SEPARATED. All four are asserted because each holds a group the general copay table leaves out: active duty service members, including activated Guard and Reserve members; active duty family members in TRICARE Prime Remote in the U.S.; medically retired service members and their family members; and survivors of active duty service members.   band: 9 Months Out, the card's band, and Post-Separation at any day-offset, where the card stays listed as an earlier milestone.   excluded: This does not apply to retirees, retiree family members and the other beneficiaries the general table covers, who pay the copays already on the card.   timing: ACT AVAILABLE NOW.
A2 act: "Open tricare.mil/Costs/PharmacyCosts and budget with the table for your group: 'Costs for all beneficiaries except medically retired sponsors and certain survivors' or 'Costs for medically retired sponsors and certain survivors'."
A3 surface(s): reminders (card `r-9-tri26`); notification list (`n34`); POLICY_CHANGES entry dated 1 JAN 2026.   token: NONE   sweep trigger: FIRED confusable-adjacent. Two copay tables, general and frozen, now sit on one card. Every surface carrying the general figures was checked in the same change: the card, `n34` and the POLICY_CHANGES entry. The Navigator corpus carries no pharmacy copay figure.
A4 cost: NOTHING
EXPIRES: 2027-12-31 for the general copay figures. The frozen figures carry no end date on the page; re-verify with the general figures.

## V-2026-11-14-PRIME-TRAVEL-NONARMED - Prime Travel Benefit distance for PHS and NOAA families (verified 14 November 2026)

**Status:** CONFIRMED. Wording staged for Dean's approval on branch `claude/tricare-card-exceptions-20261114`. Not released at the time of this entry.

**Claim:** For the Prime Travel Benefit, a referral qualifies when the specialty care provider is more than 75 miles one-way from the primary care manager's office for dependents of members of an armed uniformed service on active duty. The distance is 100 miles one-way for dependents of members of a non-armed uniformed service (PHS, NOAA) on active duty, and 100 miles one-way for retirees and retiree family members.

**Source:** https://tricare.mil/PrimeTravel , "Last Updated 5/27/2026". Read 14 November 2026.

**Ladder tier:** Tier 2, orchestrator browser (Claude in Chrome, Dean's session). No CAPTCHA was presented or solved.

**App change (wording staged for Dean's approval):** four surfaces said 75 miles applies to "active-duty family members (retirees remain at 100 miles)". Each parenthetical now reads "(PHS and NOAA families and retirees remain at 100 miles)". Surfaces: reminder `r-9-tri26`, notification `n34`, the POLICY_CHANGES entry dated 1 JAN 2026, and the FY26 NDAA panel line. The 75-mile and 100-mile figures are unchanged.

IMPACT: DECLINE / INOCULATE | A2 | Claude (chat session, at Dean's direction) | 2026-11-14 | revisit NONE
A1 population: SPOUSE/FAMILY, limited to dependents of active duty members of the Public Health Service and NOAA.   band: NONE. This finding is condition-triggered: it applies whenever a TRICARE Prime enrollee in that group is referred for specialty care.   excluded: This does not apply to dependents of active duty members of an armed uniformed service, who qualify at 75 miles, or to retirees and retiree family members, whose 100-mile distance the app already stated.   timing: ACT AVAILABLE NOW.
A2 act: NOTHING - context
A3 surface(s): reminders (card `r-9-tri26`); notification list (`n34`); POLICY_CHANGES entry dated 1 JAN 2026; FY26 NDAA panel line.   token: NONE   sweep trigger: FIRED confusable-adjacent. The 75-mile and 100-mile distances apply to different groups. All four surfaces carried the same parenthetical and were changed together.
A4 cost: NOTHING
INOCULATE limbs: 1 PUBLIC SALIENCE - TRICARE publishes both distances on its Prime Travel page. 2 WRONG INFERENCE - "A PHS or NOAA family reads '75 miles for active-duty family members' and expects reimbursement for a specialty care trip between 75 and 100 miles." 3 CLOSURE - the reader's next question is "what is my distance?", and the same parenthetical answers it: 100 miles.
EXPIRES: NONE; re-verify when TRICARE updates the page.

# Cohort employer verification append packet (15 November 2026)

Checked 2026-11-15, America/Chicago. CONFIRMED means the narrow claim only. Employer identity is first-party evidence. Cohort or partner status is Dean-reported, not federal certification. SkillBridge authorization is read from the official list and is separate from a listed position, a placement or a member's approval. Wording is staged for Dean's approval on branch `claude/partner-employers-20261115`.

## WI5-20261115-JOHNSONVILLE - Johnsonville

Rating: **CONFIRMED**. The company's own careers site confirms its identity, career page and the bounded field description. Dean named the company as one of his partner organizations in chat on 15 November 2026; this is relationship provenance, not government approval.

Source(s):
- [JOHNSONVILLE](https://careers.johnsonville.com/Johnsonville)

Tier 2 orchestrator browser read on 2026-11-15 (Claude in Chrome, Dean's session). No CAPTCHA was presented or solved. The page lists locations in Sheboygan Falls and Watertown, Wisconsin, in Holton, Kansas and in Hinesburg, Vermont. Its career areas include hourly manufacturing, trucking, supply chain and office support. Only identity and career subject verified. A cookie banner was shown and was not accepted.

Vetting: TIER 3, commercial employer. No rejection flag: no fee for federal benefits, no claims assistance, verifiable corporate identity. Disposition: listed at Dean's direction.

SkillBridge: not on the official list of authorized SkillBridge organizations when checked 2026-11-15. No SkillBridge claim is made.

IMPACT: SHIP - ACT | A2/A3 | Claude (chat session, at Dean's direction) | 2026-11-15 | revisit NONE
A1 population: All four may explore civilian career information; eligibility for employment, training or SkillBridge is separately determined.   band: Condition-triggered inquiry or planning; no fixed separation milestone or day-offset.   excluded: Cohort membership does not establish a current opening, VA training approval, SkillBridge authorization, preferred access or an endorsement.   timing: ACT AVAILABLE NOW
A2 act: "Open Johnsonville's official careers page to review its role information and application instructions."
A3 surface(s): RESOURCES Wisconsin guide (cohort companies); Career job search for Wisconsin areas.   token: NONE; direct official link.   sweep trigger: FIRED - local company and cohort identity must stay separate from official SkillBridge program and position approval. The same data now feeds both surfaces.
A4 cost: NOTHING
EXPIRES: NONE; changing source status and individual arrangements require rechecking.

Runtime summary: Manufacturing, trucking, supply chain and office careers. Wisconsin locations in Sheboygan Falls and Watertown.
Runtime boundary: Employer career information. Confirm openings, location, requirements and any SkillBridge arrangement directly; no job, benefit or approved placement is promised.

## WI5-20261115-TTX - Therma-Tron-X, Inc. (TTX)

Rating: **CONFIRMED**. The company's own website confirms its identity, career page and the bounded field description. Dean identified "TTX" as the Sturgeon Bay company in chat on 15 November 2026, after the railcar company TTX Company was put to him as a candidate and rejected. This is relationship provenance, not government approval.

Source(s):
- [TTX](https://www.ttxinc.com/careers)

Tier 2 orchestrator browser read on 2026-11-15 (Claude in Chrome, Dean's session). No CAPTCHA was presented or solved. The page is titled "Careers | Therma-Tron-X, Inc.", gives a Sturgeon Bay, WI 54235 address, and lists positions the company often hires for: mechanical, electrical and chemical engineers, project engineer, PLC programmer, sales engineer, industrial electrician, industrial plumber and welder/fitter. Its current openings link goes to jobs.lever.co/ttxinc. Only identity and career subject verified.

Vetting: TIER 3, commercial employer. No rejection flag: no fee for federal benefits, no claims assistance, verifiable corporate identity. Disposition: listed at Dean's direction.

SkillBridge: not on the official list of authorized SkillBridge organizations when checked 2026-11-15. No SkillBridge claim is made.

IMPACT: SHIP - ACT | A2/A3 | Claude (chat session, at Dean's direction) | 2026-11-15 | revisit NONE
A1 population: All four may explore civilian career information; eligibility for employment, training or SkillBridge is separately determined.   band: Condition-triggered inquiry or planning; no fixed separation milestone or day-offset.   excluded: Cohort membership does not establish a current opening, VA training approval, SkillBridge authorization, preferred access or an endorsement.   timing: ACT AVAILABLE NOW
A2 act: "Open Therma-Tron-X's official careers page to review its role information and application instructions."
A3 surface(s): RESOURCES Wisconsin guide (cohort companies); Career job search for Wisconsin areas.   token: NONE; direct official link.   sweep trigger: FIRED - local company and cohort identity must stay separate from official SkillBridge program and position approval. The same data now feeds both surfaces.
A4 cost: NOTHING
EXPIRES: NONE; changing source status and individual arrangements require rechecking.

Runtime summary: Engineering, PLC programming, industrial electrician and welder careers in Sturgeon Bay.
Runtime boundary: Employer career information. Confirm openings, location, requirements and any SkillBridge arrangement directly; no job, benefit or approved placement is promised.

## WI5-20261115-SKILLBRIDGE-AUTHORIZED - Two cohort employers are on the official list of authorized SkillBridge organizations

Rating: **CONFIRMED** for the narrow claim. On 15 November 2026 the official list of authorized SkillBridge organizations included "THE KRIETE GROUP, LLC", MOU expiration date 10/19/2028, and "WISCONSIN MANAGEMENT COMPANY, INC.", MOU expiration date 10/29/2028. On the same day the official opportunity search returned no position for the keywords "Kriete" or "Wisconsin Management".

Source(s):
- [SB-ORGS](https://www.skillbridge.mil/organizations): the authorized list, 6,762 organizations, read twice. The page states that an authorized organization with nothing in the locations table has been cleared and is either finalizing details with the Services and installation commanders or is in a dormant phase for training and placement.
- [SB-FINDER](https://www.skillbridge.mil/locations): the opportunity search. Control searches returned 2 positions for "Clarios" and 19 for "Trek", so the zero results are real results.
- [KRIETE-PRIVACY](https://krietetrucks.com/privacy-policy): names Kriete Group, LLC, 333 E Wisconsin Ave, Milwaukee, as the company behind krietetrucks.com (effective September 25, 2026). This ties the listed name to Kriete Truck Centers.
- [WMC](https://www.wisconsinmanagement.com/careers): the company's own site carries the name Wisconsin Management Company, Inc.

Tier 2 orchestrator browser reads on 2026-11-15 (Claude in Chrome, Dean's session). No CAPTCHA was presented or solved.

Not on the authorized list the same day: Johnsonville, Therma-Tron-X and Air Tech Heating. The list does show "Airtech Mechanical Services, Inc", MOU expiration date 10/14/2028. Asked whether that is his Air Tech, Dean answered in chat on 15 November 2026: "yes air tech in fon du lac". The SkillBridge claim is still held. Air Tech's own site and its Bryant dealer page use the name Air Tech Heating, Inc., and a web search returns an HVAC company named Airtech Mechanical Services, Inc. in New Bern, North Carolina (search retrieval only). No source ties the listed name to Air Tech Heating, Inc. of Fond du Lac. The note can be added once the organization name on Air Tech's MOU is confirmed against the official list.

This entry supersedes, for these two companies only, the line in the 16 October packet that cohort identity carries no program approval. The listed authorization still does not establish a position, a placement or a member's approval.

IMPACT: SHIP - ACT | A2/A3 | Claude (chat session, at Dean's direction) | 2026-11-15 | revisit NONE
A1 population: SEPARATING (active component); GUARD/RESERVE considering authorized participation.   band: Condition-triggered program exploration; no fixed separation offset.   excluded: This does not apply to already-separated veterans or to spouses and family, for whom this entry establishes no SkillBridge participation, or to the three cohort employers that are not on the official list.   timing: ACT AVAILABLE NOW
A2 act: "Ask The Kriete Group or Wisconsin Management Company, and your service Education or Transition Office, whether a SkillBridge placement is available, and check the official opportunity search for a listed position before making plans."
A3 surface(s): RESOURCES Wisconsin guide (cohort companies); Career job search for Wisconsin areas.   token: NONE; direct official link.   sweep trigger: FIRED - authorized organization, listed position and member approval are three separate facts. The runtime note states the first two and the guide tells the member to ask before planning.
A4 cost: NOTHING
EXPIRES: 2028-10-19, the earlier MOU expiration date. Re-check the list and the opportunity search before then, and whenever this block is edited.

Runtime note, Wisconsin Management Company: The official list of authorized SkillBridge organizations includes Wisconsin Management Company, Inc. (checked 15 NOV 2026). No position was listed in the official opportunity search that day.
Runtime note, Kriete Truck Centers: The official list of authorized SkillBridge organizations includes The Kriete Group, LLC, the company behind Kriete Truck Centers (checked 15 NOV 2026). No position was listed in the official opportunity search that day.

## Assumptions and unresolved material in this packet

- Placement is unchanged. The cohort block still shows only in the Wisconsin guide and on Wisconsin job searches. A regression has asserted since 1 November that the job search block does not appear outside Wisconsin areas. Dean was asked whether to show it on every search and had not answered.
- The job search block no longer says roles are "coming soon" or "not posted yet". It points to the existing Talk with Dean option. Dean was asked whether candidates should also be sent to the Cadre intake and had not answered, so no intake link was added.
- UNVERIFIED and not shipped: any named employer's current opening, pay, veteran hiring program or preferred access. None was checked.

## V-2026-11-15-TAMP-RESERVE-ELIGIBILITY - DoD memo on TAMP eligibility for Guard and Reserve members (verified 15 November 2026)

**Status:** CONFIRMED at Tier 2. Wording staged for Dean's approval on branch `claude/loop-01-tamp-reserve-20261115`. Not released at the time of this entry. This entry updates the Guard/Reserve route recorded in V-2026-022; the other TAMP categories in that entry are unchanged.

**Claims:**
1. A DoD memorandum, subject "Transitional Assistance Management Program Eligibility", marked "*Corrected Copy*", stamped AUG 27 2026 and signed by Anthony J. Tata on the letterhead of the Under Secretary of War for Personnel and Readiness, states that TAMP eligibility applies to Reserve Component Service members who were called or ordered to, or retained on, active duty for at least 31 days under 10 U.S.C. 12304b or a contingency operation as defined in 10 U.S.C. 101(a)(13).
2. The memo states that this also includes Service members who volunteered for active duty under 10 U.S.C. 12301(d).
3. The memo states that, to be eligible, a Service member does not need to demonstrate that the service period was substantively connected in some way to a war, a contingency operation, or a national emergency.
4. The memo states that eligibility will be evaluated in line with the revised policy and that the Assistant Secretary of War for Manpower and Reserve Affairs will ensure coding in DEERS is adjusted to implement the change.
5. The memo's footnote reads: in the second paragraph, second sentence, "30 days" is amended to read "31 days" to align with 10 U.S.C. 1145(a)(2)(B).
6. On 15 November 2026 the rendered page tricare.mil/TAMP read "Last Updated 5/15/2025". Its visible eligibility list still gave the Guard/Reserve route as more than 30 consecutive days of active duty served for a preplanned mission or in support of a contingency operation. The page did not mention the memo, 12301(d) or reimbursement, and showed no banner.

**Sources, read 15 November 2026 between 13:30 and 13:40 UTC at Tier 2 (orchestrator browser, Claude in Chrome, Dean's session). No CAPTCHA was presented or solved:**
- The memo itself: https://www.hqrio.afrc.af.mil/Portals/149/Documents/27%20Aug%202026%20%E2%80%93%20Transitional%20Assistance%20Management%20Program%20Eligibility%20Memo.pdf . One page, 562,468 bytes, SHA-256 `43036520f358a692ef1881a88a892cd464811f984da16115bb940c126b7f79dc`. The file is a scanned page with a text layer on the letterhead only, so the body was read from the rendered page in the browser's PDF viewer (viewer title "Under Secretary of War for Personnel and Readiness Memorandum"). Claims 1 to 5.
- Air Force Reserve, Headquarters Readiness and Integration Organization, "Major Updates to TAMP Eligibility for Reserve Component Airmen", published Sept. 21, 2026: https://www.hqrio.afrc.af.mil/Guidance-Updates/Article/4607608/major-updates-to-tamp-eligibility-for-reserve-component-airmen/ . It states that the Under Secretary issued the policy memorandum on 10 August 2026, summarises it, and links the PDF above. The corrected copy is the document read.
- https://www.tricare.mil/TAMP , rendered view, each list item checked as visible on the page. Claim 6.

**Tier 1, same day (s2-intel):** tricare.mil/TAMP text matched the rendered view. 10 U.S.C. 1145(a)(2) was read in the govinfo 2024 edition: subparagraph (B) covers a reserve component member separated from active duty to which called or ordered under 12304b or a provision referred to in 101(a)(13)(B), for a period of more than 30 days. Currency of that edition through 2026 was not confirmed. s2-intel found no primary copy of the memo at Tier 1 and correctly rated the lead UNVERIFIED until this Tier 2 read.

**Leads that prompted the check (not the basis for the rating):** Federal News Network, August 2026, and an NVLSP release dated 18 August 2026.

**Wording decisions:**
- The app keeps "more than 30 consecutive days", which is tricare.mil's wording and was verified in V-2026-022. The memo's corrected "at least 31 days" is the same threshold. "Consecutive" is tricare.mil's word; it appears in neither the memo nor 1145(a)(2)(B).
- The app repeats the memo's terms "preplanned mission (10 U.S.C. 12304b)", "contingency operation" and "10 U.S.C. 12301(d)" and does not define them. 10 U.S.C. 101(a)(13) was not read for this entry.
- The app says tricare.mil/TAMP "did not yet show the memo when checked 15 NOV 2026". That sentence is dated and must be rechecked; see the triggers below.

**Not established:** any order type beyond those the memo names; an effective date other than the memo's own date; whether DEERS coding is complete for any service; how each service is applying the memo. The Air Force Reserve notice is one service's field guidance.

**App change (wording staged for Dean's approval):**
- CRITICAL WINDOWS, TRICARE TRANSITION, eligibility list: the Guard/Reserve item now reads "Guard/Reserve release after more than 30 consecutive days of active duty for a preplanned mission (10 U.S.C. 12304b) or a contingency operation, including members who volunteered for active duty under 10 U.S.C. 12301(d)", followed by a new item "Guard/Reserve members do not need to show that the service was connected to a war, a contingency operation or a national emergency (DoD memo, corrected copy dated 27 AUG 2026)".
- Same window: the note names the memo, the dated tricare.mil check and the DEERS coding change; the list heading reads "TAMP CATEGORIES IN TRICARE AND DOD GUIDANCE - SERVICE DETERMINES ELIGIBILITY"; two sources added (the memo and the Air Force Reserve notice).
- Guard/Reserve demobilization checklist and the Navigator corpus DEMOBILIZATION line: the route sentence now includes voluntary active duty under 12301(d) and the memo's no-connection statement.
- POLICY_CHANGES: new entry dated 27 AUG 2026.

IMPACT: SHIP - ACT | A2/A3 | Claude (chat session, at Dean's direction) | 2026-11-15 | revisit NONE
A1 population: GUARD/RESERVE; SPOUSE/FAMILY, as covered family members of those Guard and Reserve members.   band: condition-triggered by release from a qualifying period of active duty; none of the seven separation bands.   excluded: This does not apply to active-component members who are separating or retiring, whose TAMP categories are unchanged, or to National Guard duty under Title 32 section 502(f), which the memo does not address.   timing: ACT AVAILABLE NOW.
A2 act: "Ask your service personnel office to determine your TAMP eligibility under the DoD memo dated 27 August 2026 and verify the DEERS record in milConnect."
A3 surface(s): CRITICAL WINDOWS (TRICARE TRANSITION list, note, sources); Guard/Reserve module demobilization checklist; Navigator CORPUS; POLICY_CHANGES.   token: [CRITICAL WINDOWS]   sweep trigger: FIRED successor signal. The memo calls itself a revised policy, and the app's list carried the earlier route wording. Every surface with that wording was changed in the same ship: the list item, the demobilization line and the Navigator corpus line. A regression now fails if the superseded wording returns.
A4 cost: MONEY
EXPIRES: NONE for the memo. The dated tricare.mil sentence expires when tricare.mil/TAMP changes. Recheck triggers: the "Last Updated" stamp on tricare.mil/TAMP moves past 5/15/2025; a TRICARE Policy Manual or Federal Register change on TAMP eligibility; a superseding memo; any service notice that reads the memo differently.

## V-2026-11-15-TAMP-REIMBURSEMENT - Reimbursement request for TAMP denials on or after 24 April 2020 (verified 15 November 2026)

**Status:** CONFIRMED at Tier 2. Wording staged for Dean's approval on branch `claude/loop-01-tamp-reserve-20261115`. Not released at the time of this entry.

**Claims:**
1. The memo in V-2026-11-15-TAMP-RESERVE-ELIGIBILITY states that retroactive eligibility applies only if the Service member's TAMP benefits were denied on or after April 24, 2020.
2. It states that Service members found ineligible for TAMP on or after April 24, 2020, because their activation was not considered as being under a provision of law referred to in 10 U.S.C. 101(a)(13), or their service was not deemed connected in some way to a war, a contingency operation, or a national emergency, may seek reimbursement for civilian expenses for health coverage and care, including premiums and out-of-pocket costs, incurred by themselves and their covered family members, if those expenses would not have been incurred had they been found eligible for TAMP benefits.
3. It states that, to request reimbursement, Service members should email the Defense Health Agency at dha.san-diego.healthcare-ops.mbx.thp-eligibility-adj@health.mil .
4. The Air Force Reserve notice of Sept. 21, 2026 advises eligible members to gather orders, separation documents, and civilian healthcare receipts or Explanations of Benefits.

**Sources:** the same two documents and the same Tier 2 read as V-2026-11-15-TAMP-RESERVE-ELIGIBILITY. Claims 1 to 3 are the memo's own text. Claim 4 is Air Force Reserve field guidance; other services' instructions were not read.

**Not established:** a claim form, a deadline for requests, a processing time, or the documents the Defense Health Agency requires. The memo names only the mailbox. The address was read from the memo and matches the address in the Air Force Reserve notice character for character.

**App change (wording staged for Dean's approval):**
- CRITICAL WINDOWS, TRICARE TRANSITION, action steps: new second step "Guard/Reserve found ineligible for TAMP on or after 24 APR 2020 because the activation was not treated as qualifying: email the Defense Health Agency at dha.san-diego.healthcare-ops.mbx.thp-eligibility-adj@health.mil to request reimbursement of civilian health coverage and care costs for you and covered family members, with your orders, separation documents and receipts or Explanations of Benefits".
- The Guard/Reserve demobilization line points to that step. The POLICY_CHANGES entry and the Navigator corpus carry the same request and address.

IMPACT: SHIP - ACT | A2/A3 | Claude (chat session, at Dean's direction) | 2026-11-15 | revisit NONE
A1 population: GUARD/RESERVE; ALREADY SEPARATED, as former Reserve Component members; SPOUSE/FAMILY, whose covered costs the member's request may include.   band: condition-triggered by a past denial; for former members, Post-Separation at any day-offset.   excluded: This does not apply to members whose TAMP was denied before 24 April 2020, or to denials for reasons other than the two the memo names.   timing: ACT AVAILABLE NOW.
A2 act: "Email the Defense Health Agency at dha.san-diego.healthcare-ops.mbx.thp-eligibility-adj@health.mil to request reimbursement of civilian health coverage and care costs if you were found ineligible for TAMP on or after 24 April 2020 because your activation was not treated as qualifying, and include your orders, separation documents and receipts or Explanations of Benefits."
A3 surface(s): CRITICAL WINDOWS (TRICARE TRANSITION action steps); POLICY_CHANGES; Navigator CORPUS; Guard/Reserve module pointer.   token: [CRITICAL WINDOWS]   sweep trigger: NONE. The app carried no earlier statement on TAMP reimbursement.
A4 cost: MONEY
EXPIRES: NONE stated by the memo. Recheck on any Defense Health Agency page, form or deadline for these requests, and on any change to the mailbox.

## V-2026-11-15-CAREERONESTOP-JOB-LINKS - CareerOneStop Job Finder and Veterans Job Matcher (verified 15 November 2026)

**Status:** CONFIRMED at Tier 2. Wording staged for Dean's approval on branch `claude/loop-02-job-links-20261115`. Not released at the time of this entry.

**Claims:**
1. CareerOneStop's header reads "Sponsored by the U.S. Department of Labor."
2. Its Job Finder says it searches thousands of job postings updated daily, that a visitor can see complete postings and job details without creating an account, and that a posting links to the employer website or state job bank to apply.
3. Job Finder results open from the address `https://www.careeronestop.org/Toolkit/Jobs/find-jobs-results.aspx` with two query keys, `keyword` and `location`. A city and state, a ZIP code and an empty keyword all returned results.
4. CareerOneStop's job postings come from NLx, the National Labor Exchange, which includes jobs posted on state job banks and by private employers.
5. The Veterans Job Matcher at `https://www.careeronestop.org/Toolkit/Jobs/match-veteran-jobs.aspx` asks for a military job and returns related civilian careers, with career information and links to job postings in the visitor's area.

**Sources, read 15 November 2026 at Tier 2 (orchestrator browser, Claude in Chrome, Dean's session). No CAPTCHA was presented or solved. No account was created:**
- https://www.careeronestop.org/Toolkit/Jobs/find-jobs.aspx , about 13:17 and 13:58 UTC. Claims 1 and 2.
- Results address, about 13:16 to 13:20 UTC: `keyword=logistics` with `location=54301` returned "92 jobs found"; `keyword=logistics` with `location=Green+Bay%2C+WI` returned "92 jobs found for logistics in Green Bay, WI". About 13:54 UTC: an empty `keyword` with `location=54211` returned "315 jobs found". Claim 3. Result counts are that moment's and are not app content.
- https://www.careeronestop.org/Toolkit/Jobs/match-veteran-jobs.aspx , about 13:24 UTC. Claim 5. Its branch choices were All branches, Air Force, Army, Coast Guard, Marines and Navy. No Space Force choice was shown, so the app's label says "military job" and names no code system.

**Tier 1, search retrieval the same day:** CareerOneStop's Job Finder help page states claim 4 and adds that a scam can still get posted. The Department of Labor's veterans page at dol.gov/veterans/findajob lists both tools.

**One failed request, recorded:** the first results request at 13:15 UTC, with the space written as `%20`, returned a Cloudflare 520 error. The same search with `+` succeeded a minute later. The app builds the address with `URLSearchParams`, which writes `+`.

**Vetting:** treated as TIER 1. The site runs on a .org domain under U.S. Department of Labor sponsorship, and a dol.gov page links both tools. No fee, no account requirement to read postings, no claims assistance.

**What the app does not say:** it does not call the listings vetted, verified or matched, and it promises no opening. CareerOneStop tags some employers "Federal Contractor" in results; the app does not mention that tag, and its meaning was not verified.

**Privacy check under `privacy-truth-to-implementation`:** the new link is an ordinary anchor. Opening it sends the role and area in the address to careeronestop.org from the member's browser, the same pattern as the existing LinkedIn and USAJOBS links. The existing sentence on that panel already states this: "Opening a search sends only the role and area shown here to that job site, not your resume or saved plan. Each site opens in a new tab and has its own privacy practices." No function, storage or telemetry changed.

**App change (wording staged for Dean's approval):**
- Career job search, prepared searches: new first link "Search CareerOneStop jobs (new tab)", followed by the note "CareerOneStop is sponsored by the U.S. Department of Labor. Its listings come from state job banks and employers through the National Labor Exchange, and you can read a posting without an account."
- Same panel: new link "Find civilian careers related to your military job: Veterans Job Matcher (new tab)" after the state job banks link.
- Two summaries now name CareerOneStop: "CareerOneStop, LinkedIn and state job banks open separately." and "...or open CareerOneStop, LinkedIn and USAJOBS searches. No automatic job matching."

IMPACT: SHIP - ACT | A2/A3 | Claude (chat session, at Dean's direction) | 2026-11-15 | revisit NONE
A1 population: All four may search civilian job listings; no eligibility is involved.   band: condition-triggered by a job search; no fixed separation milestone or day-offset.   excluded: The links establish no opening, hiring preference or match for any member.   timing: ACT AVAILABLE NOW
A2 act: "Open CareerOneStop's Job Finder from Career job search to read current postings for your role and area."
A3 surface(s): Career job search (prepared searches and the collapsed-panel summary).   token: NONE; direct official links.   sweep trigger: NONE
A4 cost: NOTHING
EXPIRES: NONE. Recheck if the results address stops returning results or CareerOneStop changes its account or sponsorship statement. The in-app listing feed stays off (`JOBS_LIVE = false`) until the Jobs API request is approved.

## V-2026-11-15-VBS-TALENT-NETWORK - FRONTLINE Cadre intake form, Veteran Bridge Solutions (verified 15 November 2026)

**Status:** CONFIRMED at Tier 2 for the description of the form and its privacy notice. Listed at Dean's direction: his chat order of 15 November 2026, 07:31 Central, says the app must stay free to veterans and still help Veteran Bridge Solutions find veterans for roles. Wording staged for Dean's approval on branch `claude/loop-03-vbs-talent-network-20261115`. Not released at the time of this entry.

**Claims:**
1. https://apply.veteranbridgesolutions.com/apply is titled "Join the FRONTLINE Cadre | Veteran Bridge Solutions" and is Veteran Bridge Solutions' candidate intake form.
2. The page says only the applicant's name, email and one career box are required, and that no resume is required.
3. The page says employers pay to find people and members never pay.
4. Submitting requires agreeing that Veteran Bridge Solutions may store the information provided.
5. The form's privacy notice, effective June 29, 2026, says VBS collects what the applicant enters; uses a third-party AI provider to help summarize and organize applications, with a person making every decision; shares information with a prospective employer once the applicant is a serious candidate for a specific role, and names the employer at that point; uses hosting, database, email and AI service providers; does not sell information or share it for advertising; and keeps the applicant in its talent community until removal is requested.

**Sources, read 15 November 2026 at 14:01 to 14:03 UTC at Tier 2 (orchestrator browser, Claude in Chrome, Dean's session). Nothing was typed into the form and nothing was submitted:**
- https://apply.veteranbridgesolutions.com/apply . Claims 1 to 4.
- https://apply.veteranbridgesolutions.com/privacy . Claim 5.

**Relationship and disclosure:** Veteran Bridge Solutions is the app owner's firm, and the app owner is the recruiter. The contact section already says "Dean is a recruiter with Veteran Bridge Solutions." The new note adds who pays and that the form sits on a separate VBS site.

**Vetting:** TIER 3, commercial. Listed at the owner's direction. The firm's registration and certification were not independently checked in this pass.

**One inconsistency on the VBS site, for Dean:** the intake page says the applicant's information is never sold or handed to anyone else. The privacy notice says it is shared with a prospective employer at the serious-candidate stage and with service providers. The app's note follows the privacy notice.

**Seam with `member-return-benchmarking`:** that skill lists "commercial lead generation" among things not to recommend. This link is a disclosed referral the member chooses to open, ordered by Dean on 15 November 2026. The app passes no data to the VBS site and sends no referrer. The skill's wording should be patched by force-mod to record that ruling; no registry change is made here.

**Privacy check under `privacy-truth-to-implementation`:** an ordinary anchor with `rel="noopener noreferrer"` and `referrerPolicy="no-referrer"`. No form value, saved plan or search term is attached. No function, storage or telemetry changed. The section's existing statement, "These fields are not saved with your plan", concerns the email fields and stays true.

**App change (wording staged for Dean's approval):**
- Recruiter contact section, opening sentence: "Dean is a recruiter with Veteran Bridge Solutions. Book a conversation, join the VBS talent network or introduce yourself by email. None of these guarantees a response, interview or job."
- New link after the booking line: "Join the FRONTLINE Cadre talent network".
- New note under it: "Veteran Bridge Solutions' own intake form, on a separate VBS site. It requires your name, email and one career area, and no resume. Employers pay VBS to fill roles; joining costs you nothing. Read the form's privacy notice before you submit: it covers storage, AI-assisted review and when VBS shares your information with an employer. Opens a new tab."
- The section appears in Career job search for any area, in Career, and in the Wisconsin guide, so the link is national.

IMPACT: SHIP - ACT | A2/A3 | Claude (chat session, at Dean's direction) | 2026-11-15 | revisit NONE
A1 population: All four may ask a recruiter about civilian roles; no eligibility is involved.   band: condition-triggered by a job search or career plan; no fixed separation milestone or day-offset.   excluded: Joining establishes no opening, interview, job or hiring preference.   timing: ACT AVAILABLE NOW
A2 act: "Open the FRONTLINE Cadre intake form to give Veteran Bridge Solutions your name, email and career areas."
A3 surface(s): recruiter contact section in Career job search, Career and the Wisconsin guide.   token: NONE; direct link.   sweep trigger: FIRED confusable-adjacent. The section now holds three ways to reach the recruiter with different consent: booking carries no recruiting permission, email needs the permission box, and the intake form takes consent on the VBS site. The note says the form is on a separate VBS site and points to its privacy notice.
A4 cost: NOTHING
EXPIRES: NONE. Recheck when the intake form or its privacy notice changes; the notice read here is effective June 29, 2026.

## V-2026-11-15-HIREVETS-MEDALLION - HIRE Vets Medallion Award recipient list, U.S. Department of Labor (verified 15 November 2026)

**Status:** CONFIRMED. The program description was read at Tier 1 and the recipient list at Tier 2. Wording staged for Dean's approval on branch `claude/loop-04-hire-vets-medallion-20261115`. Not released at the time of this entry.

**Claims:**
1. The HIRE Vets Medallion Award is run by the U.S. Department of Labor's Veterans' Employment and Training Service under the HIRE Vets Act of 2017, and it recognizes employer efforts to recruit, employ and retain veterans.
2. Employers apply for the award. Verification includes the applicant's self-attestation and a Department of Labor check for violations of veteran-related labor laws.
3. https://www.hirevets.gov/awardees_table is the official recipient list. It filters by award year and by state. Opened with no filter value it showed 2026 recipients, the first year the filter offers.
4. https://www.hirevets.gov/awardees_table?field_employer_state_value=51 opens the list filtered to Wisconsin. On the read below it showed 2026 selected and seven Wisconsin recipients.

**Sources, read 15 November 2026:**
- https://www.hirevets.gov/about . Tier 1 (WebFetch), about 14:35 UTC. The page gives its last update as January 28, 2026. Claims 1 and 2.
- https://www.hirevets.gov/awardees_table . Tier 2 (orchestrator browser, Claude in Chrome, Dean's session), 14:36 UTC. Claim 3. The form sends `created` for the award year and `field_employer_state_value` for the state. The year filter listed 2026 first with value 1; the state filter listed 56 values, with Wisconsin as value 51.
- https://www.hirevets.gov/awardees_table?field_employer_state_value=51 . Tier 2, 14:36 UTC. Claim 4.

**Recipients shown for Wisconsin, 2026, on that read (kept here as evidence; the app names none of them):** Salute Mission Critical, LLC (Franklin, Large, Gold); REDI Transports (Green Bay, Small, Platinum); U.S. Vet General Contracting, LLC (McFarland, Small, Gold); ITU AbsorbTech (New Berlin, Large, Gold); Vocational Rehabilitation Specialists Inc (River Falls, Medium, Gold); Sakom Services WI LLC (Shawano, Small, Platinum); Outdoor Services of the Coulee Region Inc., doing business as Outdoor Services, Inc. (West Salem, Small, Gold).

**Design choice:** the app links to the official list and names no recipient. This follows the Vets Ready entry (WI3-20261016-VETS-READY), which links to the state's list and names no employer. Naming a commercial employer inside the app is an inclusion decision for `s2-vetting` and Dean. A link to a federal list needs no such decision.

**Vetting:** TIER 1, .gov. The linked resource is a U.S. Department of Labor site.

**Link behavior, for maintenance:** the year filter uses position values, and value 1 was 2026 on this read. The app's links carry no year value and open on the list's own default. The Wisconsin link depends on state value 51.

**App change (wording staged for Dean's approval):**
- Career job search, after the Veterans Job Matcher link: "See employers with a HIRE Vets Medallion Award (new tab)", linking to https://www.hirevets.gov/awardees_table .
- Note under it: "The U.S. Department of Labor gives this award to employers for hiring and retaining veterans. Filter the official list by state and award year. Employers apply for it and attest to the information they submit, and an award does not establish a current opening or a hiring preference."
- Wisconsin guide, "Wisconsin employers to explore", new section after Vets Ready. Title: "HIRE Vets Medallion employers in Wisconsin". Body: "See Wisconsin employers that hold the U.S. Department of Labor's HIRE Vets Medallion Award for hiring and retaining veterans." Instructions: "The official list opens filtered to Wisconsin. Use its year filter to see other award years." Link: "See Wisconsin HIRE Vets Medallion recipients (new tab)". Note: "This federal award is separate from Wisconsin's Vets Ready recognition. Employers apply for it and attest to the information they submit, and the Department of Labor checks for violations of veteran-related labor laws. An award does not establish a current opening, job quality for every worker, hiring preference, or SkillBridge approval." Attribution: "Award program of the U.S. Department of Labor, Veterans' Employment and Training Service."

IMPACT: SHIP - ACT | A2/A3 | Claude (chat session, build loop) | 2026-11-15 | revisit NONE
A1 population: All four may use a public federal list to find employers; no eligibility is involved.   band: condition-triggered by a job search; no fixed separation milestone or day-offset.   excluded: The list establishes no opening, interview, job or hiring preference, and no SkillBridge approval.   timing: ACT AVAILABLE NOW
A2 act: "Open the Department of Labor's HIRE Vets Medallion recipient list, filter it to your state, and check each employer's current postings."
A3 surface(s): Career job search links; Wisconsin guide, employer section, after Vets Ready.   token: NONE; direct links.   sweep trigger: FIRED confusable-adjacent. Three kinds of employer listing now sit near each other in the Wisconsin guide: Vets Ready (state recognition), HIRE Vets Medallion (federal award) and VBS cohort companies (the app owner's firm). The new note says the federal award is separate from Vets Ready, and the cohort keeps its own heading. The state page's address contains "hirevets" and belongs to a different program from hirevets.gov.
A4 cost: NOTHING
EXPIRES: NONE for the links. Recheck each November, when the Department of Labor posts a new award year, and whenever the list's filter values change.

## V-2026-11-15-SKILLBRIDGE-FEED-AGE - Age notice on the hand-kept SkillBridge feed (15 November 2026)

**Status:** Product behavior with one link that was already verified. No new benefits or policy claim. Wording staged for Dean's approval on branch `claude/loop-06-skillbridge-feed-age-20261115`. Not released at the time of this entry.

**Finding:** the SkillBridge feed in `index.html` is kept by hand. Its newest batch is labeled "1-9 JUL 2026". On 15 November 2026 that batch was 129 days old, and Home still showed it under "LATEST BATCH" with entries marked new in July.

**Link used:** https://skillbridge.mil/locations , the SkillBridge program's opportunity search. Verified in WI2-20261016-SKILLBRIDGE-FINDER (root tier 2, 16 October 2026) and used again as a control search in this log on 15 November 2026.

**App change (wording staged for Dean's approval):**
- A batch older than 45 days, or one whose label carries no readable date, counts as old. The age is read from the last date in the batch label.
- Home, while the newest batch is old: the company teaser gives way to "The newest batch in our SkillBridge list covers <batch>. Search the official SkillBridge list for current openings.", the link "Search official SkillBridge opportunities (new tab)" and the button "See our dated list". While the batch is fresh, Home shows the teaser as before.
- Full feed, while the newest batch is old: a notice above the batches reads "The newest batch below covers <batch>, and openings change. Confirm any listing on the official SkillBridge list before you plan around it.", with the same link.
- No feed entry was added, removed or reworded.

IMPACT: SHIP - ACT | A2/A3 | Claude (chat session, build loop) | 2026-11-15 | revisit NONE
A1 population: SEPARATING (active component) and GUARD/RESERVE members weighing SkillBridge; eligibility and approval stay with the member's service.   band: condition-triggered by SkillBridge planning; no fixed day-offset.   excluded: The notice establishes no opening and no approval.   timing: ACT AVAILABLE NOW
A2 act: "Search the official SkillBridge list for a current opening before you plan around a company in the dated feed."
A3 surface(s): Home; Resources, SkillBridge feed.   token: NONE; direct link.   sweep trigger: NONE
A4 cost: A CLOSED WINDOW
EXPIRES: NONE. The notice appears and clears on its own as the newest batch ages or is refreshed.

## V-2026-11-15-VBS-OPEN-ROLES - Open roles page, Veteran Bridge Solutions (verified 15 November 2026)

**Status:** CONFIRMED at Tier 2 for the description of the page. Listed at Dean's direction: his first ask of 15 November 2026 named roles, and his loop order says the app must help Veteran Bridge Solutions find veterans for roles. Wording staged for Dean's approval on branch `claude/loop-07-vbs-open-roles-20261115`. Not released at the time of this entry.

**Claims:**
1. https://apply.veteranbridgesolutions.com/roles is titled "Open roles | The FRONTLINE Cadre" and is Veteran Bridge Solutions' own list of roles it is recruiting for, on the same site as the intake form.
2. On the read below the page listed one role: HVAC Service Technician, Level 3, with Wulf Brothers Inc. of Sturgeon Bay, covering Door and Kewaunee County, Wisconsin. The app names neither the role nor the client.
3. Each role offers "Apply for this role", and a Cadre member can raise a hand for it.

**Source, read 15 November 2026 at 15:54 UTC at Tier 2 (orchestrator browser, Claude in Chrome, Dean's session). Nothing was typed and nothing was submitted on this read:**
- https://apply.veteranbridgesolutions.com/roles . Claims 1 to 3.

**Relationship and disclosure:** Veteran Bridge Solutions is the app owner's firm, and the app owner is the recruiter. The section already says so, and the talent network note above the new link already says employers pay VBS to fill roles.

**Vetting:** TIER 3, commercial. Listed at the owner's direction.

**Not carried into the app:** the page also describes a $500 referral bonus. The app does not mention it.

**Seam with `member-return-benchmarking`:** same as V-2026-11-15-VBS-TALENT-NETWORK. A disclosed referral the member chooses to open; the app passes no data and sends no referrer. The force-mod patch to that skill still waits on Dean's confirmation.

**App change (wording staged for Dean's approval):**
- Recruiter contact section, opening sentence: "Dean is a recruiter with Veteran Bridge Solutions. Book a conversation, join the VBS talent network, see the roles VBS is filling or introduce yourself by email. None of these guarantees a response, interview or job."
- New link after the talent network note: "See open roles Veteran Bridge Solutions is filling".
- New note under it: "Veteran Bridge Solutions' own list of roles it is recruiting for, on the same separate VBS site. Roles change, and the list can be empty. Applying there does not guarantee an interview or a job. Opens a new tab."
- The section appears in Career job search for any area, in Career, and in the Wisconsin guide, so the link is national.

IMPACT: SHIP - ACT | A2/A3 | Claude (chat session, at Dean's direction) | 2026-11-15 | revisit NONE
A1 population: All four may read a recruiter's open roles; no eligibility is involved.   band: condition-triggered by a job search; no fixed separation milestone or day-offset.   excluded: The list establishes no interview, job or hiring preference, and it can be empty.   timing: ACT AVAILABLE NOW
A2 act: "Open Veteran Bridge Solutions' open roles page and read the roles it is recruiting for."
A3 surface(s): recruiter contact section in Career job search, Career and the Wisconsin guide.   token: NONE; direct link.   sweep trigger: FIRED confusable-adjacent. The section's email form has a field for the roles a member wants, and the new link shows the roles VBS is filling. The link has its own id and its note says whose list it is.
A4 cost: NOTHING
EXPIRES: NONE. Recheck when the roles page changes its layout or address.

## V-2026-11-15-VA-CLAIM-ONE-YEAR - One-year mark for a VA disability compensation claim (verified 15 November 2026)

**Status:** CONFIRMED for claims 1 to 3. s2-intel read the VA pages at Tier 1 and returned the regulation and statute from a mirror only, so the orchestrator read all three primary texts at Tier 2. Wording staged for Dean's approval on branch `claude/loop-08-reminder-gaps-20261115`. Not released at the time of this entry.

**Claims:**
1. For direct service connection, VA.gov says the effective date is the later of the date VA gets the claim or the date the illness or injury first arose, and that if VA gets the claim within 1 year of the day the veteran left active service, the effective date "can be as early as the day following separation."
2. 38 CFR 3.400(b)(2)(i) sets the day following separation from active service, or the date entitlement arose, if the claim is received within 1 year after separation from service; otherwise the date of receipt of claim or the date entitlement arose, whichever is later.
3. 38 U.S.C. 5110(b)(1) sets the day following the date of discharge or release if the application is received within one year from that date.
4. VA.gov describes the effective date as the day the veteran can start getting disability benefits.

**Sources, read 15 November 2026 at Tier 2 (orchestrator browser, Claude in Chrome, Dean's session):**
- https://www.va.gov/disability/effective-date/ . 16:12 UTC. The page gives "Last updated: September 22, 2026". Claims 1 and 4.
- https://www.ecfr.gov/current/title-38/section-3.400 . 16:12 UTC. eCFR stated it was up to date as of 11/12/2026. Claim 2.
- https://www.govinfo.gov/content/pkg/USCODE-2024-title38/html/USCODE-2024-title38-partIV-chap51-subchapII-sec5110.htm . 16:13 UTC. U.S. Code, 2024 edition. Claim 3. The House Law Revision Counsel page for the section did not load on two tries.

**Tier 1 work by s2-intel the same day:** VA.gov effective-date page, benefits.va.gov effective dates page (updated June 21, 2025), VA.gov intent-to-file page (updated September 22, 2026), VA Form 21-0966 page, VA.gov how-to-file page, and eCFR 38 CFR 3.155.

**Left out on purpose, with reasons:**
- Intent to file. 38 CFR 3.155(b) treats a complete claim as filed on the date the intent to file was received, if the claim arrives within 1 year of it. Read with 3.400(b)(2)(i), an intent to file inside the first year should keep the day-after-separation rule available. No VA page states that interaction, so it is UNVERIFIED as a plain statement and the reminder does not mention an intent to file.
- Guard and Reserve. The statute says "discharge or release" and the regulation says "continuous active service". No primary text read here applies the rule to a release from a period of Guard or Reserve active duty, so the reminder says it does not address those periods.
- Presumptive conditions and PACT Act claims. VA.gov words the presumptive rule differently, so the reminder limits itself to direct service connection.
- Dollar figures, retroactive-pay estimates and VA phone numbers.

**Gap this closes:** the app had no reminder between month 6 and month 12 after separation. The month 12 review arrives after the one-year mark.

**App change (wording staged for Dean's approval):** one reminder, `r-p10-claim`, current from day 270 to day 360 after the separation date and dark after that.
- Title: "VA Disability Claim: One-Year Mark Ahead"
- Brief: "If you have not filed a VA disability compensation claim, check the calendar. VA says that if it gets your claim within 1 year of the day you left active service, the effective date can be as early as the day following separation. This reminder does not establish eligibility or a rating."
- Steps: "If you already filed, this reminder needs no action"; "Find your separation date on your DD214 and mark its first anniversary"; "File VA Form 21-526EZ on VA.gov so VA receives it before that anniversary"; "Past the one-year mark, the effective date is generally the later of the date VA gets the claim or the date entitlement arose".
- Deadline line: "VA must receive the claim within 1 year of the day you left active service"
- Why: "VA describes the effective date as the day you can start getting disability benefits. VA states this rule for direct service connection. Presumptive conditions follow different rules, and this reminder does not address Guard or Reserve periods of service."
- Link: https://www.va.gov/disability/effective-date/

**Why a window and no month slot:** Home shows a month-based reminder from one month before its month to three months after. A month 9 reminder would have stayed on screen past the anniversary, still saying "ahead". The reminder has its own window, modeled on the BDD reminder, and goes dark five days before the anniversary.

IMPACT: SHIP - ACT | A2 | s2-intel draft, orchestrator Tier 2 confirmation | 2026-11-15 | revisit NONE
A1 population: ALREADY SEPARATED veterans of active service who have not filed a VA disability compensation claim.   band: Post-Separation, day 270 to day 360.   excluded: "This does not apply to veterans who have already filed a claim, and it does not address Guard or Reserve periods of service or presumptive conditions."   timing: ACT AVAILABLE NOW
A2 act: "File VA Form 21-526EZ on VA.gov so VA receives it before the first anniversary of the day you left active service."
A3 surface(s): reminders (Home actions, banner, next action, timed list).   token: NONE.   sweep trigger: FIRED confusable-adjacent. The app also carries the BDD filing window of 180 to 90 days before separation and VA dental's 180 days after it. This reminder names the one-year mark and its own form and says what it does not cover.
A4 cost: A LOST OR FORECLOSED ELECTION
EXPIRES: NONE. Recheck when the "Last updated" date on VA.gov's effective-date page changes.

## V-2026-11-15-HIREVETS-MEDALLION-NAMES - Naming the seven 2026 Wisconsin recipients (15 November 2026)

**Status:** Commander ruling. Dean ordered at 10:30 Central on 15 November 2026 that the app name the seven Wisconsin employers. This replaces the link-only design choice recorded in V-2026-11-15-HIREVETS-MEDALLION. Wording staged for his approval on branch `claude/loop-09-whats-new-verified-20261115`. Not released at the time of this entry.

**Source for the names:** https://www.hirevets.gov/awardees_table?field_employer_state_value=51 , read at Tier 2 at 14:36 UTC the same day. Names follow the Department of Labor rows. The city for row 3 is written "McFarland"; the list shows "Mcfarland".

**Vetting (s2-vetting, same day, web research): 5 CLEAR, 2 CLEAR WITH NOTE, 0 HOLD.** No closure, dissolution, fee to job seekers, pay-to-play model, fraud finding or identity mismatch was found for any of the seven. Limits: the Wisconsin DFI corporate search was not usable, so existence rests on company sites, federal registries and directories; the enforcement search was shallow for three of the seven.
1. Salute Mission Critical, LLC, Franklin, Gold: CLEAR.
2. REDI Transports, Green Bay, Platinum: CLEAR WITH NOTE. List the name only and add no description. A different entity, "REDI Transport Inc", also exists.
3. U.S. Vet General Contracting, LLC, McFarland, Gold: CLEAR.
4. ITU AbsorbTech, New Berlin, Gold: CLEAR WITH NOTE, for the record only. A third-party mirror of OSHA data shows a 2017 inspection at the company's Neenah facility with two other-than-serious citations. It is old, concerns another facility and changes nothing the app displays.
5. Vocational Rehabilitation Specialists Inc, River Falls, Gold: CLEAR. It operates in several states; River Falls is the city on the Department of Labor row.
6. Sakom Services WI LLC, Shawano, Platinum: CLEAR.
7. Outdoor Services of the Coulee Region Inc., doing business as Outdoor Services, Inc., West Salem, Gold: CLEAR.

**App change (wording staged for Dean's approval):** in the Wisconsin guide's HIRE Vets Medallion section, after the boundary note:
- Caption: "The Department of Labor's list showed these seven Wisconsin recipients for the 2026 award year when read on 15 NOV 2026. The official list is the source and can change."
- A list of seven lines, each as name, city and award level, for example "REDI Transports, Green Bay (Platinum)".
- No description of any business, no link to an employer's own site and no claim that any of them is hiring.

IMPACT: SHIP - ACT | A2/A3 | Claude (chat session, at Dean's direction) | 2026-11-15 | revisit 30 NOV 2027
A1 population: All four may read a public federal award list; no eligibility is involved.   band: condition-triggered by a job search in Wisconsin.   excluded: A name on the list establishes no opening, interview, job, hiring preference or SkillBridge approval.   timing: ACT AVAILABLE NOW
A2 act: "Check the current postings of any listed employer that fits you, and confirm the list on the Department of Labor's site."
A3 surface(s): Wisconsin guide, employer block, HIRE Vets Medallion section.   token: NONE.   sweep trigger: FIRED confusable-adjacent. Named award recipients now sit above the VBS cohort companies. The caption says who listed them and when, and the cohort keeps its own heading and its own disclosure.
A4 cost: NOTHING
EXPIRES: 30 NOV 2027, or when the Department of Labor posts the 2027 award year, whichever comes first. The names and the caption must be re-read then.

## V-2026-11-15-VERIFIED-STAMP - What the app's verified stamps mean, and a What's New entry (15 November 2026)

**Status:** Commander ruling. Dean ordered at 10:30 Central on 15 November 2026: add What's New and a verified stamp with a time. Wording staged for his approval on the same branch. Not released at the time of this entry.

**Finding:** `DATA_VERIFIED` reads "1 AUG 2026" in three places. Earlier entries in this log held it at 1 AUG on purpose, because each of them verified a few rules and never the whole dataset. Moving that date to today would claim a full review that has not happened.

**Change:**
- `DATA_VERIFIED` stays "1 AUG 2026". It is the date of the last full dataset review and moves only with one.
- New `DATA_LATEST_CHECK` is "15 NOV 2026, 16:13 UTC": the newest primary-source read recorded in this log, the govinfo.gov read in V-2026-11-15-VA-CLAIM-ONE-YEAR.
- Critical Windows intro: "Full data review 1 AUG 2026. Latest source check 15 NOV 2026, 16:13 UTC."
- Policy changes panel heading: "SOURCED · LATEST CHECK 15 NOV 2026". Its newest entry, the TAMP memo, was verified on that date.
- The claims-help directory footnote keeps "Last verified: 1 AUG 2026", because that directory was not re-read.
- `APP_VERSION` moves from v98 to v99 with a new first What's New entry dated 15 NOV 2026. The release check requires the two to match.

**Guard:** the content regression now fails when the newest dated entry in this log is newer than `DATA_LATEST_CHECK_DATE`, so the stamp cannot fall behind the log without a failing test.

**Open for Dean:** a full dataset review would let `DATA_VERIFIED` itself move. That is an S2 sweep of every figure and is not part of this change.

IMPACT: NOT A BENEFITS FINDING. This entry records what two of the app's own statements mean. No population, act or cost applies.

## V-2026-11-15-TRICARE-2027-COSTS - Calendar year 2027 TRICARE Prime and Select costs published (verified 15 November 2026)

**Status:** CONFIRMED for claims 1 to 6. No 2027 dollar figure was read or carried. Wording staged for Dean's approval on branch `claude/loop-10-tricare-2027-20261115`. Not released at the time of this entry.

**Lead:** J1 scan issue #226. s2-intel read only the public-inspection PDF through a summarizer and returned HOLD, so the orchestrator read the primary pages at Tier 2. Every figure in that summary stays a lead. None is cited here and none ships.

**Claims:**
1. The Department of Defense published the calendar year 2027 TRICARE Prime and TRICARE Select out-of-pocket expenses, and the 2027 rates are effective January 1, 2027.
2. TRICARE's Health Plan Costs page shows calendar year 2027 costs.
3. TRICARE Open Season runs Nov. 9 to Dec. 8, 2026, and changes made in it take effect Jan. 1, 2027.
4. Outside open season, a person can enroll in or change enrollment to a TRICARE Prime option or TRICARE Select only with a TRICARE Qualifying Life Event.
5. TRICARE gives its pharmacy costs for calendar years 2026 and 2027, and the copays this app shows match the two labeled tables on that page.
6. Federal Benefits Open Season runs November 9 to December 14, 2026.

**Sources, read 15 November 2026 at Tier 2 (orchestrator browser, Claude in Chrome, Dean's session). No CAPTCHA was presented or solved.**
- https://www.federalregister.gov/documents/2026/11/12/2026-23035/tricare-calendar-year-cy-2027-tricare-prime-and-tricare-select-out-of-pocket-expenses . 16:44 UTC. Federal Register document 2026-23035, 91 FR 72858, Office of the Secretary, Department of Defense. SUMMARY: "This notice provides the CY 2027 TRICARE Prime and TRICARE Select out-of-pocket expenses." DATES: "The CY 2027 rates contained in this notice are effective January 1, 2027." Claim 1. The page text held the summary, dates and contact sections. Its cost tables were not in the text read, and no figure was taken from it.
- https://www.tricare.mil/CompareCosts . 16:44 UTC. Page "Health Plan Costs", "Last Updated 11/5/2026": "The costs below are for calendar year 2027, unless noted." The page links 2026 and 2025 costs separately. Claim 2.
- https://www.tricare.mil/About/Changes/OpenSeason . 16:44 and 16:52 UTC. "Last Updated 11/13/2026". Claims 3 and 4. The same read confirmed again each sentence of the existing notice (V-2026-11-14-TRICARE-OPEN-SEASON): who it applies to, who it does not apply to, the no-action line, and milConnect or the regional contractor.
- https://newsroom.tricare.mil/News/TRICARE-News/Article/4642349/get-to-know-your-2027-tricare-health-plan-costs . 16:54 UTC. TRICARE Newsroom, Nov. 5, 2026. Second official publication for claims 1 and 3: health plan costs change starting Jan. 1, 2027, and open season begins Nov. 9 and ends Dec. 8.
- https://www.tricare.mil/Costs/PharmacyCosts . 16:52 UTC. "Last Updated 4/10/2026": "Costs are for calendar years 2026 and 2027." Claim 5.
- https://www.opm.gov/healthcare-insurance/open-season/ . 16:55 UTC. OPM gives Open Season as November 9 to December 14, 2026, ending at 11:59 pm Eastern Time on Monday, December 14, 2026 for FEDVIP and FSAFEDS. Claim 6, with the TRICARE Open Season page as the second source.

**Pharmacy page, a trap for the next reader:** the page holds three tables inside collapsed sections. Two carry a heading and a control: "Costs for all beneficiaries except medically retired sponsors and certain survivors" (home delivery $14, $44, $85; retail network $16, $48, $85; $0 for TRICARE Prime Remote) and "Costs for medically retired sponsors and certain survivors" (home delivery $0, $20, $49; retail network $10, $24, $50). Those match reminder `r-9-tri26`. A third collapsed block has no heading and no control, and it holds $13, $38, $76 for home delivery and $16, $43, $76 for retail. A plain text extraction returns that block first. A reader of the page cannot open it. No app figure changed.

**Sweep (successor and confusable-adjacent), executed in this cycle:**
- `index.html` and `netlify/functions/navigator.mjs` carry no TRICARE Prime or Select enrollment fee, deductible, cost-share or catastrophic cap, so this notice makes no app figure stale on 1 JAN 2027. Searched: every dollar figure near TRICARE, CHCBP, TRS, TRR, TYA, Prime or Select, and the phrases enrollment fee, catastrophic cap, annual deductible, cost-share and out-of-pocket.
- The three places with pharmacy copays (reminder `r-9-tri26`, the 1 JAN 2026 Policy Intel entry and notification `n34`) match TRICARE's labeled tables as read today.
- Reminder `r-9-tri26` carries "TRICARE 2026" in its title. Its copays hold through 2027 by TRICARE's own statement. The title is a wording call for Dean before 1 JAN 2027.
- The FEDVIP reminders (`r-1-fedvip`, `r-p1-fedvip`) name Federal Benefits Open Season by month only. OPM's dates agree with that. The app states one open season end date, Dec. 8, and no second date to confuse it with.

**Not carried, with reasons:**
- Every 2027 dollar figure. The app shows no Prime or Select cost today, and the Federal Register tables were not read. TRICARE's own page is linked.
- Federal Benefits Open Season as guidance. OPM now confirms the dates, which closes the open cross-check in V-2026-11-14-TRICARE-OPEN-SEASON. A FEDVIP notice needs its own assessment: eligibility was not read today, so the exclusion line cannot be written (A1c). Queued as its own cycle. That window closes December 14, 2026.
- Premiums for TRICARE Reserve Select, TRICARE Retired Reserve, TRICARE Young Adult and CHCBP. The notice covers Prime and Select.
- The secondary report of a date inconsistency inside the notice, noted on 14 November. The SUMMARY and DATES sections read today agree with each other and with TRICARE's pages. The rest of the notice was not read.

**App change (wording staged for Dean's approval):**
- Policy Intel, new first entry dated 12 NOV 2026, "TRICARE 2027: Prime and Select costs published": "DoD published calendar year 2027 out-of-pocket costs for TRICARE Prime and TRICARE Select, effective 1 JAN 2027. TRICARE's Health Plan Costs page lists them. TRICARE Open Season for 2027 coverage: 9 NOV to 8 DEC 2026. Outside that window, TRICARE allows enrollment in, or a change to, a Prime option or Select only after a Qualifying Life Event. TRICARE lists the pharmacy copays shown in this app for calendar years 2026 and 2027." Source link: https://www.tricare.mil/CompareCosts , labeled "TRICARE Health Plan Costs; Federal Register 91 FR 72858".
- Reminders, dated notice `tops-tricare-open-season-2026`: one added sentence, "DoD has published 2027 costs for TRICARE Prime and TRICARE Select, effective Jan. 1, 2027. TRICARE's Health Plan Costs page lists them.", and one added link, "2027 health plan costs on tricare.mil (new tab)". The act sentence, the no-action line and the exclusion line are unchanged. The notice still expires on its own after 8 DEC 2026.
- `DATA_LATEST_CHECK` moves from "15 NOV 2026, 16:13 UTC" to "15 NOV 2026, 16:55 UTC": the OPM read above is now the newest primary-source read recorded in this log.
- What's New and `APP_VERSION` are untouched.
- Tests: the content regression gains 9 assertions. One is the first coverage of the notice's date window: off on 8 NOV, on from 9 NOV through 8 DEC, off on 9 DEC.

IMPACT: SHIP - ACT | A2/A3 | orchestrator, Tier 2 | 2026-11-15 | revisit NONE
A1 population: ALREADY SEPARATED (retirees and others who have or are eligible for TRICARE Prime or Select), SPOUSE/FAMILY (family members who have or are eligible for Prime or Select).   band: condition-triggered calendar window; no separation band or day-offset.   excluded: This does not apply to active duty service members, or to people with TRICARE For Life, TRICARE Reserve Select, TRICARE Retired Reserve, or TRICARE Young Adult coverage.   timing: ACT AVAILABLE NOW through 8 December 2026.
A2 act: "If you have or are eligible for TRICARE Prime or TRICARE Select and want to enroll or change plans for 2027, sign in to milConnect or call your TRICARE regional contractor by Dec. 8, 2026."  This is the act shipped under V-2026-11-14-TRICARE-OPEN-SEASON. The new copy adds no instruction. It says 2027 costs exist and where TRICARE lists them.
A3 surface(s): reminders (dated notice above the list); 2026 POLICY INTEL card (`POLICY_CHANGES.map` appears once at this commit).   token: NONE   sweep trigger: FIRED - successor: calendar year 2027 costs follow 2026 costs on 1 JAN 2027. Confusable-adjacent: TRICARE Open Season ends Dec. 8 and Federal Benefits Open Season ends Dec. 14. Sweep executed and recorded above.
A4 cost: A CLOSED WINDOW
EXPIRES: 2026-12-08 for the notice sentence and link, which leave with the notice. 2027-11-30 for the Policy Intel entry: review when calendar year 2028 costs publish.

## V-2026-11-15-FEDVIP-OPEN-SEASON - Federal Benefits Open Season 2026 for FEDVIP dental and vision (verified 15 November 2026)

**Status:** CONFIRMED for claims 1 to 9. No premium or other dollar figure was read or carried. Wording staged for Dean's approval on branch `claude/loop-11-fedvip-open-season-20261115`. Not released at the time of this entry.

**How it was read:** s2-intel ran Tier 1 first. Its tool returns a model summary of each page, the BENEFEDS pages came back as a title only, and one TRICARE excerpt it returned is absent from the live page. Its report was used as leads. Every claim below rests on an orchestrator Tier 2 read of the live page.

**Claims:**
1. Federal Benefits Open Season runs November 9 to December 14, 2026 and ends at 11:59 pm Eastern Time on Monday, December 14, 2026 for FEDVIP.
2. Open season is the annual opportunity to enroll in, change or cancel a FEDVIP dental or vision plan, and coverage chosen in it is effective January 1.
3. Once a person is enrolled, coverage continues automatically each year.
4. Outside open season a person can enroll only when newly eligible or after a qualifying life event.
5. Retired uniformed service members and Retired Reserve members, including gray area reservists under age 60, are eligible for dental with their eligible family, and for vision if enrolled in a TRICARE health plan.
6. Family members of an active duty member are not eligible for dental and are eligible for vision if enrolled in a TRICARE health plan.
7. A National Guard or Reserve member enrolled in TRICARE Reserve Select is not eligible for dental and is eligible for vision, with eligible family, if enrolled in a TRICARE health plan.
8. An active duty uniformed service member, serving full time for more than 30 days, is not eligible for dental or vision.
9. BENEFEDS takes enrollments at BENEFEDS.gov, checks eligibility as the first enrollment step, treats dental and vision as separate enrollments, and gives 1-877-888-3337 as its phone number.

**Sources, read 15 November 2026 at Tier 2 (orchestrator browser, Claude in Chrome, Dean's session). No CAPTCHA was presented or solved.**
- https://www.opm.gov/healthcare-insurance/open-season/ . 16:55 UTC. Claim 1.
- https://www.tricare.mil/About/Changes/OpenSeason . 17:35 UTC. "Last Updated 11/13/2026". The page gives Federal Benefits Open Season as Nov. 9 to Dec. 14, 2026 with changes effective Jan. 1, 2027, and links it to benefeds.gov. Claims 1 and 2.
- https://www.benefeds.gov/ . 17:36 UTC. "Open season ends December 14, 2026." Claim 1.
- https://www.benefeds.gov/learn/fedvip/fedvip-enrollment . 17:37 UTC. Claims 2, 3, 4 and 9: "your coverage will automatically continue each year"; enrollment outside open season only if newly eligible or after a QLE; the enrollment steps begin with an eligibility check; dental and vision are enrolled separately.
- https://www.benefeds.gov/learn/fedvip/fedvip-eligibility-uniformed-services . 17:36 UTC. Claims 5 to 8. The page shows no date.
- https://www.benefeds.gov/contact . 17:37 UTC. Phone 1-877-888-FEDS (1-877-888-3337). Open season hours are Monday to Friday, 8 a.m. to 9 p.m. Eastern, and to midnight Eastern on the last day. Claim 9.

**Not carried, with reasons:**
- Survivors, Medal of Honor recipients, unremarried former spouses and the dental exceptions for retiree family members. The eligibility page gives each its own rule. The notice points to that page.
- The TTY and international numbers. The contact page's text order did not tie each number to its label with certainty.
- The retirement enrollment window in reminders `r-1-fedvip` and `r-p1-fedvip` (31 days before to 60 days after). It was not re-read at Tier 2 today and is unchanged. s2-intel's Tier 1 lead says a BENEFEDS FAQ states that window and also says retirement is not a qualifying life event. That lead needs a Tier 2 read before either reminder is touched.
- Premiums and plan comparisons.

**App change (wording staged for Dean's approval):** one disclosure in Reminders, `tops-fedvip-open-season-2026`, directly under the TRICARE Open Season notice. It is collapsed while the TRICARE notice shows and open once it stands alone. It leaves on its own at 11:59 pm Eastern on 14 DEC 2026, the same instant on every device.
- Summary line: "Federal Benefits Open Season (FEDVIP dental and vision): Nov. 9 to Dec. 14, 2026"
- "If you are eligible for FEDVIP dental or vision coverage and want to enroll or change plans for 2027, use BENEFEDS.gov by 11:59 p.m. Eastern on Dec. 14, 2026. If you cannot enroll online, call BENEFEDS at 1-877-888-3337. BENEFEDS checks your eligibility as the first step. Coverage chosen in open season takes effect Jan. 1, 2027."
- "If you are already enrolled, your coverage continues each year with no action. Dental and vision are separate enrollments."
- "BENEFEDS lists retired uniformed service members and Retired Reserve members, including gray area reservists under age 60, as eligible for dental and vision with their eligible family members. Vision requires enrollment in a TRICARE health plan."
- "Active duty family members, and National Guard or Reserve members enrolled in TRICARE Reserve Select, are eligible for vision only, while enrolled in a TRICARE health plan."
- "This does not apply to active duty service members, who are not eligible for FEDVIP dental or vision. Survivors and other groups have their own rules on the BENEFEDS eligibility page."
- "This window is separate from TRICARE Open Season (Nov. 9 to Dec. 8, 2026)."
- Links: "FEDVIP eligibility for uniformed services on BENEFEDS.gov (new tab)" and "Enroll or change plans on BENEFEDS.gov (new tab)".
- `DATA_LATEST_CHECK` moves to "15 NOV 2026, 17:37 UTC", the BENEFEDS reads above.

**Why the end is an instant:** OPM states the close in Eastern Time. A device-local date test would show the notice as open for up to five hours after the close in Hawaii. The helper compares against 05:00 UTC on 15 DEC 2026.

IMPACT: SHIP - ACT | A2/A3 | orchestrator, Tier 2, on s2-intel leads | 2026-11-15 | revisit NONE
A1 population: ALREADY SEPARATED (retired uniformed service members and Retired Reserve members, including gray area reservists), SPOUSE/FAMILY (eligible family members of those retirees; active duty family members for vision only), GUARD/RESERVE (members enrolled in TRICARE Reserve Select, for vision only).   band: condition-triggered calendar window; no separation band or day-offset.   excluded: This does not apply to active duty service members, who are not eligible for FEDVIP dental or vision.   timing: ACT AVAILABLE NOW through 11:59 pm Eastern on 14 December 2026.
A2 act: "If you are eligible for FEDVIP dental or vision coverage and want to enroll or change plans for 2027, use BENEFEDS.gov by 11:59 p.m. Eastern on Dec. 14, 2026, or call BENEFEDS at 1-877-888-3337 if you cannot enroll online."  Eligibility is determined at BENEFEDS, which the sentence names.
A3 surface(s): reminders (dated disclosure above the list, under the TRICARE notice).   token: NONE   sweep trigger: FIRED - confusable-adjacent: TRICARE Open Season ends Dec. 8 and this season ends Dec. 14; the retirement enrollment window in `r-1-fedvip` is a third FEDVIP date range. The notice names the TRICARE dates and says the two windows are separate. The retirement reminders are unchanged and carry their own labels.
A4 cost: A CLOSED WINDOW
EXPIRES: 2026-12-14, enforced in code at 05:00 UTC on 15 December 2026.

## V-2026-11-15-STATE-STARTING-POINTS - State veterans offices and state job banks, 55 states and territories (verified 15 November 2026)

**Status:** CONFIRMED as a statement about two federal lists: each link is the one the list gave on the read date, with three documented adjustments. Wording staged for Dean's approval on branch `claude/loop-12-state-starting-points-20261115`. Not released at the time of this entry.

**What is claimed:** the app rates no state office and no job bank. It says VA's directory lists this office and CareerOneStop lists this job bank, as read on 15 NOV 2026.

**Sources, read 15 November 2026 at Tier 2 (orchestrator browser, Claude in Chrome, Dean's session). No CAPTCHA was presented or solved.**
- VA's directory of state veterans affairs offices. https://www.va.gov/statedva.htm now redirects to https://discover.va.gov/external-resources/?_resource_type=state-veterans-affairs-office . 18:05 UTC. Page "External Resources", "Last updated September 4, 2026". It calls itself "A listing of VA approved resources outside the Department." Filter "State Veterans Affairs Office (55)". All 55 cards were read from the page's own markup at 100 items per page.
- CareerOneStop, "State job banks", https://www.careeronestop.org/Veterans/JobSearch/FindOpenings/state-job-banks.aspx . 18:11 UTC. 55 links, each labeled with a state or territory name.
- NH.gov, "State Government Agencies", https://www.nh.gov/government/state-government-agencies . 18:09 UTC. It lists "Department of Military Veterans Services" at https://www.nhveterans.nh.gov/ .

**Transcription proof:** the browser computed a SHA-256 over each list as the page held it. The edit script recomputed both from the data it writes and refuses to run on a mismatch.
- Office list, 54 lines "CODE|name|url" sorted by code, typographic apostrophes set to plain ones: `8a4d32fbb5d6db6736d4a1be5122ad922b86df5eeb07bebb9730d657a99a9c13`.
- Job bank list, 55 lines "Name|url" in page order: `d1f819dfa5678aff415531292275de54c0ec7c8add5f560e8bfc395c8bcc224e`.
- The list as shipped, 55 rows: `5c8cfbbf5b9040cc7d5107a1df62669ed125622e5be154e142dfec262b275d0d`. The content regression pins it.

**What the lists hold:**
- VA: 50 states, the District of Columbia, Guam, Puerto Rico and the Virgin Islands. The Virgin Islands have two office cards (St. Thomas and St. Croix) with one web address, carried as one row. VA lists no office for American Samoa or the Northern Mariana Islands.
- CareerOneStop: the same 54 plus the Northern Mariana Islands. It lists no job bank for American Samoa.
- The app carries 55 rows. The Northern Mariana Islands row has a job bank and no office, and the app says so.

**Adjustments to the listed links, with reasons:**
- New Hampshire office. VA's link, https://www.dmavs.nh.gov/ , returned DNS NXDOMAIN at 18:08 UTC, with and without "www". NH.gov's agency list gives https://www.nhveterans.nh.gov/ , which loaded at 18:10 UTC as "Department of Military Affairs and Veterans Services". The app links that address and tells the member where it came from.
- New Mexico office. VA's link, https://www.nmdvs.org/ , redirected to https://www.dvs.nm.gov/ at 18:10 UTC, titled "New Mexico Department of Veteran Services". The app links the .gov address.
- Colorado job bank. CareerOneStop's link, https://www.connectingcolorado.com/ , redirected to myservices.connectingcolorado.gov at 18:20 UTC. The page carries the Colorado Department of Labor and Employment's address. https://www.connectingcolorado.gov/ reaches the same page, and the app links it.

**Reachability on the read date:** all 109 addresses the app links responded. 104 answered a browser request sent from VA's page. That request is opaque: it shows the host responds and shows nothing about the page. The other five were opened directly and loaded: North Dakota's office site, New Hampshire's replacement address, New Mexico's and Colorado's .gov addresses, and Pennsylvania's job bank.

**Hosts outside .gov, and the vetting screen:** one office site (Florida, floridavets.org, which loaded as "Florida Department of Veterans' Affairs") and 25 job banks after the Colorado change. s2-vetting screened 27 hosts the same day. Its tool was refused by every one of them, so it worked from state pages and search: 13 CLEAR, 9 CLEAR WITH NOTE, 5 HOLD. The orchestrator then read all five HOLD rows at Tier 2, 18:20 to 18:26 UTC:
- Colorado: resolved by the .gov address above.
- Florida: floridajobs.org, FloridaCommerce's site, links www.employflorida.com. Employ Florida's own page names FloridaCommerce and CareerSource Florida.
- Kentucky: kcc.ky.gov links https://kyjobs.usnlx.com/jobs/ as "Kentucky Career Portal". That page's footer reads "2026 Commonwealth of Kentucky".
- Louisiana: louisiana.gov links louisianaworks.net/hire for unemployment claims, and laworks.net links it as HiRE.
- Virgin Islands: vidol.gov, the Virgin Islands Department of Labor, links www.vidolviews.org for job search.
No HOLD remains.

**Notes kept from s2-vetting:**
- New York's and Puerto Rico's sites are hosted by the National Labor Exchange, which the state workforce agencies' association runs with DirectEmployers.
- Georgia's portal is managed by the Technical College System of Georgia.
- The Northern Mariana Islands address may be an older one. s2-vetting reports vacancies at jobs.labor.cnmi.gov. That was not confirmed at Tier 2. The listed page loaded under the title "CNMI Department of Labor".
- Several portals are vendor-built. CareerOneStop's own term for all of them is "state job banks", which the app uses with CareerOneStop named as the source. s2-vetting suggests "job and workforce portal". That wording is Dean's call.

**Left out on purpose:** phone numbers and street addresses from VA's cards, county offices, and any statement about what a state office or job bank provides.

**Upkeep:** the weekly J4 link audit reads every address in `index.html`, so it will crawl these 109 as well. A re-read of either source page can be compared with the hashes above in one step. Recheck by 15 FEB 2027.

IMPACT: NOT A BENEFITS FINDING. This entry records resource links taken from two federal lists, and `member-impact` does not assess it. Under `member-return-benchmarking`, backlog row 8 moves from WATCH to ADOPT now that the links are read: the member job is finding the veterans office and the job bank for a destination state, it recurs with every move or job search, and it needs no data from the member.

## V-2026-11-15-SHARE-TEXT - Share text for the open season notices and state links (15 November 2026)

**Status:** No new finding. The share text restates facts already confirmed in this log. Wording staged for Dean's approval on branch `claude/loop-13-share-20261115`. Not released at the time of this entry.

**Order behind it:** Dean, 12:36 Central on 15 November 2026: "i want veterans to want to share it beacuse its so good".

**What a probe of the live build found first:**
- The app-wide share button sits under "MORE TOOLS & INTEL" on Home, about 4,400 pixels down a 5,000 pixel page.
- No deadline and no state's links could be shared on their own. Only the Wisconsin guide had its own share.
- The Vet Hub share button and three other handlers called the clipboard without checking for one. With no share sheet and no clipboard, the Vet Hub button threw an error and showed nothing.
- The app share handler still called a tracking hook, `window.__trackEvent`, which nothing in the app defines.

**Share text, each fact tied to its record:**
- TRICARE: "TRICARE Open Season closes Dec. 8, 2026. This page shows who it covers and how to change plans. Changes take effect Jan. 1, 2027." Dates and effect: V-2026-11-14-TRICARE-OPEN-SEASON, re-read under V-2026-11-15-TRICARE-2027-COSTS.
- FEDVIP: "Federal Benefits Open Season for FEDVIP dental and vision ends Dec. 14, 2026 at 11:59 p.m. Eastern. This page lists who is eligible and where to enroll." V-2026-11-15-FEDVIP-OPEN-SEASON.
- State: "{State} veterans office and job bank links are in Transition OPS. Office links come from VA's directory. Job banks come from CareerOneStop." V-2026-11-15-STATE-STARTING-POINTS.
- Northern Mariana Islands, which has no listed office: "The {State} job bank link is in Transition OPS. It comes from CareerOneStop, which the U.S. Department of Labor sponsors."

**Drafting:** pao-content drafted three options per slot under `brand-voice`. Its state text ships as drafted. The two deadline texts were adjusted: the year was added to each date, and "Active duty is excluded" was dropped, because a family member could read it as leaving out active duty families, who are covered. The shipped deadline texts carry no eligibility statement and no instruction. They point to the page.

**What a share sends:** the text above and one address. Deadline shares send https://transitionops.org/?tool=reminders . A state share sends https://transitionops.org/?tool=resources&view=state-help&area=national&state=XX , where XX is the code of the state the member chose, named on the button. Nothing the member typed is sent, and no request leaves the app when the button is pressed.

**The state value in the address:** a shared state link carries one `state` value, read once when the page opens. The app never writes a member's choice into the address. The linked value leaves the address when the member chooses a state for themselves, and when the member leaves State and local help. A choice is still held for the visit only and saved nowhere.

**What a first-time visitor sees on those links (probed on the built tree with empty storage):** the Reminders link opens Reminders with both notices and no sign-up step. The state link opens State and local help with that state chosen.

**Expiry:** each deadline share button lives inside its notice and leaves with it, on 8 DEC and 14 DEC 2026.

IMPACT: NOT A NEW FINDING. The acts are those already assessed in the three records named above. This entry adds no instruction to any of them.

## V-2026-11-15-FEDVIP-RETIREMENT-WINDOW - FEDVIP enrollment at uniformed service retirement, re-read against BENEFEDS (verified 15 November 2026)

**Status:** CONFIRMED for claims 1 to 7. No premium or other dollar figure was read or carried. Wording staged for Dean's approval on branch `claude/loop-16-fedvip-family-20261115`. Not released at the time of this entry.

**Why this read happened:** V-2026-11-15-FEDVIP-OPEN-SEASON left one lead open. s2-intel's Tier 1 pass reported a BENEFEDS statement that retirement is not a qualifying life event, next to reminders `r-1-fedvip` and `r-p1-fedvip`, which give a window around the retirement date. The lead needed a Tier 2 read before either reminder was touched.

**Claims:**
1. A retiring uniformed service member may enroll in FEDVIP between 31 days before the military retirement date and 60 days after it.
2. BENEFEDS treats that member as newly eligible. It states that retirement is not a qualifying life event.
3. A member who does not enroll in that period must wait for the next open season.
4. To prevent a gap in dental coverage, the member must enroll before the retirement date.
5. Retired uniformed service members and Retired Reserve members, including gray area reservists under age 60, are eligible for dental. They are eligible for vision when enrolled in a TRICARE health plan.
6. A family member who enrolled in FEDVIP vision while the sponsor was on active duty is no longer eligible as a primary enrollee when the sponsor retires. BENEFEDS must be notified, and that coverage is cancelled. The sponsor must then enroll as a retired uniformed service member and add the family member as a dependent.
7. For vision, BENEFEDS counts TRICARE Select, TRICARE Prime, TRICARE Reserve Select, TRICARE Retired Reserve, TRICARE For Life and the Uniformed Services Family Health Plan. It does not count TRICARE Young Adult, the Transitional Assistance Management Program, the Continued Health Care Benefit Program, or foreign military coverage.

**Sources, read 15 November 2026 at Tier 2 (orchestrator browser, Claude in Chrome, Dean's session). No CAPTCHA was presented or solved. No page shows a last-updated date. Each page is paraphrased here, with one short quotation.**
- https://www.benefeds.gov/learn/fedvip/fedvip-enrollment . 19:13 UTC. Claim 1. Under "Newly eligible", the page gives 60 days as the general rule and names one exception: retiring uniformed service members, who may enroll "between 31 days prior to their military retirement date and 60 days following." It also says enrollment outside open season needs new eligibility or a qualifying life event.
- https://www.benefeds.gov/learn/fedvip/fedvip-eligibility-uniformed-services . 19:14 UTC. Claim 5. The retired member row includes Retired Reserve members "under age 60 (gray area reservists)" who are not yet receiving retired pay. It answers yes for dental for the member and eligible family, and yes for vision when enrolled in a TRICARE health plan.
- https://www.benefeds.gov/learn/fedvip/fedvip-faqs . 19:15 and 19:18 UTC. Claims 1, 6 and 7. One answer repeats the period for a status change from active duty to retiree. Another answers an active duty family member with vision coverage: on the sponsor's retirement that person is "no longer eligible for FEDVIP as a primary enrollee", must notify BENEFEDS, and has the coverage inactivated; the sponsor must then enroll as a retired uniformed service member and add eligible family members as dependents. A third gives the two plan lists in claim 7.
- https://www.benefeds.gov/learn/fedvip/fedvip-qualifying-life-events . 19:17 UTC. Claims 1 to 4 and 6. Under the heading "QLEs do not include retirement", the page says a retiring or recently retired member is newly eligible, gives the same period, says a member who does not enroll in it must wait for the next open season, and says a member who wants no gap in dental coverage must enroll before the retirement date. It then states claim 6 a second time: the member or the family member must notify BENEFEDS, the family member's coverage is cancelled, and the sponsor must enroll and add the family member as a dependent.
- BENEFEDS's site and phone number, 1-877-888-3337, were confirmed at https://www.benefeds.gov/contact under V-2026-11-15-FEDVIP-OPEN-SEASON.

**What this settles:** every FEDVIP statement in `r-1-fedvip` matches BENEFEDS, and so does the open season sentence in `r-p1-fedvip`. The lead is closed. The app never called retirement a qualifying life event. The TRICARE sentences in `r-p1-fedvip` were not re-read in this pass and are unchanged.

**Not carried, with reasons:**
- Belated enrollment. The enrollment page says BENEFEDS can extend a deadline for up to three months on evidence of circumstances beyond the member's control. Its wording speaks of an employee. Whether it covers a retiring uniformed service member is not established, and the form was not opened. The reminders keep "HARD DEADLINE", which matches claim 3.
- Loss of other insurance by a member who is already retired. BENEFEDS calls it a qualifying life event with a window of 31 days before to 60 days after. The full list of qualifying life events was not read, so the act cannot be written yet.
- One sentence on the qualifying life events page gives an already-retired member who leaves private sector employment 60 days from that retirement to enroll. The FAQ ties that enrollment to a qualifying life event. The two do not read the same way, so neither is carried.
- Premiums and plan comparisons.

**App change (wording staged for Dean's approval):**
- `r-1-fedvip` gains two checklist lines after the vision line: "If a family member enrolled in FEDVIP vision while you were on active duty, their enrollment cannot continue after you retire" and "Notify BENEFEDS of your retirement, then enroll as a retired uniformed service member in this window and add them as a dependent".
- `r-p1-fedvip` gains one line: "If a family member held FEDVIP vision while you were on active duty, notify BENEFEDS of your retirement and enroll as a retired uniformed service member to add them as a dependent".
- `DATA_LATEST_CHECK` moves to "15 NOV 2026, 19:18 UTC", the last BENEFEDS read above.

IMPACT: SHIP - ACT | A2/A3 | orchestrator, Tier 2, closing an s2-intel lead | 2026-11-15 | revisit NONE
A1 population: SEPARATING (active component members who are retiring), SPOUSE/FAMILY (a family member who holds FEDVIP vision as a primary enrollee while the sponsor is on active duty).   band: 1 Month Out, and Post-Separation through day-offset T+60, where the enrollment period ends.   excluded: This does not apply to a family with no FEDVIP vision enrollment, or to a member who separates without retiring.   timing: ACT AVAILABLE NOW, from 31 days before the retirement date through 60 days after it.
A2 act: "If a family member enrolled in FEDVIP vision while you were on active duty, notify BENEFEDS of your retirement at BENEFEDS.gov or 1-877-888-3337, then enroll as a retired uniformed service member between 31 days before and 60 days after your retirement date and add your family member as a dependent."  Eligibility is determined at BENEFEDS, which the sentence names.
A3 surface(s): reminders (`r-1-fedvip` and `r-p1-fedvip`, which already carry the period, the site and the phone number).   token: NONE   sweep trigger: NONE - the period is the one both reminders already state for the same purpose.
A4 cost: A CLOSED WINDOW
EXPIRES: NONE

IMPACT: DECLINE / LOG ONLY | A2 | orchestrator, Tier 2 | 2026-11-15 | revisit NONE
A1 population: SPOUSE/FAMILY and GUARD/RESERVE members whose TRICARE coverage is one of the plans in claim 7.   band: condition-triggered; no separation band.   excluded: This does not apply to anyone enrolled in a counted TRICARE health plan.   timing: ACT AVAILABLE NOW
A2 act: NOTHING - context. Claim 7 lists which plans count. It names no step.
A3 surface(s): NONE   token: NONE   sweep trigger: NONE
A4 cost: NOTHING
EXPIRES: NONE

## V-2026-11-15-APP-SHARE-LINE - The line the app sends when a member shares Transition OPS (15 November 2026)

**Status:** No new finding. The line names four parts of the app and who built it. Wording staged for Dean's approval on branch `claude/loop-20-share-line-20261115`. Not released at the time of this entry.

**Order behind it:** Dean, 14:18 Central on 15 November 2026: "fix them all and merge." The app share line was on the fix list sent to him at 14:19.

**The line:** "A free transition app from a retired Army officer: VA disability math, benefit deadlines, state veterans office and job bank links, and resume tools."

**What it replaces:** a line that named VA Math, VA Pay, SkillBridge, state tax intel and personalized timelines, and closed with "Built by a veteran."

**Each part named, and where it lives in the build:**
- VA disability math: the VA rating calculator at `?tool=vamath`, and the `va-math/` page.
- Benefit deadlines: Reminders at `?tool=reminders`. Two dated notices are live today, under V-2026-11-14-TRICARE-OPEN-SEASON and V-2026-11-15-FEDVIP-OPEN-SEASON.
- State veterans office and job bank links: State and local help, under V-2026-11-15-STATE-STARTING-POINTS.
- Resume tools: the Resume Drafter in Career, `?tool=pathway`.

**Who built it:** Dean Nemecek, Lieutenant Colonel, U.S. Army, Retired.

**Drafting:** pao-content drafted the line under `brand-voice` during cycle 13 of the 15 November build loop. It ships as drafted.

**What a share sends:** the title "Transition OPS", the line above and https://transitionops.org . Nothing about the member is sent.

**Form:** 149 characters, plain characters only, no dollar figure.

IMPACT: NOT A NEW FINDING. The line describes the app. It adds no benefit claim, no date and no instruction for a member.

## V-2026-11-15-FMLA-MILITARY-SERVICE - Active military service counts toward FMLA and paid parental leave eligibility in federal civilian jobs (verified 15 November 2026)

**Status:** CONFIRMED for claims 1 to 9. Wording staged for Dean's approval on branch `claude/loop-23-fmla-military-service-20261115`. Not released at the time of this entry.

**Lead:** J1 scan issue #232. s2-intel rated the OPM rule PROBABLE at rung 1 on tool-relayed text, so the orchestrator read the primary pages at Tier 2.

**Claims:**
1. A federal civilian employee must have completed 12 months of qualifying service to be eligible for FMLA leave under title 5.
2. Service that qualifies as honorable active service in the Army, Navy, Air Force, Space Force or Marine Corps counts toward those 12 months. The amendment took effect on enactment, 22 December 2023 (Pub. L. 118-31, sec. 1114(a)).
3. Qualifying civilian service and qualifying military service may be combined. The 12 months need not be consecutive or recent.
4. OPM reads active service to include full-time National Guard duty and active duty performed by a member of the Reserves of the Army, Navy, Air Force or Marine Corps, using the title 10 definitions.
5. Active service in the Coast Guard or the commissioned corps of the Public Health Service counts in two cases only: when USERRA covers it, or when it was performed during an interruption in federal civilian service. Outside those cases this provision leaves it out.
6. Paid parental leave is substituted for unpaid FMLA leave, so an employee must meet FMLA eligibility to use it. It is up to 12 administrative workweeks per qualifying birth or placement, usable only in the 12 months after the birth or placement, and it requires a written agreement to work 12 weeks after the leave ends.
7. Employees on an intermittent schedule or on a temporary appointment not to exceed one year are excluded from title 5 FMLA eligibility.
8. Title I of the FMLA, administered by the Department of Labor, covers private sector employees and some federal employees, including those of the Postal Service, the Postal Regulatory Commission and the Government Accountability Office. Some other federal categories get FMLA under separate authorities, among them FAA, TSA, the Federal Reserve Board and certain Veterans Health Administration occupations.
9. OPM directs questions about coverage or eligibility to the employee's human resources office, and tells employees to consult their servicing HR office on the process for requesting paid parental leave.

**Sources, read 15 November 2026 at Tier 2 (orchestrator browser, Claude in Chrome, Dean's session). No CAPTCHA was presented or solved.**
- https://www.govinfo.gov/content/pkg/FR-2026-10-15/html/2026-21104.htm . About 23:25 UTC. Federal Register, 91 FR 65437 to 65441, FR Doc 2026-21104, Office of Personnel Management, 5 CFR Part 630, RIN 3206-AP18, "Family and Medical Leave Act", direct final rule published 15 October 2026. Read in full. It is effective 14 December 2026 unless OPM receives significant adverse comments by 16 November 2026, in which case OPM withdraws the affected provisions. The preamble describes the 2023 amendment as "The amended law, currently in effect". Claims 1 to 5. The rule adds paragraph (H) to 5 CFR 630.1201(b)(1)(ii) and three definitions to 630.1202.
- https://www.govinfo.gov/content/pkg/USCODE-2024-title5/html/USCODE-2024-title5-partIII-subpartE-chap63-subchapV-sec6381.htm . About 23:26 UTC. United States Code, 2024 Edition, 5 U.S.C. 6381. Paragraph (1)(B)(ii) credits service "which qualifies as honorable active service" in the five named services. The amendment note cites Pub. L. 118-31, sec. 1114(a), 22 December 2023. Claims 1 and 2, second primary source.
- https://www.opm.gov/policy-data-oversight/pay-leave/leave-administration/fact-sheets/family-and-medical-leave/ . Read in full about 23:29 UTC; nine statements confirmed again on the live page at 23:32 UTC. OPM fact sheet "Family and Medical Leave Act (FMLA) 12-Week Entitlement". The 12 months "do not need to be consecutive or recent". Claims 1, 2, 3, 5, 7, 8 and 9.
- https://www.opm.gov/policy-data-oversight/pay-leave/leave-administration/fact-sheets/paid-parental-leave/ . Read about 23:28 UTC through the Work Obligation section; six statements confirmed again on the live page at 23:33 UTC. OPM fact sheet "Paid Parental Leave": "up to 12 administrative workweeks" per qualifying birth or placement. Claims 6 and 9. The last five sections of the page were not read.

**Not read:**
- OPM memorandum CPM 2024-05 of 13 February 2024. The browser showed the PDF without readable text. The Federal Register preamble states OPM's position and names the memorandum, so no claim rests on the memorandum itself.
- The eCFR text of 5 CFR part 630 subpart L. The rule's amendments are not in force until 14 December 2026, and no claim rests on the current regulation text.
- uscode.house.gov returned "Page Not Found" for the address tried. The GPO edition above was read in its place.

**Effective dates:** the statute has applied since 22 December 2023. The rule that writes it into the regulations takes effect 14 December 2026 unless withdrawn. The app copy rests on the statute and on OPM's fact sheets, and states the rule only as published.

**Sweep (successor and confusable-adjacent), executed in this cycle:**
- `index.html` and `netlify/functions/navigator.mjs` hold no statement about FMLA, parental leave or a service requirement for federal leave, so nothing in the app is corrected by this finding.
- The app carries other "12-week" figures: paid fellowships in the SpouseWorks entry and a Hiring Our Heroes resource, a cloud training course and a resume example. The new entry names its 12 workweeks as paid parental leave in a federal civilian job.
- The app carries "within 12 months of" lines for program eligibility around separation. The new entry ties its two 12-month figures to service completed and to the birth or placement.

**Not carried, with reasons:**
- Any documentation step, such as presenting a DD214. No source read today names one, so the copy gives none.
- Paid parental leave detail beyond the three limits in claim 6. OPM's fact sheet is linked.
- The rule's effective date and comment deadline. Neither changes what a member does, and both would go stale within a month.
- Dual-status military technicians. Whether title 5 leave covers them was not read.

**App change (wording staged for Dean's approval):**
- Policy Intel, new second entry dated 15 OCT 2026, "Federal jobs: active service counts toward family leave". The full text is in the pull request.
- `DATA_LATEST_CHECK` moves from "15 NOV 2026, 19:18 UTC" to "15 NOV 2026, 23:33 UTC": the OPM read above is now the newest primary-source read recorded in this log.
- What's New and `APP_VERSION` are untouched.
- Tests: the content regression gains 6 assertions.

**Recheck:** on or after 14 December 2026, read the Federal Register for a withdrawal notice. The app copy holds either way, because it rests on the statute.

IMPACT: SHIP - ACT | A2/A3 | orchestrator, Tier 2 | 2026-11-15 | revisit NONE
A1 population: ALREADY SEPARATED, SEPARATING (active component) and GUARD/RESERVE, each only once employed in a federal civilian job covered by title 5 leave and holding qualifying active service.   band: condition-triggered by a federal civilian hire date; for a separating member it falls in Post-Separation with no fixed day-offset.   excluded: This does not apply to jobs outside the federal government; to Postal Service, Postal Regulatory Commission or Government Accountability Office jobs, which follow the Labor Department's FMLA rules; to federal employees on an intermittent schedule or a temporary appointment of one year or less; to FAA, TSA, Federal Reserve Board and certain Veterans Health Administration jobs under separate leave authorities; to Coast Guard or Public Health Service commissioned corps service outside the two narrower cases OPM names; or to a spouse's federal job on the strength of the member's service.   timing: ACT AVAILABLE NOW
A2 act: "Ask your agency's servicing human resources office to count your honorable active service toward the 12 months of service required when you invoke title 5 FMLA leave, and for a birth or a placement for adoption or foster care elect paid parental leave within the 12 months after it, under a written agreement to work 12 weeks afterward."
A3 surface(s): 2026 POLICY INTEL card (`POLICY_CHANGES`, second entry).   token: NONE   sweep trigger: FIRED - successor terms: the statute "amended" the service requirement and the rule "amends" 5 CFR part 630; no predecessor statement exists in the app. Confusable-adjacent: other 12-week and 12-month figures, handled as recorded in the sweep above.
A4 cost: MONEY
EXPIRES: NONE

## V-2026-11-17-SPOUSEWORKS-SCHOLARSHIP - MyCAA is now the SpouseWorks Scholarship, open at every rank (verified 17 November 2026)

**Status:** CONFIRMED for claims 1 to 4. Wording staged for Dean's approval on branch `claude/loop-24-spouseworks-scholarship-20261116`. Not released at the time of this entry.

**Lead:** Dean asked on 16 November to add the SpouseWorks page on Military OneSource. Reading it showed the app's MyCAA card was out of date.

**Claims:**
1. The scholarship formerly called My Career Advancement Account (MyCAA) is now the SpouseWorks Scholarship, part of the War Department's SpouseWorks program (formerly SECO).
2. It provides up to $4,000 toward a license, certification, associate degree, or continuing education needed to keep a license or certification.
3. It is open to eligible spouses regardless of the service member's rank or pay grade. The app said spouses of E-1 to E-9, W-1 to W-3 and O-1 to O-3 only.
4. Coast Guard spouses are now included (SpouseWorks article). The Military OneSource page lists five services and names Title 10 orders for Guard and Reserve; the app keeps its Title 10 line and links the program, whose fact sheet governs.

**Sources, read 17 November 2026 between about 12:05 and 12:15 UTC at Tier 2 (orchestrator browser, Claude in Chrome, Dean's session). No CAPTCHA was presented or solved.**
- https://www.militaryonesource.mil/resources/network/spouseworks/ . Military OneSource, "SpouseWorks". Claims 1, 2 and 3; the Military Spouse Employer Partnership counts more than 1,000 employer partners.
- https://spouseworks.militaryonesource.mil/portal/article/spouseworks-scholarship . SpouseWorks, "SpouseWorks Scholarship". Claims 1 to 4; it says the scholarship is open regardless of rank or pay grade.
- https://mycaa.militaryonesource.mil/mycaa/ . The app's apply link. It now serves the renamed program and says the MyCAA name is being retired. The link stays.
- https://www.militaryonesource.mil/benefits/spouseworks-career-education/ . The app's coaching link. Live; unchanged.

**Not read:** the SpouseWorks Scholarship fact sheet and flowchart. The app's "complete within 3 years" line was not re-verified and is unchanged.

**Sweep (successor), executed in this cycle:** `index.html` named MyCAA in four places: the spouse card heading, body and button, the Home spouse-resources line and a spouse tip. All four now use the current name with "formerly MyCAA". The rank line was the only eligibility statement. `netlify/functions/navigator.mjs` does not mention MyCAA.

**App change (wording staged for Dean's approval):** the edits above, plus one resource card, "SpouseWorks Jobs and Employer Partners", linking the page Dean named. `DATA_LATEST_CHECK` moves to "17 NOV 2026, 12:15 UTC". What's New and `APP_VERSION` are untouched. The content regression gains 5 assertions.

IMPACT: SHIP - ACT | A2/A4 | orchestrator, Tier 2 | 2026-11-17 | revisit NONE
A1 population: SPOUSE/FAMILY of SEPARATING (active component) and GUARD/RESERVE members.   band: 18 Months Out through 1 Month Out; condition-triggered by the member's service status.   excluded: This does not apply to spouses of members who have already separated.   timing: ACT AVAILABLE NOW
A2 act: "Apply for the SpouseWorks Scholarship (formerly MyCAA) at mycaa.militaryonesource.mil, whatever your service member's rank, for up to $4,000 toward a license, certification or associate degree."
A3 surface(s): Spouse resources card and Home spouse-resources line.   token: NONE   sweep trigger: FIRED - successor terms: "formerly MyCAA", "formerly SECO"
A4 cost: MONEY. A spouse of an E-7 or above, a W-4 or above, or an O-4 or above read the app's old rank line and would conclude they could not apply for up to $4,000.
EXPIRES: NONE

## V-2026-11-17-FREE-EVENT-TICKETS - Free event tickets and events for military families: Vet Tix, USO, Wounded Warrior Project (verified 17 November 2026)

**Status:** CONFIRMED for claims 1 to 4. Wording staged for Dean's approval on branch `claude/loop-25-free-events-20261117`. Not released at the time of this entry.

**Lead:** Dean shared an Act Now Education graphic listing seven ticket programs on 16 November. s2-vetting assessed all seven at Tier 1 the same day: three APPROVE WITH CONDITIONS, four HOLD (Gameday for Heroes, Operation Care and Comfort, Welcome Home Troops, UMPS CARE Blue Crew). Only the three cleared programs were read at Tier 2 and only they ship.

**Claims:**
1. Vet Tix offers ticket-requesting accounts to those currently serving, honorably discharged veterans and retirees, severely wounded veterans with a Purple Heart, Gold Star primary next of kin of someone killed in action, and surviving spouses of service members with a service-connected death.
2. USO Wisconsin's Tickets for Troops says the USO offers free tickets to cultural, musical, theatrical and sporting events for military personnel and their families. The page names no request process. The USO's center locator lists more than 260 locations.
3. Wounded Warrior Project registration is open to veterans who served on or after 11 September 2001, active-duty members, members preparing to transition, eligible Guard and Reserve members, and family, support persons and caregivers. A visible or combat injury is not required. Registration connects members to no-cost programs, including local social events, sports outings and peer support groups.
4. None of the three is a government benefit. Each is a private nonprofit program with its own rules.

**Sources, read 17 November 2026 between about 12:30 and 12:50 UTC at Tier 2 (orchestrator browser, Claude in Chrome, Dean's session). No CAPTCHA was presented or solved.**
- https://www.vettix.org/signup_start.php . Claim 1 (the account categories).
- https://wi.uso.org/programs/tickets-for-troops . Claim 2.
- https://www.uso.org/locations . Claim 2 (the center locator).
- https://www.woundedwarriorproject.org/programs/wwp-registration . Claim 3.

**Not carried, with reasons:** Vet Tix's verification method, lottery and delivery fee were reported by s2-vetting at Tier 1 and not read at Tier 2; the card tells members to check Vet Tix for verification steps and any fee. Nonprofit status was not checked against IRS records; all three are long-established national organizations, and the four HOLD programs stay out until that check and a Tier 2 read.

**App change (wording staged for Dean's approval):** a new resource directory category, FREE EVENTS & TICKETS, with three entries. What's New and `APP_VERSION` are untouched.

IMPACT: SHIP - ACT | A2/A3 | orchestrator, Tier 2 | 2026-11-17 | revisit NONE
A1 population: SEPARATING (active component), GUARD/RESERVE, SPOUSE/FAMILY and ALREADY SEPARATED, per each program's own eligibility.   band: all bands; condition-triggered by the member's status.   excluded: This does not apply to veterans who served before 11 September 2001 for the Wounded Warrior Project entry, or to veterans and retirees for the USO entry.   timing: ACT AVAILABLE NOW
A2 act: "Create a Vet Tix account, contact your nearest USO center about Tickets for Troops, or register with Wounded Warrior Project, according to the eligibility each program states."
A3 surface(s): Resource directory, new category FREE EVENTS & TICKETS.   token: NONE   sweep trigger: NONE
A4 cost: MONEY. The cost is the price of tickets a family would otherwise buy. No source states a dollar figure, so none is given.
EXPIRES: NONE

## V-2026-11-17-SPOUSEWORKS-FUNDING-WINDOW - SpouseWorks Scholarship funding is requested per course, from 60 days before it starts (verified 17 November 2026)

**Status:** CONFIRMED. Wording staged for Dean's approval on branch `claude/loop-25-free-events-20261117`.

**Claims:** a spouse may request funding starting 60 days before a class begins and up to the day before it starts, and must submit a new financial assistance request for each course or program.

**Sources, read 17 November 2026 about 12:40 UTC at Tier 2 (browser PDF viewer):**
- https://download.militaryonesource.mil/spouseworks/spouseworks-scholarship-flowchart.pdf . "7 Steps for MilSpouses to Secure a SpouseWorks Scholarship". The claims above.
- https://download.militaryonesource.mil/spouseworks/spouseworks-scholarship-factsheet.pdf . Fact sheet, July 2026. It names no completion time limit.

**App change:** the card line "Must complete within 3 years of start date", left unverified by V-2026-11-17-SPOUSEWORKS-SCHOLARSHIP, is replaced with the funding window above. Neither current source states a three-year limit.

IMPACT: SHIP - ACT | A2/A4 | orchestrator, Tier 2 | 2026-11-17 | revisit NONE
A1 population: SPOUSE/FAMILY of SEPARATING (active component) and GUARD/RESERVE members.   band: condition-triggered by a course start date.   excluded: This does not apply to spouses of members who have already separated.   timing: ACT AVAILABLE NOW
A2 act: "Request SpouseWorks Scholarship funding for each course in your SpouseWorks Scholarship account between 60 days before the course starts and the day before it starts."
A3 surface(s): Spouse resources card.   token: NONE   sweep trigger: NONE
A4 cost: MONEY. A request made on or after the start date falls outside the window the flowchart states.
EXPIRES: NONE

## V-2026-11-17-DOLE-OUTREACH-GRANT - Dole State and Tribal Outreach Grant Program proposed rule (read 17 November 2026)

**Status:** CONFIRMED as described. No app change.

**Source:** https://www.federalregister.gov/documents/2026/11/16/2026-23220/dole-state-and-tribal-outreach-grant-program . Read about 12:50 UTC at Tier 2. VA proposes regulations, RIN 2900-AS68, for grants to eligible organizations that inform veterans and families about benefits and help them apply. Comments close 16 December 2026.

IMPACT: DECLINE / LOG ONLY | A2 | orchestrator, Tier 2 | 2026-11-17 | revisit NONE
A1 population: none directly; the grantees are organizations.   band: none.   excluded: This does not apply to individual members.   timing: none; the rule creates no member act
A2 act: NOTHING - context. A member has nothing to file or elect under a proposed grant rule.
A3 surface(s): NONE   token: NONE   sweep trigger: NONE
A4 cost: NOTHING
EXPIRES: 16 December 2026, the comment deadline

## V-2026-11-17-TICKET-PROGRAMS-HOLD-REVIEW - Tier 2 review of the four ticket programs held on 16 November (read 17 November 2026)

**Status:** Operation Care and Comfort CONFIRMED and staged for Dean's approval on branch `claude/loop-27-occ-tickets-20261117`. Gameday for Heroes, Welcome Home Troops and UMPS CARE Blue Crew declined.

**Sources, read 17 November 2026 between about 13:20 and 13:40 UTC at Tier 2 (orchestrator browser, Claude in Chrome, Dean's session). welcomehometroops.org showed an automatic connection check that cleared on its own; no CAPTCHA was presented or solved.**
- https://occ-usa.org/tickets-for-troops-program/ . Free tickets since 2004 with no service fees or mailing costs; sign-up for active duty, reservists, veterans, retirees and Gold Star families located in California; most tickets are Northern California events and are often last minute; requests follow Facebook posts. The page footer gives Tax ID 27-3116300.
- https://apps.irs.gov/app/eos/ . IRS Tax Exempt Organization Search, EIN 27-3116300: Operation Care and Comfort, Fairfield, California, listed in Pub 78 data.
- https://gamedayforheroes.org/military-applications . The application reads "coming soon". Eligibility lists active duty, wounded veterans, retirees and distinguished veterans. Members without a .mil address are told to email a DD214, ID card or orders to a general inbox. The featured events are Auburn football gamedays.
- https://welcomehometroops.org/upcoming-events/ . The featured event is the 15 March 2026 NASCAR tailgate, with a 15 March request deadline, eight months past. Requests ask for a military ID or DD214.
- https://umpscare.com/programs/blue-crew-tickets-2/ . Blue Crew tickets go to listed partner agencies. No individual or family request path is described.

**Dispositions:**
- Operation Care and Comfort: SHIP, California only.
- Gameday for Heroes: DECLINE. The application is not open, events are regional, and the app should not send members to email discharge papers to a general inbox. Revisit when the application opens.
- Welcome Home Troops: DECLINE. The event page is stale. Revisit when it posts a 2027 event.
- UMPS CARE Blue Crew: DECLINE. No path for a family to request tickets.

IMPACT: SHIP - ACT | A1/A2 | orchestrator, Tier 2 | 2026-11-17 | revisit NONE
A1 population: SEPARATING (active component), GUARD/RESERVE and ALREADY SEPARATED, located in California.   band: all bands.   excluded: This does not apply to anyone located outside California.   timing: ACT AVAILABLE NOW
A2 act: "If you are located in California, submit Operation Care and Comfort's ticket sign-up form and follow its Facebook page for ticket postings."
A3 surface(s): Resource directory, FREE EVENTS & TICKETS.   token: NONE   sweep trigger: NONE
A4 cost: MONEY. No source states a figure.
EXPIRES: NONE

## VBS-20261125-ROLE-INQUIRIES - Owner-provided SkillBridge role inquiries

Status: **OWNER-REPORTED**, scoped to the details Dean supplied in the Transition OPS conversation on25 November2026. This is not an official program-authorization or member-eligibility finding. Staged for review; publication is separate.

Source: Dean's25 November2026 messages requesting Johnsonville, Kriete and Air Tech roles, supplying the titles/shifts below and confirming the Johnsonville roles are open now. Runtime narrows the latter to "Accepting inquiries - confirmed by VBS". Air Tech training/pay terms below were separately supplied by Dean as prospective hire terms. No private planning document, portal preview token or contact is linked in runtime.

- Johnsonville: Maintenance Team Lead,2nd shift Monday-Friday2:00p.m.-10:30p.m.; Electro-Mechanical Technician,2nd shift Monday-Friday1:00p.m.-9:30p.m.; Electro-Mechanical Technician,3rd shift Monday-Friday9:00p.m.-5:30a.m. Dean subsequently confirmed Sheboygan, WI specifically for all three Johnsonville roles. Runtime uses Sheboygan, Wisconsin; it does not substitute Sheboygan Falls from a similarly titled public posting. Exact plant and posting identity remain unestablished. Runtime calls the hours a schedule shared by VBS and asks the member to confirm fellowship hours. No Johnsonville pay is shown because premium/post-program meaning is unresolved.
- Kriete Truck Centers: Heavy Duty Diesel Technician and Parts Counterperson. These are inquiry roles; location, dates and current availability need confirmation. The historic organization note in WI5-20261115-SKILLBRIDGE-AUTHORIZED remains separately dated and unchanged.
- Air Tech Heating, Inc., Fond du Lac: Residential New Construction Installer (SkillBridge Fellow) and Commercial Installer (SkillBridge Fellow), planned/confirm availability. Dean supplied12-week training targets toward Air Tech RNC Installer I and Commercial Installer I sign-off. Runtime makes sign-off subject to Air Tech assessment. Dean supplied residential prospective hire pay of$20/hour starting and$25/hour at Level2; commercial$20-$25/hour starting. Runtime explicitly attributes these to VBS and labels them pay **if hired after SkillBridge**, with employer confirmation of hiring/progression/pay terms. No fellowship wages, guaranteed completion/certification/promotion/hire are claimed. The unresolved Air Tech approved-organization name match remains held.

All roles share a details-updated date of2026-11-25. The product changes availability text to confirmation-needed after30days, or for invalid/future dates. This is a listing-review convention, not program policy. The primary action remains a one-time inquiry, never Apply or an approved-placement promise. Existing reviewed email/Calendly controls are reused with exact employer, role, shift, status and date; no automatic submission, enrolment, saved-work replacement or recurring recruiting consent. WMC and TTX remain in the existing five-company explorer.

Evidence/limits: source boundary and role facts recorded in the task's owner-facts-and-boundaries.md; local synthetic tests cover the scoped contact handoff and unchanged saved work. No new government source read or role availability API was performed. This entry does not resolve missing program approval, exact plant, Kriete location, capacity, exact official postings or member eligibility. Reconfirm with Dean/employer before representing any role as an approved placement.

## VBS-20261127-OPPORTUNITIES - Employment listings and direct handoff

Status: **PUBLIC-PAGE OBSERVED**, by the parent agent in the authorized browser on November 27, 2026, at https://www.veteranbridgesolutions.com/opportunities. Dean directed "connect them" after verifying the seven roles on that page. This entry supersedes the never-published role-inquiry implementation described in VBS-20261125-ROLE-INQUIRIES; the earlier owner statements remain historical evidence, not current runtime claims.

The VBS page lists seven employment roles, with a November 25, 2026 listing date: Johnsonville Maintenance Team Lead (second shift), Electro-Mechanical Technician (second shift) and Electro-Mechanical Technician (third shift), all Sheboygan, Wisconsin; Kriete Truck Centers Heavy Duty Diesel Technician and Parts Counterperson, location/schedule to confirm; Air Tech Heating, Inc. Residential New Construction Installer and Commercial Installer, Fond du Lac, Wisconsin, schedule to confirm. Johnsonville cards retain only the public shift and Monday-Friday schedule; exact hours, pay and future training targets are not shown in this module.

The same public page describes SkillBridge pathways as in development. These employment postings do not establish currently available fellowship slots, official program approval, participant eligibility or a guaranteed hire. Runtime states that distinction and uses "Listed on VBS" with the listing date. After 30 days, or for invalid/future dates, the label becomes "Check current availability on VBS". This is a local display convention, not automatic monitoring or government policy.

All seven controls lead to the same verified opportunities page. Its role details are modal buttons; no individual-role permalink was verified. Runtime uses the list-aware label "Find this role on VBS (new tab)" and tells members to search by role or choose the employer. No member fields, resume, tracking query or invented anchor are added to the outbound URL. Opening the external site is a member action; destination handling is governed by that site.

The unpublished role-specific email forms are removed. Published generic contact review/consent behavior and the FRONTLINE Cadre intake URL remain unchanged; the generic open-roles link now points to the verified opportunities page and accurately names the destination. All five existing cohort employers and their separately dated source notes remain intact.

Evidence: parent public-browser and actual Claude design review are recorded in intel/improvement-reviews/2026-11-27-vbs-opportunities-handoff.md in the working root; independent review is recorded beside it. Local frozen candidate checks and portable patch are in scratchpad/vbs-opportunities-20261127/release-packet in that root. These records do not establish retention, conversion, manual screen-reader acceptance or publication of this candidate.

## V-2026-12-21-VA-RATES-2027 - Official 2027 VA disability compensation rates, effective 1 December 2026 (verified 21 December 2026)

**Status:** CONFIRMED. Supersedes the hold in V-2026-11-14-VA-RATES-2027-HOLD. Staged for Dean's approval on branch `claude/loop-28-va-rates-2027-20261221`. Not released at the time of this entry.

**Lead:** Dean's 14 November order to recheck the VA 2027 rates before 1 December. The scheduled check fired 30 November in a session that was idle; it ran on 21 December.

**Claims:**
1. VA's veteran compensation rate page labels its tables 2027, effective 1 December 2026, and was last updated 17 December 2026.
2. The 122 runtime cells match that page exactly: the 10% and 20% flat rates ($186.92 and $369.50), 96 base cells for 30% to 100% across 12 dependent configurations, and 8 cells each for an additional child under 18, an additional child in a qualifying school program, and a spouse receiving Aid and Attendance.
3. The adjustment is 3.6%. Each 2027 cell divided by its 2026 cell rounds to 1.036 for the flat rates, and VA's page says the law requires matching the Social Security adjustment. SSA's 3.6% announcement was read at Tier 1 on 25 October 2026 (intel/va-rates-2027-staging-20261025/README.md).
4. Authority: the Veterans' Compensation Cost-of-Living Adjustment Act of 2026, H.R. 8552, signed 23 November 2026 per the White House statement of that date.

**Sources:**
- https://www.va.gov/disability/compensation-rates/veteran-rates/ . Read 21 December 2026 about 15:20 to 15:35 UTC at Tier 2 (orchestrator browser, Claude in Chrome, Dean's session). Claims 1 and 2. The cells live inside web components, so they were read from the rendered component tree. No CAPTCHA.
- https://www.whitehouse.gov/briefings-statements/2026/11/congressional-bills-h-r-1550-h-r-4930-and-h-r-8552-signed-into-law/ . Search result text, Tier 1. Claim 4.

**Cell check, done twice:**
- Transcription to page: all 122 cells were transcribed to a working file. A SHA-256 over the 122 values in a fixed order matched the same hash computed inside the live page: `a8f9108e8ddd94425b18ff2436b2c39ae79597d591aa4e4c25fd59319e43839f`.
- App to transcription: the new rate object was read back out of `index.html` and compared cell by cell: 122 checked, 0 mismatches.
- VA's own two worked examples run through the app's estimator: 30% with a spouse returns $640.36, and 70% with a spouse, three children under 18 and a spouse on Aid and Attendance returns $2,452.55. Both match the page.
- The 1.036 scenario CSV was not used.

**Rounding and eligibility:** the dependent additions keep whole-dollar amounts below 100% and cents at 100%, as in 2026. No eligibility rule changed on the page. Special Monthly Compensation stays out of the estimator.

**Sweep, executed:** `index.html` named the 2026 table in five places: the estimator comment, the rate object and its five references, the benefit card line ("2026 rates run ~$180/mo ... $3,900+/mo"), the estimator header ("2026 rates, 2.8% COLA, Effective 1 DEC 2025") and the footnote ("through 30 NOV 2026"). `netlify/functions/navigator.mjs` named the 2026 COLA twice. All now state 2027. The footnote gives the effective date only, since the page states no end date.

IMPACT: SHIP - ACT | A4 | orchestrator, Tier 2 | 2026-12-21 | revisit NONE
A1 population: SEPARATING (active component), GUARD/RESERVE and ALREADY SEPARATED members estimating disability compensation, and SPOUSE/FAMILY through dependent rates.   band: 6 Months Out through Post-Separation; condition-triggered by a rating.   excluded: This does not apply to Special Monthly Compensation, which the estimator does not cover.   timing: ACT AVAILABLE NOW
A2 act: "Use the VA pay estimator with the 2027 rates, effective 1 December 2026, and confirm your amount on VA's compensation rate tables at va.gov."
A3 surface(s): VA pay estimator, Benefits card, Navigator corpus.   token: NONE   sweep trigger: FIRED - successor: "2027 rates" replaces "2026 rates"
A4 cost: MONEY. From 1 December to release, the estimator showed amounts about 3.6% low, for example $180.42 against $186.92 at 10%.
EXPIRES: 30 November 2027, when the 2028 table takes effect.

## V-2026-12-21-TAP-ONLINE-COURSES - DoD TAP online courses linked from Transition assistance programs (verified 21 December 2026)

**Status:** CONFIRMED. Staged for Dean's approval on branch `claude/loop-29-tap-online-courses-20261221`, stacked on cycle 28. Not released at the time of this entry.

**Lead:** Dean asked on 21 December whether the resources on https://tapevents.mil/courses are built into the app. A check found the app named three of the seven TAP online courses and linked none of them.

**Claims:** DoD's TAP site lists seven online courses under Core Requirements: Employment Fundamentals of Career Transition, Financial Planning for Transition, Managing Your (MY) Transition, Military Occupational Code (MOC) Crosswalk, Pre-Separation Brief (about 60 minutes), VA Benefits and Services, and Wounded Warrior and Caregiver EFCT (the online EFCT followed by optional instructor-led virtual sessions). Each has its own course page at tapevents.mil/courses/<number>. The card's one-line descriptions paraphrase each course's own summary.

**Source:** https://tapevents.mil/courses . Read 21 December 2026 about 15:10 and 15:40 UTC at Tier 2 (orchestrator browser, Claude in Chrome, Dean's session). No CAPTCHA.

**Not carried:** whether an online course satisfies a member's TAP requirement. The card sends members to their TAP counselor, the same wording the app already uses. The YRRP, ESGR and SkillBridge course tabs on the same site are not linked in this cycle.

IMPACT: SHIP - ACT | A2/A3 | orchestrator, Tier 2 | 2026-12-21 | revisit NONE
A1 population: SEPARATING (active component) and GUARD/RESERVE members in TAP, and caregivers for the Wounded Warrior course.   band: 18 Months Out through 1 Month Out.   excluded: This does not apply to members who have already separated, except as reference material.   timing: ACT AVAILABLE NOW
A2 act: "Open DoD's TAP online courses at tapevents.mil/courses and ask your TAP counselor which ones apply to you."
A3 surface(s): Resources, Transition assistance programs.   token: NONE   sweep trigger: NONE
A4 cost: NOTHING attributable in dollars; the cost is time lost to an unprepared TAP.
EXPIRES: NONE

## V-2026-12-21-SKILLBRIDGE-DIB-RANK-EXCEPTION - SkillBridge DIB opportunities are an exception to service rank caps (verified 21 December 2026)

**Status:** CONFIRMED. Staged for Dean's approval on branch `claude/loop-30-skillbridge-dib-exception-20261221`, stacked on cycle 29.

**Lead:** Dr. Neves of DoW's Military-Civilian Transition Office at the Veteran Bridge Summit, West Point, 14 December 2026 (AI-generated transcript, a tip only). The app's Air Force and Space Force rank caps card did not mention the exception, so a senior member could rule themselves out of a DIB internship.

**Claims:**
1. DoW's SkillBridge notice for military members states that, under Project Patriot Pipeline, members in their last 180 days who request SkillBridge within the DIB will be approved by the Military Departments, as an exception to policy to service-specific rank restrictions.
2. The same notice says opportunities with the DIB mission icon are designated critical and meet that exception for participation up to the 180-day maximum, and tells members to filter by DIB on the SkillBridge Locations page.
3. The 3 June 2026 memorandum says the Military Departments should disapprove such requests only where approval would affect critical readiness and operational needs.
4. SkillBridge's military members page says the unit commander must authorize participation.

**Sources:**
- https://www.skillbridge.mil/static/docs/SkillBridge_Website_Mil_Members_DIB_Notice_20260603.pdf . Read 21 December 2026 about 23:40 UTC at Tier 2 (browser PDF viewer, Dean's Chrome session); WebFetch was refused by robots rules. Claims 1 and 2.
- https://www.dcpas.osd.mil/sites/default/files/2026-07/DoW%20Project%20Patriot%20Pipeline%20%28SW%20Signed%29%20%283%20Jun%2026%29.pdf . Read 21 December 2026 at Tier 1. Claim 3.
- https://www.skillbridge.mil/militarymembers . Read 21 December 2026 at Tier 2. Claim 4.

**Not carried:** the summit's statement that the Coast Guard has no rank restrictions. COMDTINST 1040.7 (Feb 2022, project file) allows up to 180 days with command approval, but it was not checked for later changes, and the app does not state a Coast Guard rule.

**Distinction kept in the copy:** the app's own DIB-CRITICAL tag on careers and the feed is an app label. The exception attaches to DoW's DIB mission icon, so the copy tells members to confirm the icon on the SkillBridge Locations page.

IMPACT: SHIP - ACT | A1/A4 | orchestrator, Tier 2 | 2026-12-21 | revisit NONE
A1 population: SEPARATING (active component) members of any service in their last 180 days, most affected at senior ranks with shorter caps.   band: 6 Months Out.   excluded: This does not apply to opportunities without the DIB mission icon, which keep each service's rank caps.   timing: ACT AVAILABLE NOW
A2 act: "If a SkillBridge opportunity shows the DIB mission icon on DoW's SkillBridge Locations page, request it through your command for up to the full 180 days as an exception to your service's rank caps."
A3 surface(s): SkillBridge feed DIB legend; Air Force and Space Force rank caps card.   token: NONE   sweep trigger: NONE
A4 cost: A LOST OR FORECLOSED ELECTION. A member who reads only the rank caps may not request the longer DIB internship.
EXPIRES: NONE

## V-2026-12-21-RETIREE-TAP-24-MONTHS - Retirees start preseparation counseling in the 24 months before retirement (verified 21 December 2026)

**Status:** CONFIRMED. Staged for Dean's approval on branch `claude/loop-31-retiree-tap-24-months-20261221`, stacked on cycle 30.

**Lead:** Dr. Neves at the Veteran Bridge Summit, 14 December 2026 (transcript, a tip only): retirees start TAP 24 months out. The app's Critical Windows TAP entry gave only the 365-day rule.

**Claim:** 10 U.S.C. 1142(a)(3)(A) says preseparation counseling for an anticipated retirement shall commence as soon as possible during the 24-month period before the retirement date, and for any other separation not later than 365 days before the anticipated date.

**Source:** https://www.govinfo.gov/link/uscode/10/1142?type=usc&year=mostrecent&link-type=html , which resolved to the 2024 edition of Title 10 on govinfo. Read 21 December 2026 about 23:45 UTC at Tier 2 (orchestrator browser, Dean's Chrome session). The 2024 edition is the most recent the link service served; no later amendment to subsection (a)(3)(A) was checked.

**Not carried:** the summit's "encouraged at 18 months" for separating members. The app's existing 18-month guidance is unchanged and not re-verified here.

IMPACT: SHIP - ACT | A1 | orchestrator, Tier 2 | 2026-12-21 | revisit NONE
A1 population: SEPARATING (active component) members who are retiring.   band: 18 Months Out, and earlier for retirees.   excluded: This does not apply to members separating other than by retirement, whose deadline stays 365 days.   timing: ACT AVAILABLE NOW
A2 act: "If you are retiring, start TAP preseparation counseling with your installation TAP office as soon as possible in the 24 months before your retirement date."
A3 surface(s): Critical Windows, TAP entry.   token: NONE   sweep trigger: NONE
A4 cost: A CLOSED WINDOW. A retiree who waits for the 12-month mark loses up to a year of transition preparation.
EXPIRES: NONE

**Addendum, 22 December 2026:** A3 surface widened to the deadline calendar file (`topsDeadlineICS`), event 13 at T-730, branch `claude/loop-33-retiree-tap-calendar-20261222`. Copy compresses the A2 sentence above and adds the A1c exclusion for separating members. No new claim, no new source.

**Addendum 2, 22 December 2026:** new member status `retiring` ("Active duty, retiring"), branch `claude/loop-34-retiring-status-20261222`. For that status only, Critical Windows opens the TAP window at T-730 instead of T-540. Status choice copy compresses the A2 sentence. Same claim, same source.

## V-2026-12-21-SUMMIT-RESOURCES - Veteran Bridge Summit follow-through: three organizations and a SkillBridge checklist (verified 21 December 2026)

**Status:** CONFIRMED for the listed organizations. Staged for Dean's approval on branch `claude/loop-32-summit-resources-20261221`, stacked on cycle 31.

**Lead:** the Veteran Bridge Summit, West Point, 14 December 2026 (AI-generated transcript, a tip only). s2-vetting assessed four organizations at Tier 1 on 21 December: Waypoint Vets and Soldiers' Angels APPROVE WITH CONDITIONS (IRS search), Freedom Haulers APPROVE WITH CONDITIONS (information only), Troops Into Transportation HOLD.

**Sources, read 21 December 2026 between about 23:55 and 00:10 UTC at Tier 2 (orchestrator browser, Dean's Chrome session). No CAPTCHA.**
- https://waypointvets.org/veteran-signup/ . All-inclusive from arrival (lodging, transport, meals, activities, guides, gear); airfare or fuel to the trip not covered; DD-214 used to verify an honorable discharge; age 18 and over.
- https://soldiersangels.org/how-we-help/ . Monthly food distributions for low-income service members, Guard, Reserve and veterans of all generations, in ten listed cities; holiday support for military and veteran families; deployed support; caregiver support; virtual baby showers; register for support.
- https://www.fmcsa.dot.gov/newsroom/freedom-haulers . Freedom Haulers connects veterans with trucking careers, training resources and pathways to good-paying jobs.
- https://apps.irs.gov/app/eos/ . EIN 83-4535965, Waypoint Vets, Goodlettsville, Tennessee, in Pub 78 data. EIN 20-0583415, Soldiers Angels, San Antonio, Texas, in Pub 78 data.

**Held:** Troops Into Transportation. Its SkillBridge listing could not be confirmed on DoW's locations page, and the GI Bill charge for the course is unresolved (an Army installation sheet suggests about four months of entitlement; the school says a small part). Outreach questions are in the vetting report.

**SkillBridge checklist:** the four questions come from the summit's employer panel (DHL Supply Chain, Ascension, a CDL school, a third-party SkillBridge provider): pay range after the internship, job location, start dates against the command-approved window, and disqualifiers before the start. They are practice advice and contain no policy claim. Command approval is stated in V-2026-12-21-SKILLBRIDGE-DIB-RANK-EXCEPTION.

IMPACT: SHIP - ACT | A2/A3 | orchestrator, Tier 2 | 2026-12-21 | revisit NONE
A1 population: ALREADY SEPARATED veterans for Waypoint Vets and Freedom Haulers; SEPARATING, GUARD/RESERVE, SPOUSE/FAMILY and ALREADY SEPARATED for Soldiers' Angels by program.   band: Post-Separation for the retreats; condition-triggered otherwise.   excluded: This does not apply to food distributions outside the cities Soldiers' Angels lists.   timing: ACT AVAILABLE NOW
A2 act: "Apply to a Waypoint Vets retreat with your DD-214, register for Soldiers' Angels support where it operates, or start a trucking career search from FMCSA's Freedom Haulers page."
A3 surface(s): Resource directory: FREE EVENTS & TICKETS, new FOOD & FAMILY SUPPORT, EMPLOYMENT & TRANSITION; SkillBridge section checklist.   token: NONE   sweep trigger: NONE
A4 cost: MONEY for food assistance; no source states a figure.
EXPIRES: NONE

# TC-20261228 verification addendum
Applied on the draft branch under Dean's December 28, 2026 instruction. New namespace preserves existing verification IDs.

## TC-20261228-00: enacted status
Claim: H.R. 9237, 119th Congress, Major Richard Star Take Care of America's Veterans Act, signed December 28, 2026.
Sources: [Congress.gov](https://www.congress.gov/bill/119th-congress/house-bill/9237); [White House](https://www.whitehouse.gov/fact-sheets/2026/12/fact-sheet-president-donald-j-trump-signs-the-major-richard-star-take-care-of-americas-veterans-act-into-law/); [enrolled text section 1](https://www.govinfo.gov/content/pkg/BILLS-119hr9237enr/html/BILLS-119hr9237enr.htm).
Access date: December 28, 2026. Congress.gov read in browser after web-reader failure; normal interstitial cleared without intervention. White House and GPO read via web.
Rating: CONFIRMED for signing and title. Assigned Public Law number unverified.
Affected modules: index.html policy row; netlify/functions/navigator.mjs CORPUS.
A1 population: all visitors for awareness; no eligibility conclusion. Timing: status information available now.
A2 action: check official benefit-specific implementation before changing a budget.
A3 surfaces: policy row and Navigator with existing [RESOURCES] token. Sweep trigger: fired; one stale H.R. 9237 row found, Navigator had no H.R. 9237 statement.

## TC-20261228-207: statutory factor versus operational rate
Claim: enrolled section 207 changes the Chapter 33 second-period factor to 100%, with five-year snapback and specified protection.
Sources: [GPO section 207](https://www.govinfo.gov/content/pkg/BILLS-119hr9237enr/html/BILLS-119hr9237enr.htm); [VA rates](https://www.va.gov/education/benefit-rates/post-9-11-gi-bill-rates/); [VA OJT baseline](https://www.va.gov/education/about-gi-bill-benefits/how-to-use-benefits/on-the-job-training-apprenticeships/).
Access date: December 28, 2026, direct web.
Rating: CONFIRMED statutory text; payment implementation HELD. VA rate page still lists 80%.
A1 population: potentially eligible Chapter 33 OJT/apprenticeship users; not all veterans, active-duty members or all education chapters.
A2 action: confirm individual and program eligibility and VA implementation.
A3 surfaces: any future calculator, career income copy, employer materials. No runtime rate change staged.

All other provision findings and timing limits are in the legislative register. Do not append those findings as if full application guidance had been confirmed. No individual beneficiary data used.
