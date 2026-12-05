---
name: browser-e2e-check
description: "Run the app in a real browser and walk the main flow: create a quote, view the proposal, PDF, client link, quotes list. Use after any UI change and before every deploy."
---

# Browser e2e check

Used by: frontend-developer, pdf-export-developer, qa-tester, devops-engineer.

1. Build and serve: `cd app && npm run build && (npx vite preview --port 4173 --strictPort &)`.
2. Run the smoke test: `node ${CLAUDE_SKILL_DIR}/scripts/smoke.cjs http://localhost:4173 /tmp/e2e`. It needs Playwright (`require('playwright')`); if it's missing, say so instead of installing a different browser.
3. It prints each check and writes screenshots and `proposal.pdf` to the output folder. Open the screenshots and look at them.
4. Report pass or fail per check, plus any console errors.
