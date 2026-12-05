---
name: architecture-decision-record
description: "Record a technical decision with context, options and consequences in docs/decisions/. Use when choosing a stack, library, data model or storage approach."
---

# Architecture decision record

Used by: orchestrator, software-architect.

Write `docs/decisions/NNNN-short-title.md` (next free number) with these headings:

- **Status:** proposed, accepted or replaced by NNNN
- **Context:** the problem and constraints (static hosting on Netlify, no server in version 1, phone use on site)
- **Options considered:** at least two, each with pros and cons
- **Decision:** the choice in one sentence
- **Consequences:** what gets easier, what gets harder, what to revisit and when

Keep it under one page. Link it from the PR or commit message.
