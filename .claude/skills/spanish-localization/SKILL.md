---
name: spanish-localization
description: "Translate and localize client-facing text into natural Miami Spanish and wire it into the app. Use for any proposal or client text."
---

# Spanish localization

Used by: ux-designer, frontend-developer, copywriter.

1. Write Spanish that a Miami homeowner would expect from a local contractor: usted form, plain words, US number and date formats unless decided otherwise.
2. Keep trade terms consistent: walls = paredes, ceiling = techo, trim = molduras/zócalos, stucco = estuco, deposit = depósito, pressure washing = lavado a presión.
3. Never translate the client's name, address or the company name.
4. Put strings in one dictionary file (e.g. `app/src/i18n.js`) keyed by language, not scattered in components.
5. Have a second reader (copywriter or ux-designer) check every new string in context.
