# StayProof application

Private server-backed demo of the root PRD, using Vinext/React, Cloudflare Workers and D1/Drizzle. All guests and external systems are fictional.

## Run

Use Node 22+. Run `npm ci` and `npm run build`, then apply the migration once:

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_chemical_maddog.sql
npm run dev -- --hostname 127.0.0.1
```

Open the printed URL and use the local development sign-in. Hosted authentication uses Sites identity. Do not expose the development server publicly.

## Try it

1. Hotel: Verify a guest → generate invitation → Continue as guest.
2. Guest: choose Aadhaar/passport specimen, confirm fictional contact and consent.
3. Hotel: open guest → confirm presenter match → confirm actual check-in.
4. Reporting: submit demo report. Authority: acknowledge report.
5. Request DOB; Compliance reviews, then guest approves optional sharing. Disclosure expires after 15 minutes.
6. Integrations: test, activate, pause or disconnect with a handover owner.

Records persist after reload. Verified guest list supports search and filters. Mobile receipts and external adapters are simulations.

## Checks

`npm test` runs domain tests; `npm run typecheck` checks types; `npm run build` builds the application.

## Boundaries

Role switching demonstrates views within one signed-in owner's workspace; it is not independent production staff authorization. QR links require that owner's private-site access. There is no public guest onboarding, camera capture, real document validation, OTP, SMS, PMS or government integration. Do not enter real identity information.

DOB is excluded by server projections except during approved disclosure. Mutations enforce workflow rules and optimistic revision checks. Stored demo records are not application-envelope-encrypted. Production still requires a KMS-backed vault, real tenant/staff memberships, independent guest sessions, immutable audit storage, retention/deletion, provider approvals, contracted adapters, recovery and security review. Audit history is capped. Reports are not police clearance.

See the root PRD and `../docs/implementation-status.md` for scope and remaining work.
