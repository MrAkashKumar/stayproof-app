# Hotel Guest Privacy and Verification PRD

**Draft PRD v2.4 · 4 December 2026 · India pilot · Working name: StayProof**

StayProof is an identity-verification plugin inside a hotel’s existing property management system (PMS). The hotel displays a QR, the guest chooses Aadhaar or passport, and the plugin returns a hotel-specific result. Authorized reception users see the guest’s name and address, with other personal details restricted. The guest receives a mobile receipt. Eligible authority updates are sent through an approved connection with visible delivery status.

This specification supersedes v2.3 and adds market-validation gates and an evidence-based feature-priority review. It retains the owner list, masked identity cards, connector lifecycle and embedded wireframes. The canonical local document is PRD.md at the project root. It separates committed scope, proposed operating targets and unresolved launch dependencies. No production application, live integration or regulatory approval exists yet. See [India market assessment](docs/india-market-analysis.md) for dated research and source links.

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
| Hotel owner / authorized manager | Review verified guests and operational stay status | Explicitly assigned properties; same minimal identity fields as reception; ownership does not grant unrestricted document access |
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

# Hotel owner: Verified Guests list and identity summary

After all required evidence and presenter checks pass, add the guest to **Verified Guests** for the initiating property and stay. Opening the hotel QR, scanning a document or sharing fields alone must not add a verified entry. The owner can open this list from the existing PMS plugin and select a guest to view a readable identity summary card.

The requested “Aadhaar card with information” is represented as a **StayProof Aadhaar verification summary**, not a retained photocopy, government-issued digital card or replica. It shows the permitted information already shared for this hotel. Passport guests receive the equivalent passport summary. Do not display an Aadhaar logo, government endorsement or an unqualified authenticity claim for a manually inspected passport.

| Surface | Default visible information |
| --- | --- |
| Verified Guests list | Guest name, booking/stay reference, room if assigned by PMS, document type with permitted masked suffix, verification timestamp, identity status and separate stay status |
| Selected guest summary | Name, address and provenance, masked document reference, verification method/result, hotel/stay binding, verification timestamp and permitted operational statuses |
| Restricted details | DOB, parent/guardian and other collected attributes remain hidden; use the existing field-specific request workflow |

Keep addresses in the selected card rather than repeating them across every list row. Show a document suffix only when available and permitted from the supported evidence; otherwise show **Reference unavailable**. Do not collect a full number merely to create a suffix. Full Aadhaar numbers, raw card images, reusable credential QR codes and document photographs are not available in this routine owner view. Temporary presenter comparison remains a separate controlled workflow.

**List behaviour:** default to the selected property's current stays and today's verifications, with the active filter visible. Allow authorized searches by guest name or booking reference and filters for date, Aadhaar/passport and stay status. Provide a separately labelled retained-history view under the applicable retention policy. Do not offer cross-hotel identity lookup or use names/document suffixes to merge records. Each occupant/stay verification has a stable record ID; duplicate delivery updates the same entry rather than adding another guest.

**Status behaviour:** display identity verification, actual check-in, PMS writeback, mobile receipt and authority delivery independently. If a result is disputed, expired or revoked, replace the green status with the actual state, remove it from the currently verified filter and retain the permitted audit history. A previous stay's successful verification does not automatically verify a new stay. When PMS synchronization is delayed, show the latest known update time and a pending-sync label; do not fabricate a successful writeback.

**Owner access:** scope list queries, search results, counts and cards to assigned properties on every request. Record identity-card access and approved disclosures. Notify the guest of the hotel sharing scope during review and include owner/authorized manager access in that explanation. Routine bulk identity exports and raw-document downloads are unavailable; any required register export uses the separately approved minimal-field reporting workflow. Cache expiry, session sign-out and permission removal must prevent subsequent retrieval of protected records.

## Owner list and card wireframe

```text
Hotel Lotus / StayProof / Verified Guests
Property: Hotel Lotus       Filter: Current stays + verified today
[Search guest name or booking] [Date] [Document] [Stay status]

Guest       Booking  Document          Identity       Stay
Meera Rao   204      Aadhaar •••• 4821  Verified       Checked in
Arun Sen    205      Passport •••• 7K42 Verified       Arrival pending
                                               [View summary]

Selected guest — StayProof verification summary
Meera Rao                         Aadhaar •••• 4821
Hotel Lotus · Booking 204 · verification record SP-DEMO-204
Address: 14 Sample Road, Demo City
Source: credential-sourced · fictional example
Method: signed-credential verification · simulated
Verified at: displayed date/time and timezone
Stay: Checked in   Mobile receipt: Delivered   Report: Pending
[Request a specific detail] [View access history]
DOB / parent or guardian / other attributes: Restricted
Not an Aadhaar card copy. All names and references here are fictional.
```

On mobile, list rows become stacked guest cards with name, masked reference, status and **View summary** as the primary action. Show an honest empty state when nobody has completed verification, a retry state for loading failures and a clear access-denied state for unauthorized properties. This wireframe is a new requirement; the existing clickable prototype does not yet implement the owner list.

# Controlled disclosure and guest rights

A request identifies requester, recipient, fields, purpose, governing basis, stay/case reference and access duration. Validate role/jurisdiction and require the designated approver where applicable. Optional additional sharing requires the guest’s decision. A valid statutory demand follows its own reviewed legal process and notification rules.

Proposed request states: requested, awaiting review/guest decision, approved, denied, expired, fulfilled. A request cannot approve itself when independent review is required. Decryption/access is enforced server-side for the approved fields only. Log read/export events, not just button clicks. Allow emergency handling only under documented criteria, named accountability and retrospective review.

Guest receipts support correction, access history, withdrawal of optional storage/sharing and complaints. Verify the requester before revealing receipt contents or changing a contact. Withdrawal does not imply erasure of independently required official records. Explain the specific retention reason and applicable remedy.

Set a retention schedule per transient input, credential record, register, report/receipt, audit event and legal hold before live collection. Each category needs purpose, owner, duration/trigger and deletion method. Resolve Aadhaar onward-sharing deletion obligations against register retention before launch; relabelling a copied credential does not resolve the issue. Track downstream deletion where required, backup expiry and deletion reapplication after restore.

# Mobile notifications

Capture a guest-selected mobile contact and confirm control before delivering detailed identity/stay information. It is not assumed to be the Aadhaar-linked number, and phone OTP proves contact control rather than identity. Guest can use secure on-screen receipt and assisted handling if mobile delivery is unavailable; record the exception rather than sending to an unverified contact.

On successful hotel-specific verification, dispatch one logical receipt notification. Default preview: **Your hotel verification update is ready.** The secure receipt states **Your identity was verified for Hotel Lotus**, with time, shared name/address, masked reference, method and current report status. Detailed SMS naming the hotel is a separate guest preference.

Distinguish scan-start, verification success, extra-field request, disclosure completed and report acknowledgement notifications. Do not send a success notice for a scan, partial check or failed verification. Retries use the same logical event; guest-requested resends are rate-limited and attributed. Never claim carrier delivery without confirmation.

For applicable completed Aadhaar offline-verification requests, provide a success or failure outcome notice and grievance route under the approved OVSE workflow. This is separate from the later hotel-specific verification receipt: a successful credential check must not imply completed presenter comparison or check-in. Choose an approved digital or paper acknowledgement when mobile delivery is unavailable; avoid sensitive failure detail in notification previews. [UIDAI OVSE terms](https://uidai.gov.in/images/ApplicationFormandTC.pdf)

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

# Easy plug-in, configuration and plug-off

## Product promise and boundaries

**Keep the hotel's and authority's existing software. Connect StayProof through a supported adapter, configure it without routine coding, and disconnect without losing ownership of pending work.** Hotel and authority connections are independently managed. A hotel may connect its PMS while authority reporting uses an approved manual channel. Disconnecting an authority connection does not erase the hotel's verification records or disable its PMS.

“Plug-in” means a prebuilt, tested connector for a named product/version and authorized interface. It is not a promise of one universal installer for every vendor. Unsupported software needs a scoped adapter project or an explicitly labelled assisted workflow. A separate StayProof console is a fallback, not an embedded integration. The authority institution must authorize its connection; a hotel administrator cannot grant access to police software.

| Connection option | Intended experience | Required boundary |
| --- | --- | --- |
| Vendor-supported extension | Verify guest and status panel inside a PMS booking; report review inside existing authority software where supported | Vendor extension mechanism, scoped permissions and supported version |
| Approved API/event adapter | Existing software sends eligible events and receives scoped results/receipts | Documented contract, authentication, identifiers and reconciliation |
| Secure launch and return | Existing application opens a hotel/stay-bound StayProof task and returns to the source record | Short-lived authenticated context; no identity data in URLs |
| Approved import/export | Authorized staff transfer a prescribed report package and reconcile official receipts | Label as assisted/batch, never real-time synchronization |
| No approved interface | Use a supported separate workflow while pursuing vendor approval | No direct database writes, credential sharing or unapproved screen scraping |

Start with one named PMS adapter and one approved reporting route. Expand the connector catalog only after each vendor/version passes its own compatibility and operational checks. The authority-side demo remains a design reference until the receiving institution accepts the workflow.

## Simple setup wizard

An **Integrations** screen shows separate cards for Hotel software and Authority reporting. Each card names the connected system, property/jurisdiction, connection state, permission scope, last successful exchange, oldest pending item and responsible contact. Routine reception cannot see credentials or change connectors.

1. **Choose software:** select vendor, deployment/version and property. Display supported capabilities and limitations before authorization.
2. **Authorize:** the responsible administrator uses the vendor-approved authorization method with minimum permissions. Authority authorization is completed by the responsible institution. Store secrets in managed secret storage, never ordinary settings or logs.
3. **Map records:** use reviewed defaults for property, booking, individual occupant, arrival/departure and permitted fields. Preview recipient-specific payloads. Missing or ambiguous mappings block activation; names and document suffixes are not matching keys.
4. **Test safely:** use fictional records in an approved test environment. Check permissions, booking binding, supported events, writeback and receipt semantics. If no sandbox exists, require an agreed controlled validation procedure; do not send fake reports into a live authority system.
5. **Review and activate:** show data destinations, enabled events, reporting owner/backup, fallback, supported version and test results. Explicit activation by the authorized administrator starts live processing only after release gates pass.

Proposed usability target: once vendor access, policy and credentials are ready, a trained administrator completes a supported connector's configuration within 15 minutes without developer assistance. This excludes procurement, institutional approvals and new adapter development; measure it during the pilot, not as a delivery guarantee.

## Lifecycle and safe disconnection

Store administrative lifecycle and connection health separately. Administrative states are Not connected, Draft, Testing, Ready, Active, Paused, Disconnecting, Disconnected and Removed. Health may be Healthy, Degraded, Reauthorization required, Permission denied, Dependency unavailable or Reconciliation required. The table below includes both lifecycle actions and health conditions; do not implement them as one mutually exclusive status. For example, a deliberately paused connector is not necessarily unhealthy.

| State/action | User-visible meaning | Required behaviour |
| --- | --- | --- |
| Not connected / Draft | No live integration | Configuration and tests only |
| Testing / Ready | Checks pending or passed | No live processing until explicit activation |
| Active | Authorized processing enabled | Show delivery status independently of connection health |
| Degraded | Some exchanges failing | Preserve work, show affected capability, retry safely and alert owner |
| Pause transfers | Temporary outbound/inbound processing pause with scope shown | Stop external exchange; preserve known work and bounded internal queues; state whether source events can still be captured |
| Reauthorization required | Credential invalid, expired or revoked | Stop unauthorized calls; alert owner and use approved fallback |
| Disconnecting | Transfer cutoff and handover in progress | Stop new connector sessions, inventory in-flight/unknown work and settle or assign it |
| Disconnected | Credentials revoked and external exchange stopped | Retain only permitted history; identify unresolved obligations and responsible owner |
| Removed | Connector configuration removed after handover | Apply data policy separately; do not represent removal as deletion of official records |

**Pause, disconnect and delete data are distinct actions.** Pausing must explain whether new source-system events will be missed and how they will be recovered. Queue capacity and deadline alerts prevent indefinite silent accumulation. Resume reconciles the source and pending work before replaying events, preserving original event identifiers and occurrence times.

Before planned plug-off, show an impact summary: affected properties/capabilities, open guest sessions, pending PMS writes, unsent reports, unknown submission outcomes, receipts and deadlines. The administrator selects **finish pending transfers** or **stop transfers and hand work to the named owner**. These are explicit choices; do not continue sending after the selected stop cutoff. Existing guest sessions must either finish under an explicitly disclosed drain policy or expire with a clear retry/assisted path. Never mark an interrupted session verified.

Unknown submission outcomes need recipient reconciliation before any manual resubmission. Record the handover owner, item identifiers, official references and next actions in a minimal access-controlled package. A handover is not successful delivery. Required reporting obligations remain visible after disconnection; uninstall must not silently abandon them.

On completed disconnection, revoke tokens/keys, disable callbacks/subscriptions and invalidate outstanding connector launch links. Reject late callbacks under revoked authorization. If remote revocation cannot be confirmed, block locally, mark **remote revocation pending** and assign resolution; do not display fully disconnected success. Historical verified results remain historical facts, while freshness/writeback/connectivity indicators show the interruption.

An emergency security stop must block traffic immediately without waiting for queue drain or handover approval, then trigger owner-led recovery. It preserves audit evidence and outstanding obligations. The normal disable control must not become a security bypass.

Reconnecting requires authorization and compatibility checks again. Reconcile event histories and deduplicate against both automated and approved manual submissions. A new adapter version or credential must not create new logical stay/report records. Removing StayProof cannot delete data already lawfully held by another system; local retention, deletion, holds and export follow the agreed policy independently.

Replacing a connector requires a recorded cutover point and one active delivery owner per event. Do not automatically replay historical stays or redirect queued reports to a new recipient. Include pending corrections and restricted-access requests in the handover inventory. Configuration templates must exclude credentials, institutional authorization and property-specific identifiers; test and production environments remain separate.

## Easy modification and maintenance

- Keep business rules separate from vendor adapters: approved field maps, jurisdiction profiles, notification language and reporting routes are versioned configuration, not routine custom development.
- Offer safe presets and a preview of changes. Prevent removal of mandatory fields and addition of unapproved recipients/fields. Higher-risk permission or jurisdiction changes require the responsible owner’s review and renewed authorization where necessary.
- Save drafts, validate, compare old/new values, approve and publish. Record actor, reason, effective time and version. In-flight events retain their original schema/policy snapshot; failed events are not silently rebuilt using a new mapping.
- Provide a capability matrix per connector: launch, guest mapping, status writeback, arrival, departure, corrections, receipts and reconciliation. Show unsupported capabilities explicitly.
- Release adapter updates through test validation and staged rollout. Maintain supported vendor versions, migration instructions, compatibility alerts and a last-known-good rollback path. Rollback does not retract disclosures or official submissions already made.
- Give operations a redacted health view with failure category, affected property, deadline, retry/reconcile action, last success and owner. Separate technical support access from permission to read identity details. Log exports and restrict diagnostic bundles.
- Allow independent repair of PMS writeback, guest messaging and authority reporting. A failed reporting connector must not trigger a repeat identity scan or overwrite a completed stay.

## Connector administration wireframes

```text
Integrations                          Property: Hotel Lotus
Hotel software                        Authority reporting
[Vendor / version]                     [Approved system / jurisdiction]
State: Active                         State: Degraded
Last exchange: timestamp               Oldest pending: timestamp
Capabilities: View                     Reporting owner: named contact
[Configure] [Test] [Pause]              [Review pending] [Retry/reconcile]
[Disconnect]                          [Configure] [Disconnect]

Setup: Choose → Authorize → Map → Test → Review → Activate
Change preview: permitted fields | destination | events | version
```

```text
Disconnect authority connection
Transfer cutoff: displayed time and scope
Pending: unsent / unknown outcome / correction / acknowledged
Owner + backup: required for unresolved work
( ) Finish permitted pending transfers, then revoke
( ) Stop transfers now and hand over unresolved work
[Review handover] [Confirm disconnect] [Cancel]
Result: local access blocked / remote revocation confirmed or pending
Data retention and deletion are managed separately.
```

These administration wireframes extend the PRD; the existing clickable guest/hotel/authority prototype does not yet implement this connector-management console.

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
| MSG02 | P0 | Understand a completed evidence-check outcome | Applicable Aadhaar requests have success/failure acknowledgement and a grievance route; outcome notices do not falsely imply hotel verification or physical arrival |
| PMS01 | P0 | Stay in current software | Launch and result belong to originating booking/occupant; duplicate callbacks create no duplicate stays |
| OWNER01 | P0 | See verified guests | A guest enters the property/stay list only after required identity checks pass; scan-only, abandoned and presenter-pending sessions do not appear as verified |
| OWNER02 | P0 | View a masked identity summary | Card shows shared name/address with provenance, permitted masked reference, method and time; no full number, raw credential QR or document copy is exposed through UI/API/export |
| OWNER03 | P0 | Find the correct stay | Name/booking search, filters and counts enforce property scope; repeat stays remain separate and duplicate events update the same verification record |
| OWNER04 | P0 | Trust current status | Disputed/expired/revoked results leave the currently verified filter; identity, stay, synchronization, message and report states remain independent |
| OWNER05 | P0 | Use the owner list accessibly | Desktop and mobile support readable cards, keyboard/screen-reader navigation, empty/error states and explicit restricted-detail requests; owner role does not bypass disclosure policy |
| REP01 | P0 | Meet reporting duties | Required reports have deadline/owner and truthful manual/automatic status; no-show creates no arrival report |
| REP02 | Conditional | Update authority live | Approved connector tested end to end; timeout remains pending; duplicate retry reconciles to one logical event |
| CHIP01 | Conditional | Authenticate ePassport chip | Supported device/document/trust matrix passes validation; unsupported combinations offer assisted handling |
| AUDIT01 | P0 | Trace actions | Staff actions and corrections are attributed; records cannot be silently rewritten |
| LIFE01 | P0 | Control retention | Eligible records deleted; holds justified; restored backups do not resurrect deleted records |
| UX01 | P0 | Use mobile accessibly | Permission denial, enlarged text, screen reader, poor camera and interrupted connectivity have usable paths |
| SEC01 | P0 | Prevent cross-hotel access | Direct identifiers, QR reuse, exports, support tools and background jobs enforce tenant/property boundaries |
| INT01 | P0 | Connect supported existing software | Catalog names vendor/version, supported capabilities and limitations; unsupported software cannot activate as a working automated integration |
| INT02 | P0 | Set up without routine coding | Guided setup validates permissions, identifiers, field preview and approved test exchange; templates contain no credentials or copied institutional authorization |
| INT03 | P0 | Pause either connection independently | Pause authority transfers without changing completed identity or hotel booking records; intake behaviour, pending work and deadlines remain visible |
| INT04 | P0 | Disconnect without losing obligations | Impact review inventories sessions, writebacks, reports, unknown outcomes, corrections and access requests; every unresolved item has a recorded owner/disposition, never false delivery success |
| INT05 | P0 | Stop compromised access immediately | Emergency stop blocks local traffic immediately, attempts remote revocation and assigns recovery; remote revocation uncertainty remains visible |
| INT06 | P0 | Reject stale integration activity | Revoked launch links and late/replayed callbacks cannot complete a new stay, duplicate a report or disclose across properties |
| INT07 | P0 | Reconnect or change vendor safely | Reauthorize and confirm property/institution; reconcile unknown outcomes and manual receipts; maintain stable event IDs and one delivery owner at cutover |
| INT08 | P0 | Modify settings safely | Preview, validate and version changes; designated review gates policy expansion; existing events retain their applicable configuration snapshot |
| INT09 | Conditional | Connect existing authority software | Institution-authorized interface, supported schema, rejection handling and official receipt semantics pass end-to-end acceptance before automated activation |
| INT10 | P0 | Remove the plugin cleanly | Ordinary PMS booking functions continue; removal does not erase official records; completion record states revocation, handover, retained data and deletion schedule |
| INT11 | P0 | Maintain supported adapters | Compatibility validation and staged upgrade/rollback preserve committed work; unsupported vendor upgrades produce actionable alerts |
| INT12 | P0 | Diagnose without exposing identity | Health, lifecycle and individual delivery states remain distinct; support bundles exclude credentials, raw documents and identity payloads |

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

**Verifier-model gate:** confirm the hotel's, chain's and StayProof's respective roles before selecting the Aadhaar architecture. UIDAI states that offline verification cannot be performed on behalf of another entity. Do not presume that one StayProof registration covers all independent hotels; validate the applicable technology-provider arrangement and data flow. [UIDAI OVSE guidance](https://www.uidai.gov.in/en/ovse)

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

# Market validation and feature-priority review

Research dated 4 December 2026 found direct competition and native PMS substitution. QR check-in, selective sharing and a verified-guest list are not novel claims. [YCS's November 2026 announcement](https://www.yanoljagroup.com/en/press_release/view?id=1590) is a particularly relevant incumbent signal. The linked [market report](docs/india-market-analysis.md) distinguishes official evidence, vendor claims and untested commercial hypotheses.

**Positioning to test:** keep the existing PMS, reduce repeated guest entry, limit unnecessary identity exposure and make unfinished verification/reporting work actionable. Start with one named PMS and jurisdiction. OYO and national chains are potential later partners, not confirmed customers or assumed open integrations.

The Aadhaar/passport-only scope remains unchanged. OYO's published policy also accepts driving licence and voter ID, so discovery must measure unsupported-document arrivals and the effectiveness of the hotel's separate lawful process. Adding other identity methods requires a separate scope decision and validated verification route. [OYO policy](https://www.oyorooms.com/guest-policy/)

The following are **prioritized proposals for design-partner validation**, not a promise to implement every feature:

| Priority | Proposed refinement | Evidence needed before commitment |
| --- | --- | --- |
| First pilot | One Needs attention queue for incomplete occupants, disputed verification, PMS-writeback failure and report deadlines | Reception/manager tests show fewer missed actions; each item has an owner and next step |
| First pilot | Assisted mode with readiness check for app/device/connectivity and approved language support | Completion and fallback measured for guests unable to self-serve |
| First pilot | Per-occupant readiness, guardian/minor handling and booking-name discrepancy review | Family/group, different booker and transliteration cases pass without false identity success |
| First pilot | Property policy-readiness card: accepted routes, source/effective date, fallback, reporting owner | Property confirms applicable policy rather than relying on a generic nationwide template |
| First pilot | Aggregate workflow-value measurements | Baseline vs pilot staff-active time, guest elapsed time, duplicate entry, failure rate and support cost |
| Next | Booking-bound pre-arrival preparation and separate adult group invitations | Reduces desk work without implying physical arrival or bypassing individual consent |
| Later | Additional PMS adapters, document types and chain administration | Paid demand and approved interfaces justify ongoing maintenance |

Do not expand into a consumer identity wallet, biometric database, room-key/payment platform or broad police search to match competitor feature lists. No new screen or integration is implemented by this planning update.

**Commercial validation gate:** obtain a baseline at each pilot property, compare against its currently available PMS features, disclose the proposed paid price before the trial, and measure paid continuation and contribution after variable support/provider costs. Free trial participation alone is insufficient. Saved staff minutes represent capacity, not guaranteed payroll savings.

The earlier approximately 200-stay pilot is an initial usability exercise. For commercial comparison, the market plan proposes at least 100 baseline check-ins per property where volume permits, followed by comparable pilot observations; determine the necessary sample using actual variation. Suggested additional thresholds are paid continuation at 3 of 5 properties, 30% lower median staff-active handling time without worse p90, and positive unit contribution. These are proposed decision thresholds, not measured results or guarantees. Existing security and reporting release gates still apply.

# Design reference

The retained v1.2 image illustrates mobile capture and embedded PMS placement only. It predates the current address-sharing, hotel QR, guest-notification and authority-delivery requirements. The screen specification and access table in this PRD are authoritative. All image identities are fictional.

The wireframes below specify the hotel QR, identity routes, sharing review, guest receipt, reception result, restricted-access review and authority reporting panel. The earlier image is visual inspiration only.

![Earlier mobile concept](assets/stayproof-mobile-v1.2.png)

# Wireframes

These low-fidelity wireframes define layout, visibility and transitions for PRD v2.1. They are static design specifications, not application code. Names, addresses and identifiers below are fictional. The hotel screens are embedded in its existing PMS; guests and authorized reviewers use separate role-appropriate views.

## Screen sequence

Hotel booking and QR → guest document choice → Aadhaar or passport evidence → review and share → reception presenter check → hotel-specific verification.

Successful verification creates the guest receipt and hotel result. Actual check-in separately triggers the configured arrival-report workflow. Protected-field requests are a separate authorized branch. Scanning a QR, capturing a document, or submitting a report must never be presented as a completed identity check or official acknowledgement.

## WF01 Hotel booking and session QR

**Actor:** reception. **Requirements:** QR01, PMS01.

```text
+------------------------------------------------------+
| Existing hotel software > Booking 204                 |
| Hotel Lotus                 Guest: Meera Rao          |
+------------------------------------------------------+
| StayProof                                            |
| Identity: Not started     Arrival: Not confirmed      |
|                                                      |
|                  [ SESSION QR ]                      |
|                  Hotel + booking bound               |
|                  Expires: [session expiry]            |
|                                                      |
| Ask the guest to scan using their phone camera.       |
|                                                      |
| [Generate / refresh QR]   [Assisted verification]      |
| [Cancel session]                                     |
+------------------------------------------------------+
```

The QR contains an opaque session reference, not identity details. Refreshing invalidates the previous session QR. An expired QR opens an expiry message with a route back to staff; it cannot complete verification.

## WF02 Guest mobile document choice

**Actor:** guest. **Requirements:** QR01, ID01, UX01.

```text
+----------------------------------+
| Hotel Lotus             Language |
| Central Road, Demo City          |
| Session: [masked reference]      |
+----------------------------------+
| Verify for this hotel            |
|                                  |
| Reception will see your          |
| name, address and result.        |
|                                  |
| [          Use Aadhaar         ] |
| [        Scan passport         ] |
|                                  |
| Privacy and recipients           |
| Get help                 Cancel |
+----------------------------------+
```

Only Aadhaar and passport are selectable. Display the property's identity before collecting evidence. Help offers an assisted route using one of these documents, or returns control to the hotel's separate lawful process.

## WF03 Present identity evidence

**Actor:** guest, with staff assistance where needed. **Requirements:** ID02, CHIP01, UX01.

### Passport route

```text
+----------------------------------+
| Back              Passport scan |
+----------------------------------+
| Place photo page inside frame    |
|                                  |
| +------------------------------+ |
| |                              | |
| |       PASSPORT SPECIMEN       | |
| |       Photo and data page    | |
| |                              | |
| +------------------------------+ |
| Hold steady / reduce glare       |
|                                  |
| [       Capture manually       ] |
| Retake                  Get help |
|                                  |
| Capture reads details.           |
| Verification follows.            |
+----------------------------------+
```

Auto capture occurs only when the image is readable. Camera permission is requested after the scan action. A permission error offers instructions and assistance. After capture, use the supported chip or approved manual route and label its result accurately. If an NFC step is required, explain the compatible device/reader requirement; do not loop indefinitely on unsupported hardware.

### Aadhaar route

```text
+----------------------------------+
| Back              Aadhaar check |
+----------------------------------+
| Share an eligible credential     |
| Recipient: Hotel Lotus           |
|                                  |
| Requested: name, address,        |
| permitted last four              |
|                                  |
| [ Continue to approved flow    ] |
| Use passport instead             |
| Get help                         |
+----------------------------------+
```

This is a handoff to the eligible credential flow, not an improvised Aadhaar OTP collection screen. Return to the same hotel session after the supported check.

## WF04 Review and share

**Actor:** guest. **Requirements:** DATA01, DATA02, MSG01.

```text
+----------------------------------+
| Back           Review and share |
+----------------------------------+
| Name                             |
| Meera Rao                        |
|                                  |
| Address                          |
| 14 Sample Road, Demo City        |
| Source: Guest-declared            |
| [Correct reading / address]      |
|                                  |
| Passport ending 7K42              |
| Evidence: Manual check completed |
| Presenter: Pending               |
|                                  |
| Recipient: Hotel Lotus           |
| Share: name, address, result     |
| Required records / retention     |
|                                  |
| Receipt contact: [mobile]        |
| [Confirm contact control]        |
|                                  |
| [ ] Confirm displayed sharing    |
| [       Confirm and share      ] |
| Retake                    Cancel |
+----------------------------------+
```

The button remains disabled until the applicable confirmation is complete. Address may instead be credential-sourced; never label guest entry as independently verified. Phone-contact confirmation is separate from identity authentication. Before any earlier remote upload, show the applicable processing notice and authorization; this screen must not conceal that processing.

## WF05 Reception result and presenter check

**Actor:** assigned reception staff. **Requirements:** ID02, DATA01, PMS01.

```text
+------------------------------------------------------+
| Existing PMS > Booking 204 > StayProof                |
+------------------------------------------------------+
| Name: Meera Rao                                      |
| Address: 14 Sample Road, Demo City                    |
| Address source: Guest-declared                       |
| Document: Passport ending 7K42                       |
| Method: Manual inspection                            |
|                                                      |
| Evidence: Passed                                    |
| Presenter: Pending                                  |
| Identity: Guest confirmation required                |
|                                                      |
| [Open controlled photo-comparison view]              |
| [Record presenter match]   [Mismatch / review]       |
+------------------------------------------------------+
| Protected details: DOB and other attributes locked   |
| [Request specific field]                            |
+------------------------------------------------------+
| Arrival: Not confirmed                              |
| [Confirm actual check-in]                            |
| Mobile receipt: Not triggered                       |
| Authority report: Not triggered                     |
+------------------------------------------------------+
```

The check-in action is enabled only when the applicable workflow requirements are satisfied. After presenter match and other required checks, show **Verified for this hotel and stay** with method and time. A mismatch enters review; a generic manager override cannot change failed evidence into success. Photo comparison is a controlled temporary exception to the normal name/address view.

## WF06 Guest mobile receipt

**Actor:** guest. **Requirements:** MSG01, AUDIT01.

```text
+----------------------------------+
| StayProof                Receipt |
+----------------------------------+
| Verified for Hotel Lotus         |
| [date and time]                  |
|                                  |
| Shared with reception            |
| Name and address                 |
| Verification result              |
|                                  |
| Passport ending 7K42              |
| Method: Manual inspection        |
| Presenter: Matched               |
|                                  |
| Mobile notification: Queued      |
| Arrival: Not confirmed           |
| Authority: Not triggered         |
|                                  |
| [        View access history   ] |
| [        Request correction    ] |
| This wasn't me                   |
+----------------------------------+
```

The phone notification opens this secure receipt. Its default preview is **Your hotel verification update is ready**. Notification delivery failure does not reverse verification. If presenter confirmation is pending, replace the success title with **Guest confirmation pending** and do not send a success message.

## WF07 Protected detail request and review

**Actors:** requester and separate authorized reviewer where required. **Requirements:** ACCESS01, AUDIT01.

```text
+------------------------------------------------------+
| Request restricted information                      |
+------------------------------------------------------+
| Guest/stay: Meera Rao / Booking 204                   |
| Requested field: [Date of birth v]                   |
| Purpose: [Approved purpose v]                       |
| Supporting rule / case reference: [              ]  |
| Requested duration: [Policy-limited duration v]      |
| Recipient: [Authorized recipient]                   |
|                                                      |
| [Submit request]   [Cancel]                          |
+------------------------------------------------------+
| Reviewer view                                       |
| Requester, field, purpose, basis and duration        |
| Guest decision: [Required / not applicable + basis]  |
|                                                      |
| [Approve scoped access]   [Deny with reason]         |
+------------------------------------------------------+
| Approved: selected field only, until [expiry]        |
| Read/export events recorded in the audit log        |
+------------------------------------------------------+
```

The review section is not available merely because someone requested access. Optional sharing needs the guest decision; statutory disclosure uses the validated legal route. Expiry removes access. Do not offer a Show all details button or imply that uncollected/prohibited data can be revealed.

## WF08 Authority reporting panel

**Actor:** authorized hotel reporting owner. **Requirements:** REP01, REP02, AUDIT01.

```text
+------------------------------------------------------+
| Existing PMS > Compliance > Reporting                |
+------------------------------------------------------+
| Property: Hotel Lotus                               |
| Recipient: [Competent authority]                     |
| Channel: [Approved connector / manual portal]        |
| Event: Arrival confirmed                            |
| Stay reference: [opaque reference]                   |
| Required deadline: [jurisdiction policy]             |
| Owner: [responsible employee]                       |
+------------------------------------------------------+
| Status: Submitted - awaiting acknowledgement         |
| Attempt: [timestamp]   Receipt: Not yet available    |
|                                                      |
| [View permitted payload]  [Reconcile delivery]       |
| [Open approved manual fallback]                     |
+------------------------------------------------------+
| Event history                                       |
| Prepared > queued > submitted > acknowledged         |
| Corrections retain original receipt/version         |
+------------------------------------------------------+
```

This panel is not unrestricted police database access. The recipient and payload come from the approved jurisdiction profile. A verification-only event is permitted only under an explicit accepted arrangement and must not claim arrival. Missing connection shows **Manual submission required**; a timeout remains pending.

## Failure and alternate states

| Screen | Condition | Visible response |
| --- | --- | --- |
| WF01–02 | Expired or wrong-property QR | Session unavailable; ask reception for a new QR |
| WF03 | Camera denied, glare or unreadable page | Specific correction guidance; assisted path |
| WF03 | Unsupported chip/device | Approved manual route with accurate method label |
| WF04 | Missing passport address | Separate guest-declared address entry |
| WF04 | Unconfirmed contact | Confirm control or use secure on-screen/assisted receipt |
| WF05 | Presenter mismatch | Review required; no final verified badge |
| WF06 | Message failure | Identity remains valid; delivery failed; controlled resend |
| WF07 | Request denied or expired | Field stays hidden; show reason where appropriate |
| WF08 | Endpoint timeout | Pending reconciliation; owner/deadline visible |
| WF08 | No approved connector | Manual submission required, never live-update success |

## Wireframe acceptance checklist

- Hotel QR, identity choice and evidence capture are visibly separate steps.
- Name/address source and sharing recipient are visible before confirmation.
- Consent, contact verification and identity verification have separate meanings.
- No routine full Aadhaar/passport number or raw document copy appears in the hotel result.
- Identity, presenter, stay, notification and authority statuses remain independent.
- Every protected-field request identifies scope, purpose, recipient and expiry.
- Mobile layouts retain primary actions, help and status text at narrow widths and enlarged text.
- Only approved staff can inspect protected records or submit/reconcile reports.
- A group booking requires individual occupant verification where applicable.
- Prototype shortcuts labelled Simulate do not become production permissions or bypasses.

See [prototype review guide](docs/prototype-guide.md) for the interactive walkthrough, tested paths and current design limitations.


## Connected prototype supplement — guest, hotel and authority

The expanded interactive design uses one shared fictional stay across three perspectives and a twelve-screen navigation map. Its screen numbers describe the connected walkthrough; WF identifiers above remain the canonical detailed wireframes. See [the prototype guide](docs/prototype-guide.md) for the full route and validation limits.

### Authority report review

```text
┌ Central District · authorized reporting desk ──────────────┐
│ Property scope: Hotel Lotus · jurisdiction mapped          │
│ Inbox: SP-204 · arrival · version 1 · awaiting review       │
├───────────────────────────────────────────────────────────┤
│ Reporting property | Guest name | Address + source         │
│ Masked document reference | Method | Actual stay event     │
│ [Acknowledge report]  [Request correction]                  │
│ Receipt acknowledgement does not mean police clearance.   │
└───────────────────────────────────────────────────────────┘
```

Only submitted records appear in this simulated inbox. Production report contents must follow the approved jurisdiction-specific schema and lawful field policy. A correction returns to the responsible hotel reviewer; resubmission creates a new version and requires a new acknowledgement.

### Scoped authority request and hotel review

```text
┌ Case-specific request ────────────────────────────────────┐
│ Stay: SP-204 | Case reference | Purpose | Requested field   │
│ Example: DOB only · defined recipient · limited duration   │
│ [Submit request]                                          │
├ Hotel compliance reviewer ────────────────────────────────┤
│ Validate requester, authority, purpose and field scope     │
│ [Fulfil validated request]  [Deny request]                 │
│ Approved response → requesting authority only             │
│ Expiry hides the field; access event remains in audit.     │
└───────────────────────────────────────────────────────────┘
```

A request alone never unlocks data. Hotel-originated optional requests follow a separate reviewer and guest decision flow. Production must enforce role separation independently of these demonstration controls. The demo's manual expiry action illustrates the required production time-based policy.

### Stay closure

```text
┌ Hotel booking SP-204 ─────────────────────────────────────┐
│ Identity: verified | Arrival report: acknowledged          │
│ [Record checkout]                                        │
│ Departure report: queued → submitted → acknowledged       │
│ Arrival receipt and audit history remain separate.        │
└───────────────────────────────────────────────────────────┘
```

The demonstration waits for arrival acknowledgement before allowing checkout to keep its single-event walkthrough simple. This is not a production requirement: real checkout must remain possible while arrival reporting retries continue, with independent durable event records and reconciliation.

Prototype controls for scenarios, role switching and loading examples are for design review only. The prototype performs no actual identity authentication, messaging, encryption enforcement or authority submission.

# Repository documentation and implementation handover

The [project README](README.md) is the entry point for the folder guide, application setup links and repository housekeeping. The [application README](docs/getting-started.md) documents installation, database migrations, local execution, tests, the demo walkthrough and integration limitations. The [implementation status](docs/implementation-status.md) records implemented workflows, validation evidence and outstanding production gates.

The current runnable application uses fictional identities and simulated external services. Its existence does not mean the production release gates in this PRD have been satisfied. Earlier wireframe/prototype limitations describe those design artifacts; consult implementation status for the executable application's behavior.

Documentation and repository acceptance criteria:

- Maintain the root README folder guide and working relative links to the PRD, application README and implementation status.
- Keep setup and test instructions synchronized with the application; distinguish successful checks from checks still pending.
- Exclude `.DS_Store` macOS metadata using both root and application `.gitignore` rules. These files are not deliverables; local recreation by Finder is possible.
- Keep real guest identity records and provider credentials out of documentation, sample data and source control.
- Update implementation status when a simulated provider is replaced with an approved live integration; retain explicit production gaps until verified.

## Application documentation and screenshot references

The application and its documentation now live together in `stayproof-app/`. See [README](README.md), [setup guide](docs/getting-started.md), [photo/scan guide](docs/photo-and-scan-guide.md) and [actual screenshot inventory](docs/screenshots/README.md). The scan illustration is a planned workflow; screenshots show the specimen-only implementation and do not demonstrate real camera or provider authentication.
