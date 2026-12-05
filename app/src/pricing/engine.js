import { RULES } from './rules.js';

const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
};
const cents = (v) => Math.round(v * 100) / 100;

export function measureRoom(room, rules = RULES) {
  const length = num(room.length);
  const width = num(room.width);
  const height = num(room.height);
  const doors = Math.floor(num(room.doors));
  const windows = Math.floor(num(room.windows));
  const perimeter = 2 * (length + width);
  const wallArea = Math.max(
    0,
    perimeter * height - doors * rules.doorDeductSqft - windows * rules.windowDeductSqft,
  );
  return { wallArea, ceilingArea: length * width, trimFeet: perimeter, doors, height };
}

export function priceRoom(room, grade = 'standard', rules = RULES) {
  const rate = rules.rates[grade] ?? rules.rates.standard;
  const m = measureRoom(room, rules);
  const parts = [];
  if (room.paintWalls) {
    const mult = room.darkToLight ? rules.darkToLightWallsMultiplier : 1;
    parts.push({ label: 'Walls', qty: m.wallArea, unit: 'sq ft', amount: m.wallArea * rate.walls * mult });
  }
  if (room.paintCeiling) {
    parts.push({ label: 'Ceiling', qty: m.ceilingArea, unit: 'sq ft', amount: m.ceilingArea * rate.ceilings });
  }
  if (room.paintTrim) {
    parts.push({ label: 'Trim', qty: m.trimFeet, unit: 'ft', amount: m.trimFeet * rate.trim });
  }
  if (room.paintDoors && m.doors > 0) {
    parts.push({ label: 'Doors', qty: m.doors, unit: 'doors', amount: m.doors * rate.door });
  }
  const base = parts.reduce((s, p) => s + p.amount, 0);
  const conditionMult = rules.condition[room.condition] ?? 1;
  const heightMult = m.height > rules.highCeiling.overFeet ? rules.highCeiling.multiplier : 1;
  const amount = cents(base * conditionMult * heightMult);
  const notes = [];
  if (room.paintWalls && room.darkToLight) notes.push('dark-to-light color change');
  if (conditionMult !== 1) notes.push(`${room.condition} condition prep`);
  if (heightMult !== 1) notes.push(`high ceiling (${m.height} ft)`);
  return { measurements: m, parts, notes, amount };
}

export function estimateDays(quote, rules = RULES) {
  const p = rules.productivity;
  let area = 0;
  let hours = 0;
  for (const room of quote.rooms ?? []) {
    const m = measureRoom(room, rules);
    if (room.paintWalls) area += m.wallArea;
    if (room.paintCeiling) area += m.ceilingArea;
    if (room.paintTrim) hours += m.trimFeet / p.trimFeetPerHour;
    if (room.paintDoors) hours += m.doors * p.hoursPerDoor;
  }
  if (quote.exterior?.enabled) area += num(quote.exterior.sqft);
  hours += area / p.sqftPerHour;
  if (hours === 0) return 0;
  return Math.max(1, Math.ceil(hours / p.crewHoursPerDay));
}

export function priceQuote(quote, rules = RULES) {
  const grade = quote.paintGrade === 'premium' ? 'premium' : 'standard';
  const rate = rules.rates[grade];
  const lines = [];

  (quote.rooms ?? []).forEach((room, i) => {
    const r = priceRoom(room, grade, rules);
    if (r.amount > 0) {
      lines.push({
        label: room.name?.trim() || `Room ${i + 1}`,
        detail: [r.parts.map((p) => `${p.label.toLowerCase()} ${Math.round(p.qty)} ${p.unit}`).join(', '), ...r.notes]
          .filter(Boolean)
          .join('; '),
        amount: r.amount,
      });
    }
  });

  const ext = quote.exterior ?? {};
  const extSqft = ext.enabled ? num(ext.sqft) : 0;
  if (extSqft > 0) {
    lines.push({ label: 'Exterior stucco', detail: `${Math.round(extSqft)} sq ft`, amount: cents(extSqft * rate.stucco) });
    if (ext.pressureWash) {
      lines.push({
        label: 'Pressure washing',
        detail: `${Math.round(extSqft)} sq ft before painting`,
        amount: cents(extSqft * rules.pressureWashPerSqft),
      });
    }
  }

  const subtotal = cents(lines.reduce((s, l) => s + l.amount, 0));
  const adjustments = [];
  if (quote.rush) adjustments.push({ label: 'Rush start (within 7 days)', amount: cents(subtotal * rules.rushPct) });
  if (quote.repeatCustomer) adjustments.push({ label: 'Repeat customer discount', amount: -cents(subtotal * rules.repeatCustomerPct) });
  const extraPct = Math.min(num(quote.extraDiscountPct) / 100, rules.maxExtraDiscountPct);
  if (extraPct > 0) {
    adjustments.push({ label: `Discount (${Math.round(extraPct * 1000) / 10}%)`, amount: -cents(subtotal * extraPct) });
  }
  const zone = rules.travel[quote.zone] ?? rules.travel.A;
  if (zone.fee > 0) adjustments.push({ label: `Travel: ${zone.label}`, amount: zone.fee });

  const beforeMinimum = cents(subtotal + adjustments.reduce((s, a) => s + a.amount, 0));
  let total = beforeMinimum;
  let minimumApplied = false;
  if (subtotal > 0 && total < rules.minimumJob) {
    total = rules.minimumJob;
    minimumApplied = true;
  }
  if (subtotal === 0) total = 0;
  total = Math.round(total / rules.roundTo) * rules.roundTo;

  const deposit = Math.round(total * rules.depositPct);
  return {
    grade,
    lines,
    subtotal,
    adjustments,
    minimumApplied,
    extraDiscountCapped: num(quote.extraDiscountPct) / 100 > rules.maxExtraDiscountPct,
    total,
    deposit,
    balance: total - deposit,
    days: estimateDays(quote, rules),
  };
}

export function validUntil(createdAt, rules = RULES) {
  const d = new Date(createdAt);
  d.setDate(d.getDate() + rules.validDays);
  return d;
}
