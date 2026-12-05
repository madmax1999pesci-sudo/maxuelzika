# Palmetto Coat quote generator

A web app that turns a painting estimate into a branded proposal in about 5 minutes. Enter the client, the rooms and the job options; the pricing rules calculate the price live; then download the proposal as a PDF or send the client a link.

Palmetto Coat Painting Co. is a fictional business. See [../docs/problem.md](../docs/problem.md) for the problem and [../docs/pricing-rules.md](../docs/pricing-rules.md) for every pricing rule.

## What it does

- **Quotes list:** every saved quote with its status (draft, sent, accepted, declined), the open total and the win rate.
- **New quote:** client details, rooms (size, doors, windows, surfaces, condition), stucco exterior, travel zone, rush, discounts and notes, with the price updating as you type.
- **Proposal:** a branded page with scope, itemized prices, deposit, timeline, terms and signature lines.
- **PDF:** the Download PDF button opens the print window; choose "Save as PDF".
- **Client link:** Copy client link creates a link that opens the same proposal on any device, read-only. The quote is packed into the link itself, so nothing is uploaded. Only the client's name goes in the link (no phone, email or address), and the shared page tells the client to call to confirm it is genuine.
- **Resources:** every link the project relies on, linked from the header and footer.

Quotes are stored in the browser's local storage. They don't sync between devices, and clearing the browser's data deletes them.

## Run it on your computer

Needs [Node.js](https://nodejs.org) 20 or newer.

```bash
cd app
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

## Test it

```bash
npm test
```

Runs the 16 pricing engine tests in `src/pricing/engine.test.js`.

## Before using it with real clients

Fill in `src/brand.js`: company details, the Miami-Dade certificate of competency number, the EPA lead-safe firm number if certified, and the Florida lien law notice (s. 713.015) for jobs over $2,500, whose exact text should come from a lawyer. The app warns you on each proposal until the required items are set.

## Change the prices

Every rate, fee and percentage is in `src/pricing/rules.js`. Change a number, run `npm test` (update the expected numbers in the tests if a rate changed), and push. Company name, phone and email are in `src/brand.js`.

## Deploy on Netlify

No API key or environment variables are needed: the app is static.

1. Go to [app.netlify.com](https://app.netlify.com) and sign in with GitHub.
2. Click **Add new project → Import an existing project → GitHub**, then pick this repository.
3. Leave the build settings as they are. `netlify.toml` at the repository root sets base `app`, command `npm run build` and publish folder `dist`.
4. Click **Deploy** and wait about a minute.

Every push to `main` redeploys the site.

## Project layout

| Path | What it is |
| --- | --- |
| `src/pricing/rules.js` | All pricing numbers |
| `src/pricing/engine.js` | The pricing logic (no UI code, fully tested) |
| `src/pages/` | Quotes list, quote form, proposal and Resources pages |
| `src/lib/` | Local storage, client link encoding, routing and formatting |
| `src/brand.js` | Company details printed on proposals |
