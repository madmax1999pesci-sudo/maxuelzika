let seq = 0;
export const uid = () => `${Date.now().toString(36)}${(seq++).toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export const blankRoom = (n = 1) => ({
  id: uid(),
  name: n === 1 ? 'Living room' : `Room ${n}`,
  length: 12,
  width: 12,
  height: 9,
  doors: 1,
  windows: 1,
  paintWalls: true,
  paintCeiling: true,
  paintTrim: true,
  paintDoors: false,
  condition: 'good',
  darkToLight: false,
});

export const blankQuote = () => ({
  id: uid(),
  number: '',
  status: 'draft',
  createdAt: new Date().toISOString(),
  client: { name: '', email: '', phone: '', address: '' },
  paintGrade: 'standard',
  rooms: [blankRoom(1)],
  exterior: { enabled: false, sqft: 0, pressureWash: true, condition: 'good' },
  pre1978: false,
  zone: 'A',
  rush: false,
  repeatCustomer: false,
  extraDiscountPct: 0,
  notes: '',
});

export const STATUSES = ['draft', 'sent', 'accepted', 'declined'];
