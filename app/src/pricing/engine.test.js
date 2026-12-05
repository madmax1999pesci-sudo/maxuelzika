import { describe, it, expect } from 'vitest';
import { measureRoom, priceRoom, priceQuote, estimateDays } from './engine.js';

const room = (over = {}) => ({
  name: 'Living room', length: 12, width: 10, height: 9, doors: 1, windows: 2,
  paintWalls: true, paintCeiling: false, paintTrim: false, paintDoors: false,
  condition: 'good', darkToLight: false, ...over,
});

describe('measureRoom', () => {
  it('subtracts doors and windows from wall area', () => {
    // 2*(12+10)*9 = 396 − 21 − 30 = 345
    expect(measureRoom(room())).toMatchObject({ wallArea: 345, ceilingArea: 120, trimFeet: 44 });
  });
  it('never returns negative wall area or breaks on blank input', () => {
    expect(measureRoom(room({ length: 1, width: 1, height: 1, doors: 5 })).wallArea).toBe(0);
    expect(measureRoom({ length: '', width: 'abc' }).wallArea).toBe(0);
  });
});

describe('priceRoom', () => {
  it('prices standard walls', () => {
    expect(priceRoom(room()).amount).toBe(638.25); // 345 × 1.85
  });
  it('applies premium, condition, high-ceiling and dark-to-light rules', () => {
    const r = priceRoom(room({ condition: 'poor', height: 12, darkToLight: true }), 'premium');
    // wall area 2*22*12 − 51 = 477; 477 × 2.35 × 1.1 = 1233.045; × 1.35 × 1.2 = 1997.53
    expect(r.amount).toBe(1997.53);
    expect(r.notes).toHaveLength(3);
  });
  it('prices ceiling, trim and doors', () => {
    const r = priceRoom(room({ paintWalls: false, paintCeiling: true, paintTrim: true, paintDoors: true }));
    expect(r.amount).toBe(120 * 1.25 + 44 * 1.5 + 85);
  });
});

describe('priceQuote', () => {
  const base = { paintGrade: 'standard', zone: 'A', rooms: [room(), room({ name: 'Bedroom' })] };

  it('sums rooms and rounds the total to $5', () => {
    const q = priceQuote(base);
    expect(q.subtotal).toBe(1276.5);
    expect(q.total).toBe(1275);
    expect(q.deposit).toBe(383);
    expect(q.balance).toBe(892);
  });
  it('applies rush, repeat discount, extra discount and travel on the subtotal', () => {
    const q = priceQuote({ ...base, rush: true, repeatCustomer: true, extraDiscountPct: 5, zone: 'B' });
    // 1276.5 + 191.48 − 63.83 − 63.83 = 1340.32; + 75 travel = 1415.32 → 1415
    expect(q.adjustments.map((a) => a.amount)).toEqual([191.48, -63.83, -63.83]);
    expect(q.travel.amount).toBe(75);
    expect(q.total).toBe(1415);
  });
  it('adds travel on top of the minimum job, not inside it', () => {
    // 638.25 → raised to 950, then + 200 zone C = 1150
    const q = priceQuote({ ...base, rooms: [room()], zone: 'C' });
    expect(q.minimumApplied).toBe(true);
    expect(q.total).toBe(1150);
  });
  it('adds the lead-safe surcharge on interior work for pre-1978 homes', () => {
    // 1276.5 × 0.15 = 191.475 → 191.48; 1276.5 + 191.48 = 1467.98 → 1470
    const q = priceQuote({ ...base, pre1978: true });
    expect(q.adjustments[0].amount).toBe(191.48);
    expect(q.total).toBe(1470);
    // small job: 638.25 × 0.15 = 95.74 → $150 floor
    expect(priceQuote({ ...base, rooms: [room()], pre1978: true }).adjustments[0].amount).toBe(150);
    // exterior only: no surcharge
    expect(priceQuote({ rooms: [], pre1978: true, exterior: { enabled: true, sqft: 1000 } }).adjustments).toEqual([]);
  });
  it('caps the extra discount at 10%', () => {
    const q = priceQuote({ ...base, extraDiscountPct: 40 });
    expect(q.extraDiscountCapped).toBe(true);
    expect(q.adjustments[0].amount).toBe(-127.65);
  });
  it('raises small jobs to the $950 minimum', () => {
    const q = priceQuote({ ...base, rooms: [room()] });
    expect(q.minimumApplied).toBe(true);
    expect(q.total).toBe(950);
  });
  it('returns zero for an empty quote', () => {
    expect(priceQuote({ rooms: [] }).total).toBe(0);
    const q = priceQuote({ rooms: [], rush: true, zone: 'C', exterior: { enabled: true, sqft: 0 } });
    expect([q.total, q.adjustments.length, q.travel]).toEqual([0, 0, null]);
  });
  it('adds exterior stucco and pressure washing', () => {
    // 1000 × 3.25 = 3250; 1000 × 0.25 = 250
    const q = priceQuote({ rooms: [], exterior: { enabled: true, sqft: 1000, pressureWash: true } });
    expect(q.lines.map((l) => l.amount)).toEqual([3250, 250]);
    expect(q.total).toBe(3500);
  });
  it('applies the condition multiplier to the stucco line only', () => {
    // 1000 × 3.25 × 1.35 = 4387.5; washing stays 250; total 4637.5 → 4640 (rounds half up to $5)
    const q = priceQuote({ rooms: [], exterior: { enabled: true, sqft: 1000, pressureWash: true, condition: 'poor' } });
    expect(q.lines.map((l) => l.amount)).toEqual([4387.5, 250]);
    expect(q.total).toBe(4640);
  });
  it('survives malformed quotes from crafted links', () => {
    expect(priceQuote({ rooms: 'oops' }).total).toBe(0);
    expect(priceQuote({ rooms: [null, 5, 'x'] }).total).toBe(0);
    expect(priceQuote(null).total).toBe(0);
    expect(priceQuote({ rooms: [room({ name: 42 })] }).lines[0].label).toBe('Room 1');
    const huge = priceQuote({ rooms: [room({ length: 1e308, width: 1e308, height: 1e308 })] });
    expect(Number.isFinite(huge.total)).toBe(true);
  });
});

describe('estimateDays', () => {
  it('estimates crew days from painted area', () => {
    expect(estimateDays({ rooms: [room()] })).toBe(1);
    expect(estimateDays({ rooms: [], exterior: { enabled: true, sqft: 3000 } })).toBe(2); // 18.75 h
    expect(estimateDays({ rooms: [] })).toBe(0);
  });
});
