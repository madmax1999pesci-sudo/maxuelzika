---
name: acceptance-criteria
description: "Write or check testable acceptance criteria (Given/When/Then). Use when defining a story or verifying one is done."
---

# Acceptance criteria

Used by: product-manager, qa-tester.

- Write criteria as **Given** [state] **When** [action] **Then** [observable result], with real numbers where pricing is involved (e.g. "Then the total is $950").
- Each criterion must be checkable by a unit test or a browser step. Rewrite any that say "should be fast" or "looks good".
- When verifying, mark each criterion pass or fail with evidence (test name, screenshot path or command output).
