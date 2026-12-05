// A shared proposal is the quote itself, packed into the link.
// Nothing is uploaded: whoever opens the link decodes it in their browser.
// Only the client's name travels in the link (no phone, email or address),
// because links end up in browser history, message logs and link scanners.
const MAX_TOKEN = 16000;
const MAX_ROOMS = 100;

const toB64Url = (bytes) => {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const fromB64Url = (s) => {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/');
  return Uint8Array.from(atob(b64 + '==='.slice((b64.length + 3) % 4)), (c) => c.charCodeAt(0));
};

const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
const flag = (v) => v === true;
const val = (v) => (typeof v === 'number' || typeof v === 'string' ? v : 0);
const oneOf = (v, options, fallback) => (options.includes(v) ? v : fallback);

// Rebuild a quote from untrusted data, keeping only known fields of the right type.
export function sanitizeQuote(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const rooms = Array.isArray(raw.rooms) ? raw.rooms : [];
  const ext = raw.exterior && typeof raw.exterior === 'object' ? raw.exterior : {};
  return {
    number: str(raw.number, 40),
    createdAt: Number.isNaN(new Date(raw.createdAt).getTime()) ? new Date().toISOString() : String(raw.createdAt).slice(0, 40),
    client: { name: str(raw.client?.name, 120) },
    paintGrade: oneOf(raw.paintGrade, ['standard', 'premium'], 'standard'),
    rooms: rooms
      .filter((r) => r && typeof r === 'object' && !Array.isArray(r))
      .slice(0, MAX_ROOMS)
      .map((r) => ({
        name: str(r.name, 80),
        length: val(r.length),
        width: val(r.width),
        height: val(r.height),
        doors: val(r.doors),
        windows: val(r.windows),
        paintWalls: flag(r.paintWalls),
        paintCeiling: flag(r.paintCeiling),
        paintTrim: flag(r.paintTrim),
        paintDoors: flag(r.paintDoors),
        darkToLight: flag(r.darkToLight),
        condition: oneOf(r.condition, ['good', 'fair', 'poor'], 'good'),
      })),
    exterior: {
      enabled: flag(ext.enabled),
      sqft: val(ext.sqft),
      pressureWash: flag(ext.pressureWash),
      condition: oneOf(ext.condition, ['good', 'fair', 'poor'], 'good'),
    },
    zone: oneOf(raw.zone, ['A', 'B', 'C'], 'A'),
    rush: flag(raw.rush),
    repeatCustomer: flag(raw.repeatCustomer),
    pre1978: flag(raw.pre1978),
    extraDiscountPct: val(raw.extraDiscountPct),
    notes: str(raw.notes, 1000),
  };
}

export function encodeQuote(quote) {
  const slim = sanitizeQuote(quote);
  return toB64Url(new TextEncoder().encode(JSON.stringify(slim)));
}

export function decodeQuote(token) {
  if (!token || token.length > MAX_TOKEN) return null;
  try {
    return sanitizeQuote(JSON.parse(new TextDecoder().decode(fromB64Url(token))));
  } catch {
    return null;
  }
}

export function shareUrl(quote) {
  return `${location.origin}${location.pathname}#/p/${encodeQuote(quote)}`;
}
