// Ambil screenshot 4 website -> assets/*.jpg
// Cara pakai (sekali saja, di laptop kamu):
//   npm i -D playwright && npx playwright install chromium
//   node ambil-preview.mjs
import { chromium } from 'playwright';
import { mkdirSync } from 'fs';

const sites = {
  uatas:    'https://uatas.id/',
  adakami:  'https://www.adakami.id/',
  lencir:   'https://lencirindonesia.com/',
  koperasi: 'https://koperasijasabhakti.co.id/',
};

mkdirSync('assets', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });

for (const [slug, url] of Object.entries(sites)) {
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(1500); // tunggu animasi/hero selesai
    await page.screenshot({ path: `assets/${slug}.jpg`, type: 'jpeg', quality: 88 }); // viewport atas saja
    console.log('✓', slug);
  } catch (e) {
    console.log('✗', slug, e.message);
  }
}
await browser.close();
