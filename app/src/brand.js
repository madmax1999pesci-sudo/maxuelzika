// Company details printed on every proposal. Fictional business: replace before real use.
export const BRAND = {
  name: 'Palmetto Coat Painting Co.',
  tagline: 'Residential painting across Miami-Dade',
  phone: '(305) 555-0142',
  email: 'quotes@palmettocoat.example',
  // Miami-Dade County certificate of competency number (painting). Required to pull permits.
  licenseNumber: '',
  // EPA Lead-Safe Certified Firm number. The lead-safe note only claims certification when this is set.
  epaFirmNumber: '',
  // Florida Construction Lien Law notice (s. 713.015, F.S.) for residential contracts over $2,500.
  // Must be the statute's exact text: have a lawyer supply it. Leave empty until then.
  lienNotice: '',
};

export const LIEN_NOTICE_THRESHOLD = 2500;

// Setup items still missing, shown only to the company (never to clients).
export function missingSetup(total = 0) {
  const missing = [];
  if (!BRAND.licenseNumber) missing.push('certificate of competency number');
  if (total > LIEN_NOTICE_THRESHOLD && !BRAND.lienNotice) missing.push('Florida lien law notice for jobs over $2,500 (s. 713.015, text from a lawyer)');
  return missing;
}
