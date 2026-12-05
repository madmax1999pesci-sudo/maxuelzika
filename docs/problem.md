# The problem

## The business

**Palmetto Coat Painting Co.** (fictional) is a residential painting company in Miami-Dade with an owner, an office manager and two crews of two painters. Most jobs are interior repaints of condos and houses, plus stucco exteriors. A typical job costs $2,500–$12,000.

## How quotes are made today

1. The owner visits the home and writes room sizes, ceiling heights, door and window counts, and wall condition in a notebook.
2. Back at the office, they type the numbers into an Excel sheet. The sheet's formulas have been edited many times and nobody fully trusts it.
3. The office manager copies the totals into a Word template, fixes the formatting, exports a PDF and emails it.

**What it costs:**

- 45–60 minutes of work per quote, at about 12 quotes a week.
- Quotes reach the client 2–3 days after the visit. Slow quotes lose jobs to competitors who answer the same day.
- Two people can quote the same house differently. Minimum charges, rush fees and travel fees get forgotten.
- Nobody can see which quotes are still open or how much they add up to.

## What version 1 must do

1. **Guided quote form:** client details, then rooms (measurements, condition, what gets painted), then optional exterior work, then job options.
2. **Pricing rules built in:** every rule in [pricing-rules.md](pricing-rules.md), with the total updating live as the form is filled in.
3. **Branded proposal:** a clean web page with scope, itemized price, timeline, deposit, terms and signature lines.
4. **PDF:** print or save the proposal as a PDF from the browser.
5. **Shareable link:** a link that opens the same proposal on the client's device, with no account and no server.
6. **Saved quotes:** a list of quotes saved in this browser, with status (draft, sent, accepted, declined) and the open total.
7. **Resources page:** links to the documentation the project relies on.

## Out of scope for version 1

- Accounts, a database or syncing between devices (quotes live in the browser's local storage).
- E-signatures, payments and sending email from the app.
- Commercial jobs, wallpaper and cabinet refinishing.
