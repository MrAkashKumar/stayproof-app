# Implementation status — 4 December 2026

`stayproof-app` is the first runnable development implementation of PRD v2.4. The PRD remains the target specification; not every requirement is production-complete.

| Capability | Current implementation |
|---|---|
| Hotel dashboard/list | Persistent records, search, filters, masked specimen summaries |
| Hotel-bound QR | Random expiring token, refresh/cancellation, private-owner access |
| Guest journey | Mobile UI, specimen document choices, consent, simulated contact, receipt and dispute |
| Verification | Server enforces evidence, contact, consent and separate presenter confirmation |
| Stay/reporting | Separate arrival/departure events, submission, correction and acknowledgement |
| Restricted details | DOB request, reviewer decision, optional guest approval, server-enforced expiry |
| Authority | Submitted records only; request correction and purpose-based additional access |
| Integrations | Simulated test/activate/pause/disconnect, named handover and preserved pending work |
| Persistence | D1 per-owner workspaces with optimistic revision control |
| Audit | Capped demo activity history, not immutable |

## Validation

Ten domain tests cover consent gates, role restrictions, expired/replaced invitations, independent departure reporting, authority visibility, approval and expiry, guest isolation, disconnect and disputes. TypeScript checking passed. Browser testing completed invitation → passport specimen → consent → presenter match → check-in → reporting → authority acknowledgement. Records persisted after reload.

## Production gates

Independent staff/property authorization; separate public guest authentication; approved Aadhaar and passport validation; real contact verification and messaging; application-encrypted identity vault and key rotation; immutable access audit and retention/deletion; contracted PMS adapters and retry/reconciliation workers; jurisdiction-approved reporting; full payload versions; sensitive-disclosure read logging; broader localization, device/accessibility, load/security and recovery testing.

No real identity data should replace fixtures until these gates are satisfied. The role selector is a demo device, not production access control. No real police database is connected, and acknowledgements are not police clearance.
