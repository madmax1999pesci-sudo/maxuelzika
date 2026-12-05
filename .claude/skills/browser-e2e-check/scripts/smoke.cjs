// Smoke test of the main flow in a real browser.
// Usage: node smoke.cjs [baseUrl] [outDir]
const { chromium } = require('playwright');
const fs = require('fs');
const base = process.argv[2] || 'http://localhost:4173';
const out = process.argv[3] || '/tmp/e2e';
fs.mkdirSync(out, { recursive: true });

const results = [];
const check = (name, ok, detail = '') => {
  results.push(ok);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
};

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

  await page.goto(`${base}/#/new`);
  await page.click('text=Save and view proposal');
  check('saving without a client name shows an error', (await page.locator('.error').count()) === 1);

  await page.fill('#client-name', 'Test Client');
  check('error clears after editing', (await page.locator('.error').count()) === 0);
  await page.click('text=+ Add room');
  check('second room added', (await page.locator('.room').count()) === 2);
  const total = await page.textContent('.total strong');
  check('live total shown', /\$\d/.test(total), total);
  await page.screenshot({ path: `${out}/form.png`, fullPage: true });

  await page.click('text=Save and view proposal');
  await page.waitForSelector('.proposal');
  const pTotal = await page.textContent('tr.grand .num');
  check('proposal total matches form total', pTotal.trim() === total.trim(), pTotal);
  await page.screenshot({ path: `${out}/proposal.png`, fullPage: true });

  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: `${out}/proposal.pdf`, format: 'Letter', printBackground: true });
  await page.emulateMedia({ media: 'screen' });
  check('PDF written', fs.statSync(`${out}/proposal.pdf`).size > 5000);

  await page.click('text=Copy client link');
  const link = await page.evaluate(() => navigator.clipboard.readText());
  const phone = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await phone.goto(link);
  await phone.waitForSelector('.proposal');
  check('client link opens on a fresh phone browser', (await phone.textContent('tr.grand .num')).trim() === pTotal.trim());
  check('client link hides app navigation', (await phone.locator('nav').count()) === 0);
  const overflow = await phone.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  check('no horizontal scroll on phone', !overflow);
  await phone.screenshot({ path: `${out}/client-phone.png`, fullPage: true });

  await page.goto(`${base}/#/`);
  await page.waitForSelector('table.list');
  check('quote appears in the list', (await page.locator('table.list tbody tr').count()) >= 1);
  await page.screenshot({ path: `${out}/list.png`, fullPage: true });

  await page.goto(`${base}/#/resources`);
  await page.waitForSelector('.links a');
  check('resources page lists links', (await page.locator('.links a').count()) >= 5);

  check('no console errors', errors.length === 0, errors.join(' | '));
  await browser.close();
  const failed = results.filter((r) => !r).length;
  console.log(`\n${results.length - failed}/${results.length} checks passed. Screenshots and PDF in ${out}`);
  process.exit(failed ? 1 : 0);
})().catch((e) => {
  console.error('FAIL  smoke test crashed:', e.message);
  process.exit(1);
});
