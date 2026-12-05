// Every pricing number lives here. Change a value and every quote follows.
// Documented in docs/pricing-rules.md. All values are fictional assumptions.
export const RULES = {
  rates: {
    standard: { walls: 1.85, ceilings: 1.25, trim: 1.5, door: 85, stucco: 3.25 },
    premium: { walls: 2.35, ceilings: 1.55, trim: 1.85, door: 105, stucco: 3.8 },
  },
  pressureWashPerSqft: 0.25,
  // Input limits so a bad value or a crafted link can't produce absurd totals.
  limits: { feet: 200, count: 50, exteriorSqft: 50000, rooms: 100 },
  doorDeductSqft: 21,
  windowDeductSqft: 15,
  condition: { good: 1.0, fair: 1.15, poor: 1.35 },
  highCeiling: { overFeet: 10, multiplier: 1.2 },
  darkToLightWallsMultiplier: 1.1,
  travel: {
    A: { label: 'Zone A: Miami core', fee: 0 },
    B: { label: 'Zone B: rest of Miami-Dade', fee: 75 },
    C: { label: 'Zone C: Broward and the Keys', fee: 200 },
  },
  // Homes built before 1978: EPA lead-safe work practices. Assumption, not market data.
  leadSafe: { pct: 0.15, minimum: 150 },
  rushPct: 0.15,
  repeatCustomerPct: 0.05,
  maxExtraDiscountPct: 0.1,
  minimumJob: 950,
  roundTo: 5,
  depositPct: 0.3,
  validDays: 30,
  productivity: { sqftPerHour: 160, hoursPerDoor: 1, trimFeetPerHour: 40, crewHoursPerDay: 16 },
};
