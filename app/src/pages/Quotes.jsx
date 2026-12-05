import { useState } from 'react';
import { deleteQuote, loadQuotes, nextQuoteNumber, saveQuote } from '../lib/storage.js';
import { money0, date } from '../lib/format.js';
import { STATUSES, uid } from '../lib/blank.js';
import { priceQuote } from '../pricing/engine.js';

export default function Quotes() {
  const [quotes, setQuotes] = useState(loadQuotes);
  const [filter, setFilter] = useState('all');
  const refresh = () => setQuotes(loadQuotes());

  const totalOf = (q) => priceQuote(q).total;
  const sum = (list) => list.reduce((s, q) => s + totalOf(q), 0);
  const open = quotes.filter((q) => q.status === 'draft' || q.status === 'sent');
  const accepted = quotes.filter((q) => q.status === 'accepted');
  const decided = quotes.filter((q) => q.status === 'accepted' || q.status === 'declined');
  const shown = filter === 'all' ? quotes : quotes.filter((q) => q.status === filter);

  const duplicate = (q) => {
    saveQuote({ ...q, id: uid(), number: nextQuoteNumber(), status: 'draft', createdAt: new Date().toISOString(), total: priceQuote(q).total });
    refresh();
  };
  const remove = (q) => {
    if (confirm(`Delete quote ${q.number} for ${q.client?.name}? This can't be undone.`)) {
      deleteQuote(q.id);
      refresh();
    }
  };
  const setStatus = (q, status) => {
    saveQuote({ ...q, status });
    refresh();
  };

  return (
    <div>
      <div className="row between">
        <h1>Quotes</h1>
        <a className="button primary" href="#/new">+ New quote</a>
      </div>

      <div className="stats">
        <div className="card stat"><span>Open quotes</span><strong>{open.length}</strong><small>{money0(sum(open))} waiting on a decision</small></div>
        <div className="card stat"><span>Accepted</span><strong>{money0(sum(accepted))}</strong><small>{accepted.length} job{accepted.length === 1 ? '' : 's'}</small></div>
        <div className="card stat"><span>Win rate</span><strong>{decided.length ? `${Math.round((accepted.length / decided.length) * 100)}%` : '—'}</strong><small>of {decided.length} decided quote{decided.length === 1 ? '' : 's'}</small></div>
      </div>

      {quotes.length === 0 ? (
        <div className="card empty">
          <h2>No quotes yet</h2>
          <p>Create your first quote: enter the rooms, and the price and proposal are built for you.</p>
          <a className="button primary" href="#/new">Create a quote</a>
        </div>
      ) : (
        <div className="card">
          <div className="row wrap tabs">
            {['all', ...STATUSES].map((s) => (
              <button key={s} type="button" className={filter === s ? 'tab active' : 'tab'} onClick={() => setFilter(s)}>
                {s[0].toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
          <div className="table-wrap">
            <table className="list">
              <thead><tr><th>Quote</th><th>Client</th><th>Date</th><th className="num">Total</th><th>Status</th><th /></tr></thead>
              <tbody>
                {shown.map((q) => (
                  <tr key={q.id}>
                    <td><a href={`#/proposal/${q.id}`}>{q.number}</a></td>
                    <td>{q.client?.name}<div className="muted small">{q.client?.address}</div></td>
                    <td>{date(q.createdAt)}</td>
                    <td className="num">{money0(totalOf(q))}</td>
                    <td>
                      <select className={`status ${q.status}`} value={q.status} onChange={(e) => setStatus(q, e.target.value)} aria-label={`Status of ${q.number}`}>
                        {STATUSES.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
                      </select>
                    </td>
                    <td className="actions"><div>
                      <a href={`#/edit/${q.id}`}>Edit</a>
                      <button type="button" className="link" onClick={() => duplicate(q)}>Duplicate</button>
                      <button type="button" className="link danger" onClick={() => remove(q)}>Delete</button>
                    </div></td>
                  </tr>
                ))}
                {shown.length === 0 && <tr><td colSpan="6" className="muted">No {filter} quotes.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}
      <p className="muted small">Quotes are saved in this browser only. Clearing the browser's data deletes them.</p>
    </div>
  );
}
