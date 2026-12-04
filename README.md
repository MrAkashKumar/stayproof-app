# StayProof

A privacy-focused guest verification layer for a hotel's existing property management system (PMS). The intended product lets a guest scan a hotel QR, present Aadhaar or passport evidence, review sharing and receive a hotel-specific verification receipt. Reception sees the permitted identity summary instead of routinely handling photocopies.

**Current status:** a runnable, server-backed development demo exists in this folder. It uses fictional guests and simulated identity, messaging, PMS and authority services. It is not ready for real identity data or production hotel use. No live deployment was completed; source upload and private publishing remain awaiting authorization.

[Product requirements and wireframes](PRD.md) · [Run the application](docs/getting-started.md) · [Implementation status](docs/implementation-status.md) · [Market analysis](docs/india-market-analysis.md)

## Application screenshots

Actual screenshots of the local demo using fictional identities. The pictured QR session was cancelled after capture. No real camera or identity provider is connected.

![Hotel dashboard](docs/screenshots/hotel-dashboard.jpg)

| Hotel invitation | Guest document choice |
|---|---|
| ![Hotel QR invitation](docs/screenshots/hotel-qr.jpg) | ![Guest Aadhaar and passport choices](docs/screenshots/guest-document-choice.jpg) |

![Passport specimen review](docs/screenshots/passport-review.jpg)

![Authority reporting demo](docs/screenshots/authority-reporting.jpg)

[Photo and scan guide](docs/photo-and-scan-guide.md) · [Screenshot inventory](docs/screenshots/README.md) · [Local setup](docs/getting-started.md)

### Planned photo and scan experience

![Planned capture sequence, not an implemented camera screen](assets/photo-scan-flow.svg)

Camera permission, photo framing, retake and approved evidence checks are planned requirements. Selecting a passport specimen currently skips capture and demonstrates review only. The scan guide documents recovery, image handling and release acceptance.

## Problem and intended outcome

Paper copies and unrestricted document scans expose more personal information than reception needs. Repeated entry also creates work and makes it difficult to distinguish verified identity, actual arrival and completed reporting.

StayProof aims to reduce unnecessary copies, keep hotel staff in their existing software and give guests visibility into what was shared. Required records and official reporting must still follow the property's approved policy. The first pilot targets one PMS and one jurisdiction; compatibility with every hotel or police system is not assumed.

## Who uses it

| User | Main responsibility | Intended access boundary |
|---|---|---|
| Guest | Present evidence, review sharing, receive receipt and raise disputes | Own stay/session |
| Reception | Start verification, compare the presenter and confirm arrival/departure | Assigned property and minimal guest details |
| Hotel owner/manager | Review verified guests and operational exceptions | Assigned properties; no automatic access to full documents |
| Compliance reviewer | Review restricted-field requests and reporting obligations | Approved purpose and field scope |
| Hotel administrator | Manage staff and supported connectors | Configuration does not override identity checks |
| Authority recipient | Receive approved reports and make valid scoped requests | Authorized jurisdiction, purpose and records |

The development role selector demonstrates these views within one owner's workspace. Independent staff and authority authorization is still a production requirement.

## End-to-end product journey

1. Reception starts a short-lived session for the correct property, booking and occupant, then displays its QR.
2. The guest scans it, checks the hotel identity and chooses Aadhaar or passport.
3. The approved route obtains and checks evidence. Camera capture or OCR alone does not authenticate a passport.
4. The guest reviews name, address, source labels, recipients and sharing information, and confirms control of the contact used for detailed receipts.
5. Required evidence and presenter checks complete before the result becomes **Verified for this hotel and stay**.
6. The hotel receives permitted fields and a masked reference. The guest's verification receipt is queued separately.
7. Staff confirms physical check-in. Applicable authority reports are submitted through an approved automated or manual channel.
8. Checkout, corrections, disputes and retention follow their own workflows, preserving reporting history.

Scanning is not verification. Verification is not check-in. Submission is not acknowledgement or police clearance. A last-four reference is only a display aid, never an authentication secret or a unique person key.

## Hotel view and restricted details

The Verified Guests list contains completed verification results and supports name/booking search and stay/document filters. Its summary shows shared name and address, address provenance, permitted masked reference, evidence method and timestamp. Identity, stay, PMS writeback, notification and reporting statuses remain separate.

The intended default does not expose a full Aadhaar/passport copy. DOB and other collected attributes require a field-specific purpose, valid basis, designated review and time-limited access. Optional extra sharing requires the guest's decision. A valid authority demand follows its own reviewed process. Parent/guardian information must not be assumed available or verified.

Production requirements include encrypted processing, least-privilege access, sensitive-read auditing and category-specific retention/deletion. The demo implements restricted DOB projection and expiry, but not the full encrypted identity vault or production audit/retention controls. Passport addresses collected separately are labelled guest-declared.

## Existing-software integration

StayProof is intended as a vendor-approved embedded plugin or secure launch-and-return flow, not a replacement for hotel billing, reservations or inventory.

The PRD defines a supported-connector catalog, authorization, property/occupant mapping, permitted-field previews, test exchanges and explicit activation. Hotel software and authority reporting have independent controls. Pausing, disconnecting and deleting data are different operations. Plug-off must identify pending sessions, writebacks and reports, assign unfinished work and revoke access without silently losing obligations.

Reporting routes to the competent approved authority, not automatically the nearest police station. Hotel and authority payloads may differ. Without an approved interface, a prescribed manual submission and reference-capture process is required; it must not be described as real-time police database synchronization.

## What works today

| Area | Development application | Remaining live dependency |
|---|---|---|
| Guest verification | Expiring QR, specimen Aadhaar/passport flows, consent and presenter gates | Approved evidence providers, real capture and contact verification |
| Hotel operations | Dashboard, verified list, masked summaries, check-in/out and attention queue | Production staff/property access and PMS binding |
| Extra details | DOB request, reviewer/guest decisions and server-enforced expiry | Complete attribute policy, lawful-request validation and sensitive-read audit |
| Receipt | Guest screen, dispute action and simulated delivery state | Secure public guest access and messaging provider |
| Reporting | Separate submission, correction and acknowledgement states | Approved authority schema, channel and delivery/reconciliation workers |
| Connectors | Simulated test, activate, pause and disconnect with handover | Contracted vendor adapters and credential lifecycle |
| Storage | Persistent D1 records and optimistic revision checks | Identity vault, key management, immutable audit and retention/recovery controls |

QR links currently require the private workspace owner's access. No camera, real Aadhaar/passport validation, OTP, SMS or government database connection is enabled. Use fictional data only. See [implementation status](docs/implementation-status.md) for the detailed boundary.

## Run locally

Requires **Node.js 22.13.0 or newer** and npm. Open Terminal and enter the application folder (keep the quotes because the path contains spaces):

```sh
cd "/Users/akash/Engineering/Codex-App-work/Aadhar auth app/stayproof-app"
node --version
npm --version
```

On another computer, replace this path with your checkout's `stayproof-app` folder.

### First-time setup

Install the locked dependencies and build the worker configuration:

```sh
npm ci
npm run build
```

For a fresh local database, apply the included migration **once**:

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_chemical_maddog.sql
```

If the local demo already works, skip this migration. Do not rerun this initial SQL against an existing schema.

### Start the application

```sh
npm run dev -- --hostname 127.0.0.1
```

Open **http://127.0.0.1:5173/**, or the URL printed in Terminal. If a sign-in screen appears, choose **Sign in to your workspace** to enter the simulated local account. Keep Terminal running while using the app; press **Ctrl+C** there to stop it.

If port 5173 is already in use, run:

```sh
npm run dev -- --hostname 127.0.0.1 --port 5174
```

Then open **http://127.0.0.1:5174/**. On subsequent runs, enter the app folder and run the start command; no reinstall, build or migration is needed for ordinary development startup. The dev server reloads source edits automatically.

Local records persist under `.wrangler/state`. Use fictional data only. The local sign-in and role selector are demo controls; do not expose this server publicly. Real identity verification, camera capture, SMS and external integrations are not enabled.

For common startup errors and the demo walkthrough, see [Local setup and troubleshooting](docs/getting-started.md).

From this folder, run checks with:

```sh
npm test
npm run typecheck
npm run build
```

Previously completed validation: ten domain tests, TypeScript checking, a production build and a browser journey through invitation, consent, presenter confirmation, arrival reporting and authority acknowledgement. Persistence was confirmed after reload. This does not establish production security, full PRD acceptance or broad device/accessibility coverage.

## Project structure

```text
stayproof-app/
  README.md              Product overview and illustrated guide
  PRD.md                 Canonical requirements and wireframes
  app/                   Screens, styles and server API routes
  lib/                   Workflow rules and field disclosure
  db/                    Database schema
  drizzle/               Database migrations
  tests/                 Domain tests
  worker/                Worker runtime entry
  scripts/               Development helpers
  docs/                  Setup, scan guide, research and status
    screenshots/         Actual demo screenshots and capture notes
  assets/                Concept images and planned scan illustration
```

The application uses React/Vinext, Cloudflare Workers, D1 and Drizzle. The stack is an implementation choice; the PRD defines the product requirements.

## Documentation and design

| Document | Purpose |
|---|---|
| [PRD.md](PRD.md) | Canonical v2.4 requirements, scope, wireframes, acceptance criteria and release gates |
| [Application README](docs/getting-started.md) | Local setup, demo walkthrough and implementation boundaries |
| [Implementation status](docs/implementation-status.md) | Implemented features, validation and production gaps |
| [India market analysis](docs/india-market-analysis.md) | Competitors, hotel-owner needs, pricing hypotheses and market approach |
| [Prototype guide](docs/prototype-guide.md) | Earlier design scenarios and wireframe review |
| [Earlier PRD](docs/stayproof-prd.md) | Historical reference, superseded by the root PRD |
| [Mobile concept](assets/stayproof-mobile-v1.2.png) | Earlier visual reference, not a current application screenshot |
| [Image prompt](docs/stayproof-mobile-image-prompt.md) | Supporting design-generation reference |

The [editable PRD Page](https://chatgpt.com/space/page_6b83fdb130788191b1378aef18c6ebc7) is an accompanying reference; the local root PRD remains canonical. Consult implementation status when older prototype notes differ from the runnable demo.

## Pilot priorities and non-goals

Before a live pilot, choose a city/state and named PMS; confirm the Aadhaar verifier model, passport route, property policy, authority recipient/channel and reporting owner. Complete security, access, retention, incident, recovery and assisted-flow acceptance before collecting live identities.

The PRD proposes 3–5 hotels in one jurisdiction, with baseline-versus-pilot measures for staff handling time, completion, unnecessary copies, reporting timeliness and paid continuation. These are validation plans, not measured commercial results. Further PMS adapters, languages and chain administration depend on evidence and approved interfaces. OYO and other brands are market references, not confirmed customers or integrations.

The current product scope supports Aadhaar and passport only. Unsupported guests must reach the hotel's separate lawful process without false verification. Full Aadhaar-number storage, biometric databases, guest scoring/blacklists, cross-hotel travel search and automatic police clearance are excluded.

## Repository housekeeping

Both root and application `.gitignore` files exclude `.DS_Store`. Finder can recreate these metadata files locally; the rule keeps them out of future commits. They are not application assets.

Keep secrets and real identity records out of source, fixtures, documentation and logs. Update the PRD for requirement changes, the application README for setup changes and implementation status for delivered capabilities. Keep relative documentation links working when folders move.
