---
name: react-feature-development
description: "Build or change a feature in the React app in app/ following project conventions. Use for any code change in app/src."
---

# React feature development

Used by: software-architect, frontend-developer, pdf-export-developer.

Conventions:
- Pricing logic lives only in `app/src/pricing/` with no React imports. Numbers live only in `rules.js`.
- Pages in `app/src/pages/`, helpers in `app/src/lib/`, styles in `app/src/styles.css`. Hash routes in `App.jsx`.
- No new dependencies without a decision record.

Steps:
1. Read the files you will change.
2. Make the smallest change that meets the acceptance criteria.
3. Run `cd app && npm test && npm run build`. Both must pass.
4. Run the browser-e2e-check skill for any UI change.
5. Report what changed (files), and the test and build results.
