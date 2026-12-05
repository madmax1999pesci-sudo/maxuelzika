import { useState } from 'react';
import { priceQuote, validUntil } from '../pricing/engine.js';
import { RULES } from '../pricing/rules.js';
import { BRAND, LIEN_NOTICE_THRESHOLD, missingSetup } from '../brand.js';
import { money, money0, date } from '../lib/format.js';
import { saveQuote } from '../lib/storage.js';
import { shareUrl } from '../lib/share.js';
import { STATUSES } from '../lib/blank.js';

export default function Proposal({ quote: initial, shared = false }) {
  const [quote, setQuote] = useState(initial);
  const [copied, setCopied] = useState('');

  if (!quote || (shared && priceQuote(quote).total === 0)) {
    return (
      <div className="card">
        <h2>Proposal not found</h2>
        <p>{shared ? 'This link looks incomplete. Ask for the link again.' : 'It may have been deleted from this browser.'}</p>
        {!shared && <a href="#/">Back to quotes</a>}
      </div>
    );
  }

  const price = priceQuote(quote);
  const c = quote.client || {};

  const copyLink = async () => {
    const url = shareUrl(quote);
    try {
      await navigator.clipboard.writeText(url);
      setCopied('Link copied. Paste it into an email or text message.');
    } catch {
      window.prompt('Copy this link:', url);
    }
  };

  const setStatus = (status) => setQuote(saveQuote({ ...quote, status }));

  return (
    <div>
      <div className="toolbar no-print">
        {!shared && <a href="#/">← Quotes</a>}
        <div className="row wrap">
          {!shared && (
            <>
              <label className="field inline">
                <span>Status</span>
                <select value={quote.status} onChange={(e) => setStatus(e.target.value)}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
                </select>
              </label>
              <a className="button secondary" href={`#/edit/${quote.id}`}>Edit</a>
              <button type="button" className="secondary" onClick={copyLink}>Copy client link</button>
            </>
          )}
          <button type="button" className="primary" onClick={() => window.print()}>Download PDF</button>
        </div>
      </div>
      {copied && <p className="note no-print" role="status">{copied}</p>}
      {!shared && missingSetup(price.total).length > 0 && (
        <p className="note no-print">Before sending to a real client, add to <code>app/src/brand.js</code>: {missingSetup(price.total).join('; ')}.</p>
      )}
      {shared && (
        <p className="note">To accept this proposal from {BRAND.name}, or to confirm it is genuine, call us at {BRAND.phone}. We never ask for payment through a link.</p>
      )}
      {!shared && <p className="muted small no-print">To save a PDF, choose “Save as PDF” as the printer in the print window.</p>}

      <article className="proposal">
        <header className="p-head">
          <div>
            <div className="logo">
              <svg viewBox="0 0 32 32" width="40" height="40" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#1f4d3a" /><path d="M9 22c3-9 8-13 14-14-4 3-7 8-8 14z" fill="#f2b880" /></svg>
              <div><strong>{BRAND.name}</strong><span>{BRAND.tagline}</span></div>
            </div>
          </div>
          <div className="right small">
            <div>{BRAND.phone}</div>
            <div>{BRAND.email}</div>
            {BRAND.licenseNumber && <div>Miami-Dade Certificate of Competency #{BRAND.licenseNumber} (Painting)</div>}
          </div>
        </header>

        <div className="p-title">
          <h1>Painting proposal</h1>
          <dl>
            <dt>Proposal</dt><dd>{quote.number}</dd>
            <dt>Date</dt><dd>{date(quote.createdAt)}</dd>
            <dt>Valid until</dt><dd>{date(validUntil(quote.createdAt))}</dd>
          </dl>
        </div>

        <section className="p-client">
          <h3>Prepared for</h3>
          <p><strong>{c.name}</strong>{c.address && <><br />{c.address}</>}{c.phone && <><br />{c.phone}</>}{c.email && <><br />{c.email}</>}</p>
        </section>

        <section>
          <h3>Scope of work</h3>
          <p>
            {price.grade === 'premium' ? 'Premium' : 'Standard'}-grade paint, two coats on all listed surfaces. Includes surface protection,
            patching of minor holes and cracks, and full cleanup each day.
          </p>
          <table className="p-table">
            <thead><tr><th>Area</th><th>Details</th><th className="num">Price</th></tr></thead>
            <tbody>
              {price.lines.map((l, i) => (
                <tr key={i}><td>{l.label}</td><td>{l.detail}</td><td className="num">{money(l.amount)}</td></tr>
              ))}
            </tbody>
            <tfoot>
              <tr><td colSpan="2">Subtotal</td><td className="num">{money(price.subtotal)}</td></tr>
              {price.adjustments.map((a, i) => (
                <tr key={i}><td colSpan="2">{a.label}</td><td className="num">{money(a.amount)}</td></tr>
              ))}
              {price.minimumApplied && <tr><td colSpan="2">Minimum job charge applies</td><td className="num">{money(RULES.minimumJob)}</td></tr>}
              {price.travel && <tr><td colSpan="2">{price.travel.label}</td><td className="num">{money(price.travel.amount)}</td></tr>}
              <tr className="grand"><td colSpan="2">Total</td><td className="num">{money0(price.total)}</td></tr>
            </tfoot>
          </table>
        </section>

        <section className="p-cols">
          <div>
            <h3>Payment</h3>
            <p>Deposit of <strong>{money0(price.deposit)}</strong> ({RULES.depositPct * 100}%) to schedule the job. Balance of <strong>{money0(price.balance)}</strong> on completion.</p>
          </div>
          <div>
            <h3>Timeline</h3>
            <p>About <strong>{price.days} working day{price.days === 1 ? '' : 's'}</strong> with one crew of two painters{quote.rush ? ', starting within 7 days of acceptance' : ', starting on a date agreed at acceptance'}.</p>
          </div>
        </section>

        {quote.pre1978 && (
          <section>
            <h3>Lead-safe work</h3>
            <p>
              Your home was built before 1978 and may have lead-based paint.
              {BRAND.epaFirmNumber ? ` We are an EPA Lead-Safe Certified Firm (#${BRAND.epaFirmNumber}).` : ''} We follow lead-safe work
              practices, and before work starts we will give you the EPA pamphlet “Renovate Right.”
            </p>
          </section>
        )}

        {quote.notes && (
          <section>
            <h3>Notes</h3>
            <p className="pre">{quote.notes}</p>
          </section>
        )}

        <section>
          <h3>Terms</h3>
          <ul className="small">
            <li>Prices are valid for {RULES.validDays} days from the proposal date.</li>
            <li>Paint colors are chosen by the client before work begins. Color changes after the start may cost extra.</li>
            <li>Work not listed above is quoted separately, including wood rot, drywall replacement and wallpaper removal. If we find hidden damage, we stop and give you a written price before doing more.</li>
            <li>Your deposit is applied to the total. If we cancel, we refund it in full.</li>
            <li>The total includes all taxes on materials. No sales tax is added to this price.</li>
            <li>We carry general liability and workers' compensation insurance. Certificates are available on request, including for your condo association.</li>
            <li>Work may be rescheduled for rain or named storms at no cost to either party.</li>
          </ul>
        </section>

        {BRAND.lienNotice && price.total > LIEN_NOTICE_THRESHOLD && (
          <section className="lien">
            <p>{BRAND.lienNotice}</p>
          </section>
        )}

        <section className="p-sign">
          <div><span className="line" /><small>Client signature and date</small></div>
          <div><span className="line" /><small>{BRAND.name}</small></div>
        </section>
      </article>
    </div>
  );
}
