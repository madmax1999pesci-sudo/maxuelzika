---
name: coordinate-team
description: "Plan and run a multi-expert task: choose agents, run independent ones in parallel, merge results into one answer. Use for any request that spans more than one specialty."
---

# Coordinate team

Used by: orchestrator.

1. Restate the request in one sentence and list the deliverables.
2. Read `docs/agent-team.md` for the roster. Pick only the experts the request needs.
3. Build a dependency plan: which experts can start now (inputs ready) and which need another's output. Typical order for a feature: product-manager → (ux-designer, software-architect in parallel) → (frontend-developer, pdf-export-developer, copywriter in parallel) → (qa-tester, security-reviewer, pricing-analyst reviews in parallel) → fixes → devops-engineer.
4. Launch every expert whose inputs are ready **in the same message** (parallel Agent calls). Give each one: the goal, the exact files to read, what to return, and the definition of done.
5. When results return, check each against the request. Send work back with specific feedback when it falls short.
6. Resolve disagreements explicitly: state both positions and your decision.
7. Final answer format: **Answer** (2–4 sentences) · **What each expert contributed** (one line each) · **Risks** · **Next steps with owners** · **Open questions for the user**.
