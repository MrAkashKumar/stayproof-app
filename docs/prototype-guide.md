# StayProof connected prototype and wireframes

**Design review · 4 December 2026 · Based on PRD v2.1**

The interactive prototype in the conversation connects three perspectives to one fictional stay. It is a working design simulation, not a production application. No real camera, Aadhaar service, passport authentication, encryption service, SMS, PMS or police database is connected.

## Perspectives

- **Guest:** mobile document choice, evidence step, sharing preview, contact confirmation, consent, receipt, optional disclosure decision and disputed-verification flag.
- **Hotel:** an embedded existing-PMS booking experience with QR invitation, presenter comparison, check-in, delivery status, report correction, checkout, compliance requests and activity history.
- **Police / Authority:** a jurisdiction-scoped submitted-report inbox, acknowledgement, correction request and case-specific information request.
- **Wireframes:** twelve screen sketches with navigation to the corresponding perspective. Navigation preserves the current stay; it does not bypass verification gates.

## Walk through the connected flow

1. In Hotel, choose **Generate guest QR**, then **Continue as guest**. The QR illustration itself is intentionally not scannable.
2. Choose Aadhaar or passport. Complete the clearly labelled simulated evidence action.
3. Review name, address and its source. Confirm the demo mobile contact and sharing checkbox, then confirm sharing.
4. Continue at reception. Confirm the presenter match. Identity becomes verified for this hotel; arrival remains separate.
5. Confirm actual check-in and submit the required report.
6. Open the authority inbox. Request a correction, return to the hotel and resubmit. Acknowledge the corrected report in the authority view.
7. Choose the example case purpose and submit a scoped DOB request. Open hotel compliance review, validate the simulated authority and scope, and fulfil or deny it. Successful fulfilment reveals only the example DOB; expire access to hide it again.
8. Hotel-originated optional requests follow a separate reviewer step and then the guest's Allow/Decline decision.
9. Once the arrival report is acknowledged, record checkout and explore the separate departure-report lifecycle.

**Load completed example** skips setup for design review. **Start over** clears the fictional stay. Scenario controls expose camera unavailability, delayed messaging and an offline authority channel with manual-receipt fallback.

## Twelve-screen inventory

| Screen | Perspective | Purpose |
| --- | --- | --- |
| 01 Session QR | Hotel | Bind the invitation to property and booking |
| 02 Document choice | Guest | Aadhaar or passport only |
| 03 Evidence | Guest | Distinguish capture, credential checks and inspection |
| 04 Sharing preview | Guest | Confirm contact, scope and address provenance |
| 05 Presenter comparison | Hotel | Complete the required identity checks |
| 06 Receipt | Guest | Show shared details and independent delivery statuses |
| 07 Arrival | Hotel | Create the reporting obligation after actual check-in |
| 08 Submitted report | Authority | Review, acknowledge or request correction |
| 09 Correction | Hotel | Amend and resubmit with a new version |
| 10 Scoped request | Authority | Identify a case, purpose and single required field |
| 11 Restricted access | Hotel / Guest | Review authority, decide disclosure and expire access |
| 12 Departure | Hotel / Authority | Create a separate event and receipt |

## Visual and interaction decisions

Teal primary actions, restrained violet secondary highlights, readable status text, mobile-sized controls and responsive stacked layouts keep each next step visible. Routine reception shows name and address with provenance plus masked reference and statuses. Restricted details remain in a separate workflow. The authority inbox only receives submitted records in the demonstration.

Perspective switching is a review control, not real authorization. Production guest, receptionist, compliance-reviewer and authority accounts must have separate enforced permissions. Acknowledgement is a report receipt, not police clearance. Last four characters are a display reference, never authentication.

## Review evidence and limits

Browser review exercised the passport route through contact confirmation, consent, sharing, presenter match, check-in, submission, authority correction, hotel resubmission and acknowledgement. It also exercised authority scoped-request creation, compliance review, field fulfilment and expiry. A request-selector state restoration defect found during review was fixed and the request flow retested.

The twelve-screen map was inspected. Desktop guest sharing and 360-pixel guest/authority layouts were visually inspected in dark appearance. Other scenarios are available for exploration but were not all exercised end to end in this revision. Light appearance, formal accessibility, all Aadhaar and hotel-optional-request branches, device integrations, security enforcement and real delivery remain unvalidated.

The prototype uses one fictional guest and a simplified report policy. Multi-occupant stays, real request attachments, precise time-based expiry, official field requirements and production authentication remain governed by the PRD and later implementation.
