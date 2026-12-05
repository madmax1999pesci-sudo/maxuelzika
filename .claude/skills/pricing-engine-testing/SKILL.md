---
name: pricing-engine-testing
description: "Test the pricing engine with hand-checked numbers and edge cases. Use when pricing code or rules change, or to audit quotes."
---

# Pricing engine testing

Used by: frontend-developer, pricing-analyst, qa-tester.

1. Run `cd app && npm test`.
2. For any new rule, add tests for: the normal case, zero and blank inputs, the boundary (e.g. ceiling exactly 10 ft vs 10.5 ft), and combinations with discounts, rush, travel and the $950 minimum.
3. Compute every expected value by hand and put the arithmetic in a comment.
4. Check rounding: totals round to the nearest $5, deposit to the nearest $1, and balance = total − deposit.
