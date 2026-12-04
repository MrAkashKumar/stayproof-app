# Hotel Guest Privacy and Verification PRD

> Archived v2.0 reference. The current local requirements and wireframes are in [PRD.md](../PRD.md).

**Draft PRD v2.0 · 4 December 2026 · India pilot · Working name: StayProof**

StayProof is an identity-verification plugin inside a hotel’s existing property management system (PMS). The hotel displays a QR, the guest chooses Aadhaar or passport, and the plugin returns a hotel-specific result. Authorized reception users see the guest’s name and address, with other personal details restricted. The guest receives a mobile receipt. Eligible authority updates are sent through an approved connection with visible delivery status.

This consolidated specification supersedes v1.4. It retains the requested product direction and separates committed scope, proposed operating targets and unresolved launch dependencies. No application, live integration or regulatory approval exists yet.

# Product outcome and scope

**Problem:** photocopies and unrestricted digital scans expose unnecessary information and create repeated reception work. A verification result must reduce that exposure while preserving records the hotel is required to maintain.

**Desired outcome:** one hotel QR starts a simple guest journey; the hotel gets an accurate, appropriately limited result in its existing booking screen; the guest knows what was shared; the responsible employee can prove whether an official report was delivered.

| Scope | Included |
| --- | --- |
| Core MVP | One PMS and one jurisdiction; hotel QR; Aadhaar and passport routes; assisted handling; name/address view; encrypted processing; access requests; mobile receipt; guest register support; reporting queue/manual fallback; audit and retention |
| Conditional pilot capability | Automated authority submission and ePassport chip checks only after eligibility, interface and device validation |
| Later improvements | More PMS vendors/jurisdictions, additional languages, permitted evidence reuse with fresh stay authorization, group-link distribution and chain administration |
| Excluded | Other document types inside this plugin; hotel billing/inventory replacement; full Aadhaar-number vault; facial-recognition database; guest scoring/blacklists; cross-hotel travel search; automatic police clearance |

Aadhaar and passport are the only plugin document choices. If neither can be used, hand control to hotel staff without marking verified; a separate lawful hotel process may be necessary. “One tap” means launching the selected scan, not skipping permission, evidence checks or review.

# Personas and ownership

| Role | Responsibility | Boundary |
| --- | --- | --- |
| Guest | Present supported evidence, review sharing, confirm contact, request correction | Own session and receipt |
| Reception | Create QR, match guest to evidence, confirm stay | Assigned property and minimal personal-detail view |
| Hotel compliance owner | Maintain policy/register, manage reports and scoped disclosures | Purpose-limited protected records |
| Hotel administrator | Staff access and approved connector configuration | Cannot override verification evidence or legal policy |
| Platform operations | Reliability, security, support and delivery tracking | Redacted diagnostics by default |
| Authority recipient | Receive approved reports or make valid requests | Approved institution, jurisdiction and purpose |

Hotel staff owns arrival/departure accuracy. The hotel names one reporting owner and a backup per shift. Platform operations owns connector alerts and technical recovery; the hotel retains its reporting duties. Product and compliance owners must approve the property’s field/retention matrix. Contracts must establish the legal verifier and each party’s processing role before pilot activation.

# End to end guest journey

1. Reception selects **Verify guest** in the existing booking screen. The plugin creates a short-lived property/booking session and displays its QR.
2. Guest scans the QR using their phone camera. The landing screen shows verified hotel identity, address, purpose and a masked booking/session reference; scanning exposes no previous guest records.
3. Guest chooses **Use Aadhaar** or **Scan passport**. Basic passport camera capture needs no new account or app installation. The official Aadhaar route or supported passport chip check may have additional device/app requirements.
4. The selected route obtains permitted evidence. Passport capture provides framing, glare/blur guidance, automatic capture and a manual button. The interface distinguishes scanning from verification.
5. Guest reviews name, address, source labels, recipients, required/optional fields and retention summary. If the passport lacks an address, collect it separately as guest-declared, never passport-verified.
6. The route’s evidence checks complete; staff performs the approved presenter comparison. Missing requirements remain pending or enter review.
7. On complete success, commit **Verified for [hotel]** for that session. Return the allowed result to the originating PMS booking and queue the guest receipt.
8. Staff confirms actual arrival separately. Queue applicable authority events with their correct event type; a verification-only event is sent only if specifically authorized.
9. Guest can retrieve the secure receipt. Checkout, corrections, cancellation and retention follow the appropriate policy.

A walk-in starts a property session; staff must bind it to the correct occupant/stay before final completion. Group booking leads do not verify every occupant. New hotel or new stay requires a fresh session and sharing decision.

# Mobile and hotel screens

| Screen | Main content and action | Essential recovery |
| --- | --- | --- |
| Hotel booking widget | QR, expiry, occupant, progress and result | Regenerate session; cancel; assisted check |
| Guest welcome | Hotel identity, session, plain-language purpose; Aadhaar/passport choice | Language, help, cancel |
| Passport capture | Page frame, capture guidance; automatic or manual capture | Retake; permission help; staff assistance |
| Aadhaar handoff | Approved route instructions and field request | Return safely; choose passport |
| Review and share | Name/address with provenance, recipients and purposes; Confirm and share | Correct extraction; retake; decline optional fields |
| Verification result | Exact evidence method, presenter state and hotel-specific outcome | Pending explanation; support |
| Guest receipt | Hotel, time, shared fields, method, disclosure history and reporting status | “This wasn’t me”; correction/request support |
| Hotel disclosure/report panel | Restricted-access requests, queue, deadline and acknowledgement | Retry/reconcile; approved manual submission |

Use one primary action per screen, readable text, 48-by-48 CSS-pixel target areas as a design target, keyboard/screen-reader support and text labels alongside colors. Large text and small screens must retain every action. A guest unable to use the camera must reach assistance without restarting the booking.

Request camera permission on tap and stop camera use when leaving capture. Before any remote upload, explain the processing recipient and obtain applicable authorization. A later “share with hotel” button must not conceal an earlier undisclosed image upload.

# Verification meaning and state rules

| Dimension | States | Rule |
| --- | --- | --- |
| Session | Created, opened, in progress, completed, expired, cancelled | Opening/scanning alone is never success |
| Evidence | Not provided, captured, checking, passed, review required, failed | Store method and evidence precision |
| Presenter | Pending, matched, mismatch | Independent of document authenticity |
| Identity result | Pending, verified for this stay, review required, failed, superseded | Verified requires all route-policy checks and permitted sharing |
| Stay | Expected, checked in, checked out, cancelled/no-show | Only authorized hotel events change arrival state |
| Notification | Queued, sent, delivered where confirmed, failed | Failure does not reverse identity result |
| Report | Not required, ready, queued/manual required, submitted, acknowledged, rejected, correction pending | Only defined recipient evidence can acknowledge |

A route policy defines accepted documents, checks, freshness and required presenter procedure before activation. Manual passport inspection must display **Manual document check completed**, not **Chip signature verified**. A policy change cannot silently relabel old evidence as stronger assurance.

A failed check requires retry/review or another supported route; managers cannot turn failure into success with a generic override. Name mismatch or low confidence goes to an attributed reviewer. Source claims remain preserved; corrections are separate, versioned claims. If a completed record is materially wrong, mark the old result superseded and issue a traceable correction to relevant recipients.

# Identity methods and data accuracy

**Aadhaar:** use an eligible UIDAI-signed credential route with the appropriate verifier arrangement. Online authentication/e-KYC is a separate authorized route. Do not collect full Aadhaar numbers just to derive last four or create an improvised Aadhaar OTP screen. UIDAI’s OVSE FAQ supports selective credentials and last-four sharing, but says offline verification cannot be performed on behalf of another entity. The hotel/platform legal boundary is therefore a release dependency. [UIDAI OVSE guidance](https://www.uidai.gov.in/hi/ovse-faq)

**Passport:** camera/OCR/MRZ assists capture, not proof of authenticity. Supported ePassport validation checks the chip’s digital signature and trust chain; presenter matching remains separate. A compatible device/native component or hotel reader may be required. Non-chip or unsupported passports use the approved assisted route with honest assurance labels. Do not promise a universal government passport lookup, live lost/stolen check or citizenship determination from Aadhaar. [ICAO ePassport validation](https://www.icao.int/icao-pkd/epassport-validation)

**Field provenance:** store each claim’s source, capture time, precision and validation status. A credential address may not be the current residence. Guest updates are guest-declared until checked through an accepted process. A year-only DOB cannot become a precise date. Father/guardian name is not assumed to be an available, verified Aadhaar attribute. Required stronger age/relationship/address evidence is a documented exception, not an inferred claim.

**Last four:** a masked reference only, never a password, unique person key, booking match or cross-hotel lookup. Use random identifiers scoped to hotel/stay. Equal suffixes must not merge guests.

# Personal data and role access

The confirmed default is **name and address visible to authorized reception users**, plus document type, permitted last four and operational status. Show address provenance beside the value. Guest review must disclose this default; access is still property- and purpose-limited.

| Data category | Reception | Compliance owner | Authority | Platform support |
| --- | --- | --- | --- | --- |
| Name/address and source labels | Assigned property/stay | Required register purpose | Only approved report/request fields | Redacted by default |
| Masked document reference and method/status | Allowed | Allowed | Approved fields only | Diagnostic reference only |
| Photo for presenter comparison | Temporary controlled view | Only justified access | Only justified fields | No routine access |
| DOB, parent/guardian and other collected attributes | Restricted request only | Field-specific permission | Valid scoped request/report | No routine access |
| Passport/immigration particulars needed for reports | No routine full view | Approved reporting role | Prescribed authorized recipient | No routine access |
| Full Aadhaar number and biometric templates | Not collected in proposed offline product | Not collected | Not a platform disclosure option | Not collected |

Encrypted storage is not permission to collect unnecessary data. Avoid retaining raw verification inputs when a permitted result is sufficient. Do not send entire encrypted credentials to the ordinary PMS along with a key that reception can use. Prefer minimum result fields and a protected record reference; any hotel-controlled encrypted store needs an approved key/access model.

No routine photocopies or passport images go into PMS attachments, messages, analytics, logs or exports. Required statutory records use a separately validated field set and workflow. Record lawful copies only where the approved policy requires them, rather than promising every hotel can always operate with no evidence retention.

# Controlled disclosure and guest rights

A request identifies requester, recipient, fields, purpose, governing basis, stay/case reference and access duration. Validate role/jurisdiction and require the designated approver where applicable. Optional additional sharing requires the guest’s decision. A valid statutory demand follows its own reviewed legal process and notification rules.

Proposed request states: requested, awaiting review/guest decision, approved, denied, expired, fulfilled. A request cannot approve itself when independent review is required. Decryption/access is enforced server-side for the approved fields only. Log read/export events, not just button clicks. Allow emergency handling only under documented criteria, named accountability and retrospective review.

Guest receipts support correction, access history, withdrawal of optional storage/sharing and complaints. Verify the requester before revealing receipt contents or changing a contact. Withdrawal does not imply erasure of independently required official records. Explain the specific retention reason and applicable remedy.

Set a retention schedule per transient input, credential record, register, report/receipt, audit event and legal hold before live collection. Each category needs purpose, owner, duration/trigger and deletion method. Resolve Aadhaar onward-sharing deletion obligations against register retention before launch; relabelling a copied credential does not resolve the issue. Track downstream deletion where required, backup expiry and deletion reapplication after restore.

# Mobile notifications

Capture a guest-selected mobile contact and confirm control before delivering detailed identity/stay information. It is not assumed to be the Aadhaar-linked number, and phone OTP proves contact control rather than identity. Guest can use secure on-screen receipt and assisted handling if mobile delivery is unavailable; record the exception rather than sending to an unverified contact.

On successful hotel-specific verification, dispatch one logical receipt notification. Default preview: **Your hotel verification update is ready.** The secure receipt states **Your identity was verified for Hotel Lotus**, with time, shared name/address, masked reference, method and current report status. Detailed SMS naming the hotel is a separate guest preference.

Distinguish scan-start, verification success, extra-field request, disclosure completed and report acknowledgement notifications. Do not send a success notice for a scan, partial check or failed verification. Retries use the same logical event; guest-requested resends are rate-limited and attributed. Never claim carrier delivery without confirmation.

Receipt links must expire or require an appropriate recovery check, reveal nothing in URL parameters, and never give access to another booking. “This wasn’t me” creates a support/security review; it does not silently erase a lawful stay report.

# Authority reporting and real time delivery

Map the property to its **competent police/registration authority**, not simply the geographically nearest station. A jurisdiction profile records the governing rule, approved events/fields, recipient, channel, deadline, retention, acknowledgement semantics, effective dates and responsible employee.

| Event | Trigger | Reporting behaviour |
| --- | --- | --- |
| Identity verified | All verification gates passed | Send only where an explicit verification-event arrangement exists; label arrival unconfirmed if applicable |
| Arrival | Hotel confirms physical check-in | Submit applicable arrival record |
| Departure | Hotel records checkout | Submit applicable departure record |
| Correction | Authorized amendment | Link to original receipt; preserve version history |
| Scan or abandonment | QR opened or incomplete flow | No successful verification or arrival report |

Hotel and authority payloads are not necessarily identical. Send only each recipient’s authorized fields; verification consent is not blanket permission to forward a credential. UIDAI onward sharing requires attention to recipient disclosure, granular consent and deletion conditions. [UIDAI onward-sharing conditions](https://www.uidai.gov.in/hi/ovse-faq)

Use an approved authenticated encrypted interface, durable queue, duplicate-safe retries and reconciliation. A transport response does not prove the authority’s database has updated. Store official acknowledgement/reference and rejection details. Unknown submission outcome remains pending and is reconciled before resubmitting.

Without an approved connector, prepare the prescribed package for authorized manual submission and capture its official reference. Deadline alerts go to the reporting owner and backup. Do not call this live database integration. Government outages must not be hidden by green badges or block accommodation merely because this plugin is unavailable, unless a validated rule requires it.

Foreign guest/OCI reporting needs its own passport, visa/OCI and travel-field workflow. A 2026 government implementation notice describes Form III, formerly Form C, and arrival/departure reporting within 24 hours under the 2025 rules; validate the pilot’s requirements rather than substituting a verification token. [Government reporting notice](https://dipr.mizoram.gov.in/post/compliance-with-the-immigration-and-foreigners-act-2025-and-the-protected-area-permit-requirements-in-respect-of-foreign-nationals-staying-in-accommodation-units-regarding)

# Integration and reliability requirements

The PMS owns reservations, room allocation and hotel-confirmed stay events. StayProof owns verification sessions, field disclosures and its delivery/audit records. The authority owns its official acknowledgement. Do not silently overwrite one system’s records to resolve a conflict.

Support a vendor-approved embedded plugin or secure launch-and-return flow. The first adapter must cover booking/occupant mapping, QR launch, status writeback, cancellation, arrival/departure, corrections and reconciliation. A generic integration promise is not sufficient; record supported vendor/version, permissions, limitations and contract.

Separate property, reservation, occupant, stay, session, evidence result, disclosure request, contact confirmation and report identifiers. Authenticate incoming callbacks, reject stale/replayed events, scope credentials and rotate/revoke them. Property/booking binding must not depend on name or last four.

**Commit and delivery:** save successful verification and its notification/report obligations reliably before displaying completion. Track hotel writeback, SMS and authority delivery independently. Retrying one must not re-run all three. If the PMS is unavailable, retain the verified result and show writeback pending; do not attach it to a guessed booking.

Support reconciliation after missed events, out-of-order checkout, duplicate callbacks and outages. Disabling a connector must preserve unsent work and receipts. Uninstalling the plugin revokes credentials, stops new sessions and invokes the agreed data export/deletion process without silently abandoning required reports.

# Functional backlog and acceptance

P0 is necessary for the core pilot; conditional items are mandatory only for the advertised enabled capability.

| ID | Priority | User need | Release acceptance |
| --- | --- | --- | --- |
| QR01 | P0 | Start from hotel QR | Wrong-property, expired, cancelled or replayed sessions cannot complete or expose guest records |
| ID01 | P0 | Choose Aadhaar/passport | Exactly two document options; unsupported cases reach staff without false verification |
| ID02 | P0 | Trust verification | OCR-only, manual and signed/chip methods have distinct labels; required presenter check gates final success |
| DATA01 | P0 | Limit hotel visibility | Reception sees approved name/address plus masked status; restricted fields fail through UI/API/export/cache paths |
| DATA02 | P0 | Understand address | Credential-sourced and guest-declared addresses are visibly distinguishable |
| ACCESS01 | P0 | Request extra details | Every fulfilled request has field scope, authority/consent basis, approver where required, expiry and read audit |
| MSG01 | P0 | Receive confirmation | One logical success receipt follows completed verification; unconfirmed contacts receive no detailed data |
| PMS01 | P0 | Stay in current software | Launch and result belong to originating booking/occupant; duplicate callbacks create no duplicate stays |
| REP01 | P0 | Meet reporting duties | Required reports have deadline/owner and truthful manual/automatic status; no-show creates no arrival report |
| REP02 | Conditional | Update authority live | Approved connector tested end to end; timeout remains pending; duplicate retry reconciles to one logical event |
| CHIP01 | Conditional | Authenticate ePassport chip | Supported device/document/trust matrix passes validation; unsupported combinations offer assisted handling |
| AUDIT01 | P0 | Trace actions | Staff actions and corrections are attributed; records cannot be silently rewritten |
| LIFE01 | P0 | Control retention | Eligible records deleted; holds justified; restored backups do not resurrect deleted records |
| UX01 | P0 | Use mobile accessibly | Permission denial, enlarged text, screen reader, poor camera and interrupted connectivity have usable paths |
| SEC01 | P0 | Prevent cross-hotel access | Direct identifiers, QR reuse, exports, support tools and background jobs enforce tenant/property boundaries |

Acceptance is specified for later implementation; none of these tests has been run against an application.

# Security and operating targets

Encrypt in transit and at rest, separate key administration, restrict decryption, and audit sensitive access. Use individual staff accounts, least privilege, strong authentication for privileged actions, shift/device session expiry and immediate offboarding. Do not place document contents in logs, crash reports or notification previews.

Threat review must cover substituted hotel QR codes, forwarded QR screenshots, identity theft, fraudulent staff requests, contact takeover, connector compromise and insider export. Showing the hotel address helps the guest recognize context but is not proof of physical presence. Rate-limit abuse without preventing assisted check-in. Define breach response, incident ownership and authority/guest notices according to applicable requirements.

| Proposed target | Measurement boundary |
| --- | --- |
| PMS result update p95 within 5 seconds | From committed verification to acknowledged PMS writeback; external downtime reported separately |
| Notification dispatch p95 within 30 seconds | From verification commit to provider acceptance; not carrier delivery |
| Authority dispatch p95 within 30 seconds | From eligible event commit to initial send on a healthy authorized connector; not official acceptance |
| Routine widget response p95 below 2 seconds | Platform request latency under agreed pilot load |
| Platform availability 99.5% monthly | Define exclusions and publish dependency impact separately |
| Recovery within 4 hours | Pilot recovery target; rehearse restore and reconciliation before launch |

Do not accept silent loss of committed verification/report obligations. Backup cadence alone is insufficient; recovery must reconcile obligations against PMS/provider/authority receipts. If reconciliation cannot guarantee completeness, expose the affected records for review.

These are proposed pilot objectives, not SLAs or measured performance. Latency targets must never encourage skipping identity checks or misreporting acknowledgement.

# Operational exceptions

| Situation | Required behaviour |
| --- | --- |
| No phone, inaccessible interface or denied camera | Private assisted Aadhaar/passport route; retain attribution and notice |
| Neither supported document available | Plugin incomplete; separate hotel process, not invented verification |
| Missing/uncertain address | Guest-declared label or validated exception; no fabricated address |
| Name/transliteration mismatch | Human review; preserve source and correction separately |
| Minor/guardian | Validated guardian procedure and applicable data rules |
| Group/shared room | Individual occupant records and required checks |
| Foreign/OCI guest | Applicable immigration record/report workflow |
| No-show/cancellation | Invalidate session; no arrival report |
| Room move/extension | Amend correct stay, not duplicate guest verification |
| Contact/messaging failure | Secure on-screen receipt; confirmed resend or assisted alternative |
| PMS/authority timeout | Pending, retry/reconcile and deadline escalation |
| Wrong evidence uploaded | Restrict access, handle deletion and incident assessment |
| Disputed verification | Open review; supersede/correct through controlled workflow |
| Legal hold | Record scope, owner, authority and review/expiry; no blanket indefinite retention |

# Pilot measurement and rollout

Proposed pilot: 3–5 hotels, one jurisdiction, one PMS and approximately 200 completed stays. Include real-world assisted, passport and Aadhaar cases; use synthetic identities until eligibility/security gates are passed.

Primary outcome: reduce unnecessary document copies while completing lawful check-in. Compare comparable guest groups with a pre-pilot baseline. Suggested targets are 30% lower median check-in time for eligible digital users; at least 90% completion of initiated supported journeys; zero unnecessary document copies; complete audit evidence for every sensitive disclosure; and all required reports within their deadlines through automated or approved manual routes.

Also track p95 journey time, assisted completion, abandonment reasons, document-method success, pending delivery age, complaint rate and unresolved duplicates. Define completion denominator before pilot and retain failed/unsupported sessions in analysis. A small pilot demonstrates usability, not security against rare attacks.

**Rollout:** discovery and policy validation → approved synthetic-data design/test → limited live pilot → measured expansion. A security incident, evidence mislabelling, cross-property disclosure or unresolved reporting-loss risk pauses the affected capability and invokes the approved fallback.

Proposed commercial model: hotel subscription plus transparent provider usage costs. No identity-data monetization and no charge to guests for exercising privacy choices. Validate willingness to pay through saved staff effort and compliance administration, without assuming market-size or revenue forecasts.

# Release gates and open decisions

| Gate | Required evidence | Accountable role |
| --- | --- | --- |
| Jurisdiction | Current property rules, accepted records, fields, deadlines and retention matrix | Hotel compliance owner with qualified review |
| Aadhaar | Approved legal verifier/platform arrangement and eligible method | Product/compliance owner |
| Passport | Supported country/document/device matrix and manual escalation procedure | Verification owner |
| PMS | Named vendor/version, authorized interface and end-to-end acceptance | Integration owner |
| Authority | Accepted manual channel or authorized tested connector; receipt definition | Hotel reporting owner |
| Privacy/security | Reviewed data flow, access matrix, retention/deletion, incident and recovery exercises | Security/privacy owner |
| Operations | Trained shifts, escalation contacts, accessible fallback and support | Hotel manager |
| Live pilot | No unresolved critical defects and signed operational acceptance | Product owner and pilot hotel |

The first decisions are **pilot city/state, named PMS and whether an authority connector already exists**. Also confirm foreign-guest scope, passport hardware/provider, legal verifier entity, hosting constraints, staffing and budget.

Core pilot may proceed with approved manual reporting if direct integration is unavailable, but must not be advertised as real-time police database synchronization. If Aadhaar eligibility is unresolved, do not claim a complete dual-document launch; a narrower passport-only trial would require an explicit scope decision.

DPDP commencement is phased; most substantive processing provisions are scheduled eighteen months after 13 November 2025. Build the privacy controls into the design while validating which provisions apply at launch. [India Code DPDP Act and commencement](https://www.indiacode.nic.in/bitstream/123456789/22037/1/a2023-22.pdf)

Local record obligations can differ. The published Delhi licensing order is an example of property record requirements, not a nationwide rule. [Delhi Police licensing order](https://delhipolice.mha.gov.in/StandingOrderFiles/49977_Lic%20and%20legal%2035-2022.pdf)

This PRD defines the intended product and release evidence. It does not replace jurisdiction-specific legal review or imply that a public nationwide police API exists.

# Design reference

The retained v1.2 image illustrates mobile capture and embedded PMS placement only. It predates the current address-sharing, hotel QR, guest-notification and authority-delivery requirements. The screen specification and access table in this PRD are authoritative. All image identities are fictional.

The next UI revision should show six views: hotel QR, guest Aadhaar/passport choice, capture, review including address provenance, guest receipt, and the PMS result with independent notification/report statuses. Restricted fields need a Request access action and reason, not a Show all button.

![Earlier mobile concept](../assets/stayproof-mobile-v1.2.png)

