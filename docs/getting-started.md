# Local setup and walkthrough

Run these commands from `stayproof-app/`. Requires Node.js 22.13.0+ and npm.

```sh
npm ci
npm run build
```

For a fresh local database only:

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_chemical_maddog.sql
```

Start the loopback-only preview:

```sh
npm run dev -- --hostname 127.0.0.1
```

If port 5173 is occupied, append `--port 5174`. Open the printed URL. Local sign-in is simulated; do not expose this development server publicly. Preserve `.openai/hosting.json`: the Vite configuration imports it. It contains deployment identifiers and binding names, not provider secrets. Do not create a second site to repair missing local metadata.

## Demo walkthrough

1. Hotel → Verify a guest → choose specimen → Generate invitation QR.
2. Continue as guest → choose Aadhaar/passport → confirm fictional contact → review and consent.
3. Switch to Hotel → open guest → confirm presenter match → record actual check-in.
4. Reporting → submit demo report. Authority → acknowledge or request correction.
5. Hotel → request DOB. Compliance reviews; guest approves optional sharing. Disclosure expires server-side.
6. Integrations → test, activate, pause or disconnect with a named handover owner.

Records persist locally. Role selection is a demonstration, not production authorization. No real identity or government data is sent. See [photo/scan guide](photo-and-scan-guide.md) and [implementation status](implementation-status.md).

## Checks

```sh
npm test
npm run typecheck
npm run build
```

The recorded earlier validation passed ten domain tests, type checking, build and the full browser journey. Documentation updates do not imply fresh production certification.
