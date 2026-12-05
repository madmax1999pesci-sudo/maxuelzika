// Quotes are kept in this browser's localStorage. No server, no account.
const KEY = 'palmetto.quotes.v1';
const COUNTER = 'palmetto.counter.v1';

export function loadQuotes() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function writeQuotes(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function getQuote(id) {
  return loadQuotes().find((q) => q.id === id) || null;
}

export function saveQuote(quote) {
  const list = loadQuotes();
  const i = list.findIndex((q) => q.id === quote.id);
  const stamped = { ...quote, updatedAt: new Date().toISOString() };
  if (i >= 0) list[i] = stamped;
  else list.unshift(stamped);
  writeQuotes(list);
  return stamped;
}

export function deleteQuote(id) {
  writeQuotes(loadQuotes().filter((q) => q.id !== id));
}

export function nextQuoteNumber(createdAt = new Date()) {
  const n = Number(localStorage.getItem(COUNTER) || '0') + 1;
  localStorage.setItem(COUNTER, String(n));
  return `PC-${new Date(createdAt).getFullYear()}-${String(n).padStart(4, '0')}`;
}
