---
name: pricing-rule-change
description: "Change a pricing rule safely: update rules.js, the engine if needed, the tests and docs/pricing-rules.md together. Use whenever a price, fee or formula changes."
---

# Pricing rule change

Used by: frontend-developer, pricing-analyst, painting-estimator.

1. Write the change as a worked example first: "Before: X costs $A. After: X costs $B."
2. Change the number in `app/src/pricing/rules.js`. Change `engine.js` only if the formula itself changes.
3. Update or add tests in `app/src/pricing/engine.test.js` with hand-calculated expected values (show the arithmetic in a comment).
4. Update `docs/pricing-rules.md` so the docs and code agree.
5. Run `cd app && npm test`. All tests must pass.
6. Compare against `docs/research/01-pricing-benchmarks.md` and say whether the new price stays in the market range.
