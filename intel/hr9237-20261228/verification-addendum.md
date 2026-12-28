# TC-20261228 verification addendum
DRAFT append target: intel/verification-log.md. New namespace avoids existing verification-ID collisions.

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
