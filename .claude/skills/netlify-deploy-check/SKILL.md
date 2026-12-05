---
name: netlify-deploy-check
description: "Verify the app will build and deploy on Netlify with the repo's netlify.toml. Use before pushing changes that affect the build."
---

# Netlify deploy check

Used by: software-architect, devops-engineer.

1. Confirm `netlify.toml` at the repo root has base `app`, command `npm run build`, publish `dist`, and a Node version.
2. Run a clean build the way Netlify does: `cd app && rm -rf node_modules dist && npm ci && npm run build`.
3. Confirm `app/dist/index.html` exists and references the built assets.
4. Confirm no environment variables are required (version 1 is fully static). If a feature adds one, document it in `app/README.md`.
5. Report the build time and bundle sizes from the Vite output.
