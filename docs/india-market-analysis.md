# StayProof: India market and product assessment

**Research date: 4 December 2026. PRD reviewed: v2.3; findings incorporated into v2.4.** Three research sub-agents covered competition, hotel-owner needs and market entry. This is public-source desk research, not customer interviews, a technical audit of competitors or evidence of willingness to pay. Recommendations and numerical scenarios are explicitly hypotheses.

## Executive decision

**Proceed with customer discovery and a narrowly scoped paid pilot; do not yet commit to a nationwide platform.** The problem is credible, but the original combination of QR check-in, Aadhaar verification, masked details and PMS integration is already offered or announced by multiple providers. Adding a polished guest list will not create a durable advantage by itself.

The strongest positioning to test is: **“Keep your existing hotel software. Complete guest verification with less retyping, limited staff access and a clear record of what was shared and reported.”** The proposed advantage is reliable integration and accountable operations, not a new identity scheme. This remains a hypothesis until compared with incumbent workflows at actual properties.

A useful product can become a viable business without being a novel invention. It becomes a strong business only if hotels pay enough to cover onboarding, vendor integrations, compliance review, support and continued maintenance. A great product is not yet established: no pilot results, retention, paid demand or integration permissions have been demonstrated for StayProof.

## What already exists

| Provider / category | Public evidence and overlap | What the evidence does not establish |
| --- | --- | --- |
| UIDAI Aadhaar App / OVSE framework | Official handbook describes selective sharing and a hotel QR workflow. This is the foundation to integrate with, and substitutes for building a proprietary Aadhaar-sharing mechanism. [UIDAI handbook](https://www.uidai.gov.in/images/OVSE_Playbook.pdf) | A hotel example is not evidence that every hotel accepts the flow or that a SaaS may verify for all hotels under one registration. |
| Yanolja Cloud Solution, formerly eZee | On 19 November 2026, Yanolja announced PMS-linked OVSE registration and front-desk Aadhaar QR capabilities. It reports more than 100,000 existing digital pre-arrival check-ins through its guest portal, and describes demonstrations/early access ahead of broader rollout. [Company announcement](https://www.yanoljagroup.com/en/press_release/view?id=1590) | The 100,000 figure is not a count of Aadhaar App front-desk verifications or hotels. The claimed “first” status is the company's assertion. |
| CheckInKYC | Markets reception QR, guest phone flow, signed Aadhaar Secure QR checks, consent, staff confirmation and a digital register. Terms distinguish its current Secure QR route from an Aadhaar App route being enabled, and state that it does not file authority reports. [Product](https://www.checkinkyc.com/index.html), [terms](https://www.checkinkyc.com/terms.html) | Public terms are labelled a legal-review draft. Registration and operational performance require independent diligence; no named hotel deployment was confirmed in this review. |
| DigiGo | Advertises Aadhaar/DigiLocker identity, ePassport NFC, QR check-in, PMS connections and police-reporting automation. Its privacy policy describes role-limited document access and masking. [Product](https://digigo.club/), [about](https://digigo.club/about-digigo), [privacy](https://digigo.club/privacy-policy) | These are vendor claims, not a verified list of approved authority interfaces, certifications or successful deployments. A visible feature claim does not prove lawful implementation. |
| Guestara | Offers digital check-in, registration, messaging and PMS synchronization within a broader guest-experience platform. It identifies Olive Hotels by Embassy as a customer and reports 99.8% verified profiles. [Pricing/features](https://www.guestara.com/pricing), [named customer claim](https://www.guestara.com/post/implementing-contactless-check-in-hotel-full-guide-2025-2) | Customer outcome figures are vendor-reported, not independently audited here. “Verified profile” must not be equated automatically with cryptographically verified Aadhaar or passport authenticity. |
| Hotelogix + ID-scanner partners | Its marketplace lists Opentec and Samsotech for passport/ID capture; Samsotech is described as supporting immigration-reporting needs. [Marketplace](https://www.hotelogix.com/marketplace/category/id-scanner) | Marketplace presence does not establish every country's reporting support or a particular hotel's use of those integrations. |
| IDS Next FX GeM | Official product page describes QR/link journeys, document uploads, digital signatures and integration with its existing hotel products. [FX GeM](https://idsnext.com/products/fx-gem/) | Touchless registration does not by itself establish Aadhaar signature validation or an approved police interface. |
| GuestRAR | Advertises guest QR uploads, ID processing, existing-PMS compatibility and police reporting. Its workflow retains front/back document images, which differs from StayProof's minimum-data design. [Product](https://guestrar.com/product/guest-check-in-system/) | Named authorized police interfaces, capture accuracy and customer usage were not established. A watermark on an image is not equivalent to eliminating retained copies. |
| OneID | Privacy notice describes masked references, consent/access history and an attested card shared with hotels; its default card fields differ from StayProof's name/address approach. [Privacy notice](https://oneid.club/privacy) | Named live deployments and approval of its verification architecture were not confirmed. Do not copy its optional biometric-storage design into StayProof. |
| AtithiBhaarat | Markets a reusable travel identity and QR check-in. Terms describe register assistance, while the privacy notice limits hotel access to relevant guest particulars. [Product](https://www.atithibhaarat.com/), [terms](https://www.atithibhaarat.com/terms-and-conditions), [privacy](https://www.atithibhaarat.com/privacy-policy) | Homepage scale claims are self-reported. Its privacy notice also refers to a traveller notice to be published when digital check-in launches. Treat present deployment maturity as unresolved; request a live demo and customer references. |

**Competitive conclusion:** do not pitch “India's first paperless hotel verification” or “nobody has built this.” Even a privacy-focused masked card is not unique. The largest competitive threat is an established PMS bundling sufficient identity functionality at low incremental cost, because it already owns the booking workflow and customer relationship.

## Who is using it?

There is evidence of named adoption of adjacent products, but less evidence for the exact full StayProof concept. Guestara names **Olive Hotels by Embassy**; that is a specific vendor-reported deployment. YCS reports existing pre-arrival volume and an early-access Aadhaar front-desk rollout. Neither proves a nationwide combined Aadhaar/passport/PMS/police system with StayProof's exact access controls.

Do not turn customer logos, broad “trusted by” statements, government registration, a demo video or a privacy policy into proof of every advertised capability. For procurement comparisons, ask for two reference customers, the exact live PMS version, a redacted report acknowledgement, enabled document routes and a walkthrough of failed verification and deletion.

## OYO and other hotel segments

OYO's official India policy lists Aadhaar, driving licence, voter ID and passport and calls for valid original photo ID. This is OYO's published policy, not proof that a physical photocopy is universally required by law. The Aadhaar/passport-only product is therefore a narrower workflow than OYO's accepted document set. [OYO guest policy](https://www.oyorooms.com/guest-policy/)

Oravel’s FY2024–25 report describes an internally developed hospitality technology stack and virtual check-ins. This supports treating OYO as an established technology operator, not an empty integration opportunity. The report does not establish a public plugin API. [Annual report](https://prismlife.com/Annual_Report_FY25.pdf)

Keep the user's two-document scope for the pilot, but measure how many guests need another lawful route. Do not reject an otherwise eligible guest merely because the plugin cannot process their document. Expanding to driving licence/voter ID is a later scope decision, not an automatic addition or a promise that OCR authenticates either document.

FabHotels' FAQ also lists Aadhaar, passport, voter ID and permanent driving licence. Its property rules need confirmation rather than generalization across India. [FabHotels FAQ](https://www.fabhotels.com/faqs)

Treebo's privacy policy describes government-ID numbers/photos among data collected for primary and secondary guests. A minimum-data product would need agreement on how it fits the brand's existing records and duties. This observation neither establishes unlawful current practices nor predicts a purchase. [Treebo privacy policy](https://www.treebo.com/policy/)

| Segment | Likely buying situation — hypothesis to validate | Entry recommendation |
| --- | --- | --- |
| Independent, professionally managed 20–100-room properties | Owner/GM can sponsor change; front desk and accountant/reporting staff determine practical usefulness | Best initial prospect if using a supported PMS and duplicating guest entry today |
| Regional groups of roughly 3–20 properties | Need standard operating procedures and owner oversight; may operate mixed software | Second target after one property proves value; property isolation remains mandatory |
| OYO-affiliated properties | Local owner may like the idea but may not control chain workflow or integration permissions | Interview local operators for pain; approach central product/technology and operations owners for integration |
| Large branded chains, including Taj/IHCL, Marriott or Lemon Tree | Treat central security, procurement, IT and legal review as likely stakeholders; their specific architecture was not verified here | Later enterprise sale with reference customers, security evidence and a supported connector |
| Very small lodges/homestays | Low check-in volume may not justify another subscription; sometimes no PMS exists | Lower-cost channel or standalone assisted offer later, not the initial plugin segment |
| International-guest-heavy hotels/hostels | Passport, visa/OCI particulars and reporting create additional work but also more complexity | Separate validated pilot track, not a passport scan bolted onto domestic registration |

The recommended room/property ranges are prospecting assumptions, not market census findings. Select a city where the team can visit hotels and obtain a cooperative PMS partner; do not choose a city solely because a competitor advertises a police connector there.

## The hotel owner's actual buying decision

The guest values privacy; the owner pays for a dependable operation. The receptionist needs fewer clicks, the manager needs completed records, and the reporting owner needs proof of submission. These benefits must coexist.

| Likely objection | Product response to test | Evidence needed |
| --- | --- | --- |
| “My PMS already does this.” | Compare total duplicate entry and unresolved work, not just scan speed | Side-by-side tasks using their existing system |
| “Police will still ask for the register.” | Approved register/report workflow with source labels and official references | Written local acceptance/requirements; never a vendor assurance alone |
| “Guests won't install another app.” | No StayProof account/app requirement for basic browser tasks; clearly explain any official Aadhaar App dependency | Completion and abandonment by device/document route |
| “What happens when Wi-Fi fails?” | Assisted fallback, visible pending work and safe resume | Failure drill during a busy shift |
| “I need to see every card.” | Useful masked summaries and scoped access for justified needs | Owner/reception usability review; confirm minimum fields meet actual duties |
| “Who fixes it at midnight?” | Named escalation, clear issue ownership and realistic support terms | Support cost and resolution time from pilot |
| “Will removing it break check-in?” | Independent plug-off and explicit handover | Demonstrated disconnect/reconnect with preserved bookings |
| “Why pay another subscription?” | Show measured staff time, error reduction and reduced repeated entry | Paid conversion at a disclosed post-pilot price |

These are interview hypotheses, not findings from hotel interviews. Do not assume all saved minutes reduce payroll; hotel staff may simply spend the time on other guest work.

## Regulatory and integration issues that change the business model

The most important unresolved issue is **who is legally performing Aadhaar offline verification**. UIDAI's current OVSE FAQ says it cannot be performed on behalf of another entity. StayProof must validate its hotel/verifier/technology-provider arrangement before choosing a shared-service architecture. One platform registration cannot simply be presumed to authorize every independent hotel. UIDAI lists technology-service-provider resources, but that is not blanket permission for any SaaS architecture. [UIDAI OVSE page](https://www.uidai.gov.in/en/ovse)

The public OVSE terms require a completion notification for success or failure and a grievance mechanism. The PRD's successful hotel-verification receipt should therefore be complemented by a separate applicable Aadhaar-verification outcome notice; an abandoned page is not necessarily a completed verification request. [UIDAI terms](https://uidai.gov.in/images/ApplicationFormandTC.pdf)

Foreign-guest reporting is a separate official workflow. A February 2026 Nagaland government notice describes Form III, formerly Form C, and the designated portal/app. A local police receiving screen is not a substitute for prescribed registration. Never infer an open commercial API from a public login page. [Government notice](https://ipr.nagaland.gov.in/node/19656), [official registration form](https://www.indianfrro.gov.in/frro/FormC/userregpdf.jsp)

Authority software already exists in some jurisdictions: Haryana Police publishes hotel-related citizen services, and an older official CCTNS manual includes Hotel Records. This establishes existing institutional workflows, not a current integration entitlement or nationwide database. [Service listing](https://haryanapolice.gov.in/RTI/rtipart1/PSARA5), [historical manual](https://www.haryanapolice.gov.in/pdf/CCTNS_User%20Manual%20Draft_V1.2.pdf)

PIB reported 300 onboarded OVSEs across sectors on 5 November 2026; this is not a count of hotels or paying prospects. FHRAI also circulated a hospitality adoption advisory in June 2026. These show ecosystem activity and an education channel, not proven demand for StayProof. [PIB update](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2333177&lang=1&reg=1), [FHRAI advisory](https://www.fhrai.com/news_details.aspx?Id=b31bae46-4dd9-4a11-9665-f14d35943734)

The commercial implication is to sell to hotels first and treat authority automation as a gated integration capability. Do not make a police dashboard or a government procurement contract a dependency for proving the basic hotel value proposition. Equally, do not claim automatic reporting when staff are performing an approved manual submission.

## PRD assessment and feature priorities

The current PRD is strong on explicit verification states, property-scoped access, reporting truthfulness, owner summaries and safe connector removal. Its weakness is breadth: a three-sided platform, two identity routes, protected-field workflows and multiple integrations can overwhelm an unvalidated pilot.

| Priority | Recommendation | Why / how to measure |
| --- | --- | --- |
| Before pilot | Named verifier/entity model, named PMS, named jurisdiction and field policy | Resolve whether the proposed workflow can actually operate |
| Pilot | English plus pilot-region language; accessible assisted mode | Measure successful completion without staff workarounds |
| Pilot | Booking-name discrepancy review: booker and occupant can differ; transliteration must not automatically reject a guest | Measure corrections and false mismatches without weakening identity checks |
| Pilot | Every adult occupant accounted for; clear guardian/child handling where applicable | Prevent “one QR verified the whole room” errors; minimize unnecessary child data |
| Pilot | Front-desk exceptions inbox: incomplete evidence, presenter review, PMS writeback, notification failure, reporting deadline | One task list with assigned owner; measure unresolved work per shift |
| Pilot | Minimum-data register, access history and retention status | Demonstrate privacy through actual permissions and deletion outcomes |
| Pilot | Applicable success/failure verification notices and grievance route | Distinguish evidence outcomes from hotel check-in and delivery state |
| Pilot | Aggregate value dashboard | Measure time per completed guest, duplicate typing, assisted rate and support cost without retaining documents in analytics |
| Next | Booking-linked pre-arrival invitation | Reduce desk work; pre-verification never implies physical arrival or automatic reporting |
| Next | Secure group invitations and per-occupant consent/status | Useful for families/tour groups; organizer does not automatically consent for all adults |
| Next | PMS partner onboarding toolkit and connector health report | Lower installation/support cost; test repeatable setup at the next property |
| Later, evidence-led | More document types, more PMS adapters and chain oversight | Expand only when actual excluded demand and partner access justify maintenance cost |
| Defer | Reusable cross-hotel identity account, mobile room keys, payments and broad guest messaging | Adds platform dependency and distraction; fresh per-stay authorization still needed |
| Exclude | Guest blacklist, face-search database, unrestricted police search, marketing use of ID data | Outside the product's purpose and increases privacy/security exposure |

Do not build everything listed. The first release should win one repeatable workflow against a specific existing alternative.

## Market sizing and pricing without false precision

Tourist visits, hotel rooms, registered accommodation and paying software locations are different units. The Ministry of Tourism publishes statistics and an accommodation dashboard, but these are not a clean count of properties reachable through one compatible PMS. Do not multiply national tourist visits by a verification fee and label the result revenue potential. [Official statistics](https://data.tourism.gov.in/tourismdata), [dashboard](https://data.tourism.gov.in/dashboard)

Build a bottom-up serviceable market from a verified local prospect list: properties using the supported version × eligible guest coverage × permission to integrate × willingness to pay. Deduplicate branches and legal entities; use actual PMS-partner counts where available.

Illustrative annual recurring revenue only, assuming ₹1,500 per property per month: 100 paying properties = ₹18 lakh; 1,000 = ₹1.8 crore; 5,000 = ₹9 crore. These are arithmetic scenarios, not forecasts, customer counts or evidence that the price is achievable. Exclude GST, one-off setup fees and pass-through charges from software ARR. At ₹500/month, ₹1 crore ARR needs approximately 1,667 paying properties; at ₹2,000/month it needs approximately 417.

CheckInKYC publicly lists ₹499 monthly and ₹3,999 annually per hotel, excluding GST. This is a meaningful low-price reference for basic verification/register functionality, not a comparable quote for approved PMS/authority integrations. Its price makes a premium for a basic QR feature alone difficult to defend. [Published plans](https://www.checkinkyc.com/index.html)

Test a simple per-property subscription with included usage, transparent overage/provider charges and separately priced supported onboarding. Explore approximately ₹500–₹1,000 for a basic workflow and ₹1,500–₹3,000 for a demonstrably useful integrated operation; these are research price bands, not recommended final tariffs. Avoid unlimited bespoke integrations and unlimited support at a low flat price. Guests should not need to pay to verify for a stay.

Illustrative owner economics: 300 completed guests/month × 2 staff minutes saved = 10 hours. At an assumed ₹150/hour, that is ₹1,500/month of time capacity, not necessarily cash saved. Include messaging, provider fees, rework, training and support before claiming positive ROI. A ₹2,000 subscription is not justified by this time-saving example alone.

Track contribution per property = subscription revenue minus variable verification, messaging, cloud, support and partner costs. Track onboarding separately. For example, ₹6,000 acquisition/onboarding cost and ₹1,000 monthly contribution imply six months to recover that cost before fixed overhead and churn. Replace every assumption with pilot observations.

## Practical route to market

**First 30 days: discovery and access.** Interview 12 owner/GM buyers, observe 8 reception/reporting shifts across different properties, speak with 3 PMS integration teams/resellers and consult 2 local reporting/compliance stakeholders. These are proposed activities, not completed outreach. Obtain permission for observation and avoid copying real guest IDs into research notes. Select one city and one PMS after assessing partner access, genuine workflow gaps and local support capacity.

Ask: Show the last check-in from booking to record; where was the same field retyped? What report was rejected last month? Which documents do guests present? Who approves new software? Which existing feature could solve this? What happens after a network outage? What would justify the disclosed monthly fee? Will you commit to a paid pilot if agreed results are achieved?

**Days 31–60: design partners and baseline.** Recruit 3–5 properties in the same supported environment, preferably one small group plus independent hotels. Agree the post-pilot price before work starts. Baseline at least 100 completed check-ins per property where volume permits, including busy periods and assisted cases. Record median and p90 staff time, document mix, repeat typing, errors, current report process and support load. Obtain partner interface access and the approved verifier/reporting model before live identity processing.

**Days 61–90: controlled pilot, only if gates pass.** Run a limited live pilot with minimal permissions and approved fallback. Compare like-for-like shifts and guest mixes; disclose seasonal/staffing differences. Start with the hotel workflow and truthful manual reporting if needed. Add an authority connector only after institution approval and official acknowledgement testing. Approval lead times may extend beyond 90 days; the schedule is not a promise of launch.

Proposed go/no-go thresholds: at least 3 of 5 pilot properties accept the disclosed paid plan; median active reception handling time improves by 30% with p90 not worsening; no increase in unexplained record mismatches; every reporting obligation is delivered or assigned with a visible deadline; zero unauthorized disclosure incidents; training within one shift; support cost fits positive unit contribution. Also measure guest abandonment, fallback rate, masking correctness and continued photocopying. These thresholds are hypotheses to agree with pilot owners, not achieved results.

**Distribution after proof:** sell locally to owner-led properties, work with a PMS reseller/integration partner and seek introductions through relevant hotel associations. Then approach regional groups. Approach OYO or another large brand with measured results, a security/data-flow pack, integration scope and a central sponsor; do not assume an individual franchise/property can authorize chain-wide installation. Do not use brand logos or government approval claims without permission.

Suggested buyer message: “We are testing a supported add-on for your current PMS that reduces repeated guest entry and routine ID copying, gives managers a masked verification list and tracks incomplete reporting. We would first measure your existing workflow and agree what improvement would justify paying.” This is a suggested script; no messages have been sent.

## Decision risks and next evidence

| Risk | Early signal | Decision |
| --- | --- | --- |
| PMS already solves the problem | Owners cannot identify meaningful remaining work | Partner/white-label or stop that segment rather than clone its feature |
| Identity/legal model unsuitable | No approved entity/data flow for the chosen route | Resolve architecture before live processing; do not rely on competitor claims |
| Guest coverage too narrow | Many arrivals need unsupported documents/devices | Maintain lawful fallback; consider a separate approved scope change |
| Setup becomes custom consulting | Every new property needs bespoke development | Narrow supported versions and charge for exceptional integration work |
| Owners keep photocopying | Staff distrust official acceptance or workflow is slower | Fix acceptance/training/workflow; privacy promise is not achieved merely by adding software |
| Police integration is unavailable | No sanctioned interface or institution owner | Keep honest approved manual route; do not sell real-time database sync |
| Low willingness to pay | Praise without paid commitments | Reduce scope/cost or stop; do not treat free signups as product-market fit |

**Decision:** the product is worth testing as a focused hospitality integration business. It is not defensible as “QR Aadhaar verification” alone. Build advantage through a lawful operating model, a specific underserved PMS workflow, dependable support and measured customer value. Stop or reposition if an incumbent bundled feature meets the same need at lower total effort and cost.
