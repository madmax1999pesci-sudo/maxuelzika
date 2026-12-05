# Pricing rules

The quote engine (`app/src/pricing/`) applies these rules in this order. Every number is a fictional assumption and lives in one file, `app/src/pricing/rules.js`, so the owner can change it without touching the logic.

## 1. Measuring each room

| Quantity | Formula |
| --- | --- |
| Wall area (sq ft) | 2 × (length + width) × ceiling height − 21 per door − 15 per window, never below 0 |
| Ceiling area (sq ft) | length × width |
| Trim (linear ft) | 2 × (length + width) |

## 2. Base rates (labor and materials)

| Item | Standard paint | Premium paint |
| --- | --- | --- |
| Walls, per sq ft | $1.85 | $2.35 |
| Ceilings, per sq ft | $1.25 | $1.55 |
| Trim and baseboards, per linear ft | $1.50 | $1.85 |
| Doors (both sides), each | $85 | $105 |
| Stucco exterior, per sq ft | $3.25 | $3.80 |
| Pressure washing before exterior paint, per sq ft | $0.25 | $0.25 |

## 3. Room adjustments

| Rule | Effect |
| --- | --- |
| Surface condition: good / fair / poor | × 1.00 / × 1.15 / × 1.35 on that room (extra prep: patching, sanding, priming) |
| Ceiling higher than 10 ft | +20% on that room (ladders and scaffolding) |
| Dark-to-light color change | +10% on that room's walls (extra coat) |
| Exterior surface condition: good / fair / poor | × 1.00 / × 1.15 / × 1.35 on the stucco line (not on pressure washing) |

## 4. Job adjustments

| Rule | Effect |
| --- | --- |
| Travel zone A (Miami core) / B (rest of Miami-Dade) / C (Broward, Keys) | +$0 / +$75 / +$200 |
| Rush start (within 7 days) | +15% of the subtotal |
| Repeat customer | −5% of the subtotal |
| Extra discount | Up to 10% of the subtotal; anything higher is capped at 10% |
| Home built before 1978 | +15% of interior room work, at least $150 (lead-safe work practices; an assumption, not market data) |
| Minimum job | Work (after rush, discounts and lead-safe) below $950 is raised to $950 |
| Rounding | Final total rounded to the nearest $5 |

The rush fee and both discounts are each calculated on the same subtotal (rooms + exterior). Order: subtotal → rush, discounts, lead-safe → $950 minimum → travel → round to $5. Travel is added **after** the minimum, so a small job in zone C costs $950 + $200 = $1,150. An empty quote is $0 with no fees.

Inputs are capped so a typo or a crafted link can't produce absurd totals: 200 ft per dimension, 50 doors or windows per room, 50,000 sq ft of exterior, 100 rooms.

## 5. Payment and timeline

- **Deposit:** 30% of the total, due on acceptance. The balance is due on completion.
- **Quote valid for:** 30 days from the issue date.
- **Estimated duration:** painted area ÷ 160 sq ft per painter-hour gives labor hours, plus 1 hour per door and 1 hour per 40 ft of trim. Divide by one crew (2 painters × 8 hours a day) and round up to whole days, minimum 1 day.
- **Sales tax:** not shown. Under Florida Rule 12A-1.051 the contractor pays tax on materials and does not charge the client; see [research/05-sales-tax.md](research/05-sales-tax.md). An accountant should confirm.
