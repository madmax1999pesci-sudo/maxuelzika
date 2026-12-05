// A shared proposal is the quote itself, compressed into the link.
// Nothing is uploaded: whoever opens the link decodes it in their browser.
const toB64Url = (bytes) =>
  btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64Url = (s) => {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/');
  return Uint8Array.from(atob(b64 + '==='.slice((b64.length + 3) % 4)), (c) => c.charCodeAt(0));
};

const SHARED_FIELDS = ['number', 'createdAt', 'client', 'paintGrade', 'rooms', 'exterior', 'zone', 'rush', 'repeatCustomer', 'extraDiscountPct', 'notes'];

export function encodeQuote(quote) {
  const slim = Object.fromEntries(SHARED_FIELDS.map((k) => [k, quote[k]]));
  return toB64Url(new TextEncoder().encode(JSON.stringify(slim)));
}

export function decodeQuote(token) {
  try {
    return JSON.parse(new TextDecoder().decode(fromB64Url(token)));
  } catch {
    return null;
  }
}

export function shareUrl(quote) {
  return `${location.origin}${location.pathname}#/p/${encodeQuote(quote)}`;
}
