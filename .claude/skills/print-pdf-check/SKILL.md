---
name: print-pdf-check
description: "Check the proposal's print and PDF output: page breaks, hidden buttons, layout on Letter paper. Use when the proposal page or print CSS changes."
---

# Print pdf check

Used by: ux-designer, pdf-export-developer, qa-tester.

1. Run the browser-e2e-check skill; it saves `proposal.pdf`.
2. Convert to images: `pdftoppm -png -r 60 /tmp/e2e/proposal.pdf /tmp/e2e/page` and look at every page.
3. Check: no buttons or navigation printed; header, client and price table on page 1; no table row split across pages; signature lines side by side; nothing cut off at the right edge.
4. Remember print CSS is in `@media print` in `app/src/styles.css`, and phone layouts must stay inside `@media screen` so they don't leak into print.
