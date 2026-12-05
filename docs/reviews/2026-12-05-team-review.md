# Team review of version 1 (2026-12-05)

Four experts reviewed version 1 in parallel. All findings marked fixed shipped as version 1.1; the rest moved to [version 2](../requirements/v2.md).

| Reviewer | Finding | Severity | Outcome |
| --- | --- | --- | --- |
| Priya (QA) | A malformed client link showed a blank page | High | Fixed: links are checked field by field; an error screen replaces blank pages |
| Nadia (security) | Phone, email and address were inside every client link | Medium | Fixed: only the client's name travels in the link |
| Nadia (security) | Anyone could craft a branded fake proposal (for example with payment instructions) | Medium | Fixed: shared proposals say "call us to confirm; we never ask for payment through a link" |
| Nadia (security) | No security headers; the app could be framed | Medium | Fixed: CSP, X-Frame-Options, Referrer-Policy and more in `netlify.toml`, tested in a browser under the exact CSP |
| Raúl (pricing) | Stucco rate below the South Florida floor | Medium | Fixed: $2.75 → $3.25 standard, $3.30 → $3.80 premium |
| Raúl (pricing) | The $950 minimum absorbed the travel fee | Medium | Fixed: travel is added after the minimum |
| Raúl (pricing) | No exterior condition multiplier | Low | Fixed: good / fair / poor on the stucco line |
| Ruth (compliance) | No lead-paint handling for pre-1978 homes | Medium | Fixed: checkbox, surcharge (assumption), proposal note with the EPA "Renovate Right" pamphlet |
| Ruth (compliance) | Terms missing insurance, sales tax, deposit refund and hidden-damage wording | Medium | Fixed: Terms list rewritten |
| Ruth (compliance) | Placeholder license text printed on proposals | Medium | Fixed: license line prints only when set; the company sees a setup warning |
| Ruth (compliance) | Florida lien law notice (s. 713.015) needed on jobs over $2,500 | Medium | Partly: the app prints it when set and warns when missing; the exact text must come from a lawyer |
| Priya (QA) | Editing a sent or accepted quote silently changed its price | Low | Fixed: a price change sets the status back to draft, with a warning |
| Priya (QA) | Negative sizes and fractional doors accepted silently | Low | Fixed: inline warning on the room |
| Priya (QA) | Empty quote showed fees but a $0 total | Low | Fixed |
| Priya (QA) | Quote number year taken from the save date | Low | Fixed: uses the quote's creation date |
| Nadia (security) | Very large links could crash encoding | Low | Fixed: chunked encoding, 16 KB and 100-room limits |
| Priya (QA) | Saved and shared totals change if `rules.js` changes later | Medium | Version 2 |

## Needs a professional

- **Lawyer:** whether s. 713.015 applies to painting and the exact notice text; that the Recovery Fund notice (s. 489.1425) does not apply to a county certificate holder; the deposit refund wording.
- **Accountant:** that painting contracts get Rule 12A-1.051 lump-sum treatment (no sales tax charged to the client).
- **Miami-Dade Construction Trades Qualifying Board:** exact certificate wording, and whether cities require the number on contracts.
