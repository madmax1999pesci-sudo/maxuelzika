import { useMemo, useState } from 'react';
import { priceQuote, priceRoom } from '../pricing/engine.js';
import { RULES } from '../pricing/rules.js';
import { blankQuote, blankRoom, uid } from '../lib/blank.js';
import { getQuote, nextQuoteNumber, saveQuote } from '../lib/storage.js';
import { money, money0 } from '../lib/format.js';
import { go } from '../lib/router.js';

function Field({ label, children, hint }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

function Check({ label, checked, onChange }) {
  return (
    <label className="check">
      <input type="checkbox" checked={!!checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  );
}

function RoomCard({ room, index, grade, onChange, onRemove, onDuplicate, canRemove }) {
  const set = (k) => (e) => onChange({ ...room, [k]: e.target.value });
  const flag = (k) => (v) => onChange({ ...room, [k]: v });
  const priced = priceRoom(room, grade);
  const bad = [];
  for (const [k, label] of [['length', 'length'], ['width', 'width'], ['height', 'ceiling']]) if (Number(room[k]) < 0) bad.push(`${label} can't be negative`);
  for (const k of ['doors', 'windows']) if (room[k] !== '' && (Number(room[k]) < 0 || !Number.isInteger(Number(room[k])))) bad.push(`${k} must be a whole number`);
  return (
    <div className="card room">
      <div className="room-head">
        <input className="room-name" value={room.name} onChange={set('name')} aria-label={`Room ${index + 1} name`} />
        <strong>{money(priced.amount)}</strong>
      </div>
      <div className="grid g5">
        <Field label="Length (ft)"><input type="number" min="0" step="0.5" value={room.length} onChange={set('length')} /></Field>
        <Field label="Width (ft)"><input type="number" min="0" step="0.5" value={room.width} onChange={set('width')} /></Field>
        <Field label="Ceiling (ft)"><input type="number" min="0" step="0.5" value={room.height} onChange={set('height')} /></Field>
        <Field label="Doors"><input type="number" min="0" step="1" value={room.doors} onChange={set('doors')} /></Field>
        <Field label="Windows"><input type="number" min="0" step="1" value={room.windows} onChange={set('windows')} /></Field>
      </div>
      <div className="row wrap">
        <Check label="Walls" checked={room.paintWalls} onChange={flag('paintWalls')} />
        <Check label="Ceiling" checked={room.paintCeiling} onChange={flag('paintCeiling')} />
        <Check label="Trim" checked={room.paintTrim} onChange={flag('paintTrim')} />
        <Check label="Doors" checked={room.paintDoors} onChange={flag('paintDoors')} />
        <Check label="Dark-to-light color" checked={room.darkToLight} onChange={flag('darkToLight')} />
        <label className="field inline">
          <span>Condition</span>
          <select value={room.condition} onChange={set('condition')}>
            <option value="good">Good</option>
            <option value="fair">Fair (+15%)</option>
            <option value="poor">Poor (+35%)</option>
          </select>
        </label>
      </div>
      {bad.length > 0 && <p className="error small" role="alert">Check this room: {bad.join(', ')}.</p>}
      {priced.notes.length > 0 && <p className="muted small">Includes: {priced.notes.join(', ')}</p>}
      <div className="row end">
        <button type="button" className="link" onClick={onDuplicate}>Duplicate</button>
        {canRemove && <button type="button" className="link danger" onClick={onRemove}>Remove</button>}
      </div>
    </div>
  );
}

export default function QuoteForm({ id }) {
  const [quote, setQuote] = useState(() => (id && getQuote(id)) || blankQuote());
  const [error, setError] = useState('');
  const price = useMemo(() => priceQuote(quote), [quote]);
  const existing = id && getQuote(id);
  const revised = !!existing && existing.status !== 'draft' && existing.total !== price.total;

  if (id && !existing) {
    return <div className="card"><h2>Quote not found</h2><p>It may have been deleted from this browser.</p><a href="#/">Back to quotes</a></div>;
  }

  const set = (patch) => {
    setError('');
    setQuote((q) => ({ ...q, ...patch }));
  };
  const setClient = (k) => (e) => set({ client: { ...quote.client, [k]: e.target.value } });
  const setExt = (patch) => set({ exterior: { ...quote.exterior, ...patch } });
  const setRoom = (i, room) => set({ rooms: quote.rooms.map((r, j) => (j === i ? room : r)) });

  const save = () => {
    if (!quote.client.name.trim()) {
      setError('Add the client name before saving.');
      document.getElementById('client-name')?.focus();
      return;
    }
    if (price.total === 0) {
      setError('The quote is empty. Add at least one room or exterior area to paint.');
      return;
    }
    const saved = saveQuote({ ...quote, number: quote.number || nextQuoteNumber(quote.createdAt), total: price.total, status: revised ? 'draft' : quote.status });
    go(`/proposal/${saved.id}`);
  };

  return (
    <div className="layout">
      <div className="form">
        <h1>{existing ? `Edit quote ${quote.number}` : 'New quote'}</h1>

        <section className="card">
          <h2>1. Client</h2>
          <div className="grid g2">
            <Field label="Name *"><input id="client-name" value={quote.client.name} onChange={setClient('name')} placeholder="Maria Gonzalez" /></Field>
            <Field label="Phone"><input value={quote.client.phone} onChange={setClient('phone')} placeholder="(305) 555-0100" /></Field>
            <Field label="Email"><input type="email" value={quote.client.email} onChange={setClient('email')} placeholder="maria@example.com" /></Field>
            <Field label="Job address"><input value={quote.client.address} onChange={setClient('address')} placeholder="1200 Brickell Bay Dr, Miami, FL" /></Field>
          </div>
        </section>

        <section>
          <div className="row between">
            <h2>2. Interior rooms</h2>
            <label className="field inline">
              <span>Paint grade</span>
              <select value={quote.paintGrade} onChange={(e) => set({ paintGrade: e.target.value })}>
                <option value="standard">Standard</option>
                <option value="premium">Premium</option>
              </select>
            </label>
          </div>
          {quote.rooms.map((room, i) => (
            <RoomCard
              key={room.id}
              room={room}
              index={i}
              grade={quote.paintGrade}
              canRemove={quote.rooms.length > 1 || quote.exterior.enabled}
              onChange={(r) => setRoom(i, r)}
              onRemove={() => set({ rooms: quote.rooms.filter((_, j) => j !== i) })}
              onDuplicate={() => {
                const copy = { ...room, id: uid(), name: `${room.name} (copy)` };
                set({ rooms: [...quote.rooms.slice(0, i + 1), copy, ...quote.rooms.slice(i + 1)] });
              }}
            />
          ))}
          <button type="button" className="secondary" onClick={() => set({ rooms: [...quote.rooms, blankRoom(quote.rooms.length + 1)] })}>
            + Add room
          </button>
        </section>

        <section className="card">
          <h2>3. Exterior</h2>
          <Check label="Paint the stucco exterior" checked={quote.exterior.enabled} onChange={(v) => setExt({ enabled: v })} />
          {quote.exterior.enabled && (
            <div className="grid g2">
              <Field label="Exterior wall area (sq ft)"><input type="number" min="0" value={quote.exterior.sqft} onChange={(e) => setExt({ sqft: e.target.value })} /></Field>
              <label className="field">
                <span>Surface condition</span>
                <select value={quote.exterior.condition || 'good'} onChange={(e) => setExt({ condition: e.target.value })}>
                  <option value="good">Good</option>
                  <option value="fair">Fair (+15%)</option>
                  <option value="poor">Poor (+35%)</option>
                </select>
              </label>
              <Check label="Pressure wash first" checked={quote.exterior.pressureWash} onChange={(v) => setExt({ pressureWash: v })} />
            </div>
          )}
        </section>

        <section className="card">
          <h2>4. Job options</h2>
          <div className="grid g2">
            <Field label="Travel zone">
              <select value={quote.zone} onChange={(e) => set({ zone: e.target.value })}>
                {Object.entries(RULES.travel).map(([k, z]) => (
                  <option key={k} value={k}>{z.label}{z.fee ? ` (+${money0(z.fee)})` : ''}</option>
                ))}
              </select>
            </Field>
            <Field label="Extra discount (%)" hint={`Capped at ${RULES.maxExtraDiscountPct * 100}%`}>
              <input type="number" min="0" max="100" step="1" value={quote.extraDiscountPct} onChange={(e) => set({ extraDiscountPct: e.target.value })} />
            </Field>
          </div>
          <div className="row wrap">
            <Check label={`Rush start within 7 days (+${RULES.rushPct * 100}%)`} checked={quote.rush} onChange={(v) => set({ rush: v })} />
            <Check label={`Repeat customer (−${RULES.repeatCustomerPct * 100}%)`} checked={quote.repeatCustomer} onChange={(v) => set({ repeatCustomer: v })} />
            <Check label={`Home built before 1978 (lead-safe work, +${RULES.leadSafe.pct * 100}% of interior, min ${money0(RULES.leadSafe.minimum)})`} checked={quote.pre1978} onChange={(v) => set({ pre1978: v })} />
          </div>
          <Field label="Notes for the client">
            <textarea rows="3" value={quote.notes} onChange={(e) => set({ notes: e.target.value })} placeholder="Colors to be confirmed at the start of the job. Furniture moved by the client." />
          </Field>
        </section>
      </div>

      <aside className="summary card">
        <h2>Price</h2>
        {price.lines.length === 0 && <p className="muted">Nothing to paint yet.</p>}
        <table>
          <tbody>
            {price.lines.map((l, i) => (
              <tr key={i}><td>{l.label}</td><td className="num">{money(l.amount)}</td></tr>
            ))}
            <tr className="sub"><td>Subtotal</td><td className="num">{money(price.subtotal)}</td></tr>
            {price.adjustments.map((a, i) => (
              <tr key={`a${i}`}><td>{a.label}</td><td className="num">{money(a.amount)}</td></tr>
            ))}
            {price.minimumApplied && <tr><td>Minimum job charge</td><td className="num">{money(RULES.minimumJob)}</td></tr>}
            {price.travel && <tr><td>{price.travel.label}</td><td className="num">{money(price.travel.amount)}</td></tr>}
          </tbody>
        </table>
        {price.minimumApplied && <p className="note">Work raised to the {money0(RULES.minimumJob)} minimum job; travel is added on top.</p>}
        {price.extraDiscountCapped && <p className="note">Extra discount capped at {RULES.maxExtraDiscountPct * 100}%.</p>}
        <div className="total"><span>Total</span><strong>{money0(price.total)}</strong></div>
        <p className="muted small">Deposit {money0(price.deposit)} · about {price.days} crew day{price.days === 1 ? '' : 's'}</p>
        {revised && <p className="note">This quote was already {existing.status}. Saving the new price marks it as a draft so you can send it again.</p>}
        {error && <p className="error" role="alert">{error}</p>}
        <button type="button" className="primary block" onClick={save}>Save and view proposal</button>
        <a className="block center small" href="#/">Cancel</a>
      </aside>
    </div>
  );
}
