---
name: code-review
description: "Review a code change for correctness, simplicity and project conventions. Use before merging or pushing any code change."
---

# Code review

Used by: software-architect, qa-tester, security-reviewer.

1. Read the diff: `git diff` (or `git show HEAD`).
2. Check correctness first: wrong math, unhandled blank or negative input, broken routes, state bugs.
3. Check conventions: pricing only in `app/src/pricing/`, numbers only in `rules.js`, no new dependencies without a decision record.
4. Check tests: does a test cover the change? Do `npm test` and `npm run build` pass?
5. Report findings ranked by severity with file and line, each with a concrete fix. Say clearly if there are none.
