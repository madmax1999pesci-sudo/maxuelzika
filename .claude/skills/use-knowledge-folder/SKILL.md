---
name: use-knowledge-folder
description: "Read an agent's knowledge folder and the project docs before answering, and cite which files were used. Use at the start of every agent task."
---

# Use knowledge folder

Used by: orchestrator, agent-builder, product-manager, ux-designer, software-architect, frontend-developer, pdf-export-developer, pricing-analyst, painting-estimator, copywriter, qa-tester, security-reviewer, devops-engineer, compliance-advisor, research-librarian.

1. List `knowledge/[agent-name]/` and read every file in it except README.md first, then README.md for what belongs there.
2. Read `docs/README.md`, then the docs files relevant to the task (`docs/problem.md`, `docs/pricing-rules.md`, `docs/research/*`).
3. If the task touches code, read the files involved before changing anything.
4. End your answer with a **Sources used** line listing the files you relied on. If the knowledge folder was empty, say so.
5. If a document in the knowledge folder contradicts `docs/`, the knowledge folder wins for your area; point out the conflict.
