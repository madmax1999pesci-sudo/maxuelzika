import { RULES } from './rules.js';

const num = (v, max = Infinity) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? Math.min(n, max) : 0;
};
const cents = (v) => Math.round(v * 100) / 100;
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

export function roomsOf(quote, rules = RULES) {
  return Array.isArray(quote?.rooms) ? quote.rooms.filter(isObj).slice(0, rules.limits.rooms) : [];
}

export function measureRoom(room, rules = RULES) {
  const { feet, count } = rules.limits;
  const length = num(room?.length, feet);
  const width = num(room?.width, feet);
  const height = num(room?.height, feet);
  const doors = Math.floor(num(room?.doors, count));
  const windows = Math.floor(num(room?.windows, count));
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
  for (const room of roomsOf(quote, rules)) {
    const m = measureRoom(room, rules);
    if (room.paintWalls) area += m.wallArea;
    if (room.paintCeiling) area += m.ceilingArea;
    if (room.paintTrim) hours += m.trimFeet / p.trimFeetPerHour;
    if (room.paintDoors) hours += m.doors * p.hoursPerDoor;
  }
  if (quote?.exterior?.enabled) area += num(quote.exterior.sqft, rules.limits.exteriorSqft);
  hours += area / p.sqftPerHour;
  if (hours === 0) return 0;
  return Math.max(1, Math.ceil(hours / p.crewHoursPerDay));
}

// Order: rooms + exterior = subtotal → rush and discounts (each on the subtotal)
// and the lead-safe surcharge → $950 minimum on the work → travel → round to $5.
export function priceQuote(quote, rules = RULES) {
  const grade = quote?.paintGrade === 'premium' ? 'premium' : 'standard';
  const rate = rules.rates[grade];
  const lines = [];

  roomsOf(quote, rules).forEach((room, i) => {
    const r = priceRoom(room, grade, rules);
    if (r.amount > 0) {
      const name = typeof room.name === 'string' && room.name.trim() ? room.name.trim().slice(0, 80) : `Room ${i + 1}`;
      lines.push({
        kind: 'interior',
        label: name,
        detail: [r.parts.map((p) => `${p.label.toLowerCase()} ${Math.round(p.qty)} ${p.unit}`).join(', '), ...r.notes]
          .filter(Boolean)
          .join('; '),
        amount: r.amount,
      });
    }
  });

  const ext = isObj(quote?.exterior) ? quote.exterior : {};
  const extSqft = ext.enabled ? num(ext.sqft, rules.limits.exteriorSqft) : 0;
  if (extSqft > 0) {
    const mult = rules.condition[ext.condition] ?? 1;
    lines.push({
      kind: 'exterior',
      label: 'Exterior stucco',
      detail: [`${Math.round(extSqft)} sq ft`, mult !== 1 ? `${ext.condition} condition prep` : ''].filter(Boolean).join('; '),
      amount: cents(extSqft * rate.stucco * mult),
    });
    if (ext.pressureWash) {
      lines.push({
        kind: 'exterior',
        label: 'Pressure washing',
        detail: `${Math.round(extSqft)} sq ft before painting`,
        amount: cents(extSqft * rules.pressureWashPerSqft),
      });
    }
  }

  const subtotal = cents(lines.reduce((s, l) => s + l.amount, 0));
  const interior = cents(lines.filter((l) => l.kind === 'interior').reduce((s, l) => s + l.amount, 0));
  const adjustments = [];
  if (subtotal === 0) return emptyPrice(quote, grade, lines, rules);
  if (quote?.rush) adjustments.push({ label: 'Rush start (within 7 days)', amount: cents(subtotal * rules.rushPct) });
  if (quote?.repeatCustomer) adjustments.push({ label: 'Repeat customer discount', amount: -cents(subtotal * rules.repeatCustomerPct) });
  const extraPct = Math.min(num(quote?.extraDiscountPct) / 100, rules.maxExtraDiscountPct);
  if (extraPct > 0) {
    adjustments.push({ label: `Discount (${Math.round(extraPct * 1000) / 10}%)`, amount: -cents(subtotal * extraPct) });
  }
  if (quote?.pre1978 && interior > 0) {
    adjustments.push({
      label: 'Lead-safe work practices (home built before 1978)',
      amount: cents(Math.max(interior * rules.leadSafe.pct, rules.leadSafe.minimum)),
    });
  }

  let work = cents(subtotal + adjustments.reduce((s, a) => s + a.amount, 0));
  let minimumApplied = false;
  if (subtotal > 0 && work < rules.minimumJob) {
    work = rules.minimumJob;
    minimumApplied = true;
  }
  const zone = rules.travel[quote?.zone] ?? rules.travel.A;
  const travel = subtotal > 0 && zone.fee > 0 ? { label: `Travel: ${zone.label}`, amount: zone.fee } : null;
  const total = subtotal > 0 ? Math.round((work + (travel?.amount ?? 0)) / rules.roundTo) * rules.roundTo : 0;

  const deposit = Math.round(total * rules.depositPct);
  return {
    grade,
    lines,
    subtotal,
    adjustments,
    minimumApplied,
    travel,
    extraDiscountCapped: num(quote?.extraDiscountPct) / 100 > rules.maxExtraDiscountPct,
    total,
    deposit,
    balance: total - deposit,
    days: estimateDays(quote, rules),
  };
}

function emptyPrice(quote, grade, lines, rules) {
  return { grade, lines, subtotal: 0, adjustments: [], minimumApplied: false, travel: null, extraDiscountCapped: false, total: 0, deposit: 0, balance: 0, days: estimateDays(quote, rules) };
}

export function validUntil(createdAt, rules = RULES) {
  const d = new Date(createdAt);
  const base = Number.isNaN(d.getTime()) ? new Date() : d;
  base.setDate(base.getDate() + rules.validDays);
  return base;
}
