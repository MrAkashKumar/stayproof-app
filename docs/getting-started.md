# Local setup and walkthrough

Requires Node.js 22.13.0+ and npm. Open Terminal and enter the application folder:

```sh
cd "/Users/akash/Engineering/Codex-App-work/Aadhar auth app/stayproof-app"
node --version
npm --version
```

Replace the path if your checkout is elsewhere. All commands below run from this folder. Install and build for first-time setup:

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

Open `http://127.0.0.1:5173/` (or the printed URL), then choose **Sign in to your workspace** if prompted. Keep the terminal process running. Press **Ctrl+C** to stop. On later runs, only the `npm run dev` command is required; the local database persists in `.wrangler/state`.

## Troubleshooting

| Symptom | Action |
|---|---|
| `node` or `npm` not found | Install a compatible Node.js release with npm, reopen Terminal and check versions |
| Cannot find `package.json` | Enter the `stayproof-app` folder before running npm |
| Port 5173 is already in use | Run `npm run dev -- --hostname 127.0.0.1 --port 5174` and open port 5174 |
| Missing `dist/server/wrangler.json` | Run `npm run build` before the first database migration |
| `no such table: workspaces` | Apply the included initial migration to the local database using the command above |
| Table already exists during migration | The initial schema is already present; do not repeat the initial migration or delete existing data |
| Missing `.openai/hosting.json` | Restore the existing project file from your checkout/backup; it is required by Vite |
| Browser cannot connect | Check Terminal for startup errors and use the exact printed URL; the process must remain running |
| QR opened on a phone does not reach this server | `127.0.0.1` points to the phone itself; use **Continue as guest** on this computer for the local demo |

Local setup does not require real Aadhaar, SMS or police credentials. It does not make those integrations live. Do not upload real identity documents to this demo.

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
