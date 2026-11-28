import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.resolve(__dirname, '../docs/ot/index.html');
const outDir = path.resolve(__dirname, '../docs/ot/slides');

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const browser = await puppeteer.launch({
  headless: 'new',
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  args: ['--no-sandbox']
});

const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 2 });
await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });

// Force override all positioning with !important
await page.addStyleTag({ content: `
  #gnb { display: none !important; }
  html, body { background: #fff !important; overflow: hidden !important; }
  #stage {
    position: fixed !important;
    top: 0 !important;
    left: 0 !important;
    width: 1280px !important;
    height: 720px !important;
    transform: none !important;
  }
`});

const count = await page.evaluate(() => document.querySelectorAll('.slide').length);
console.log(`Found ${count} slides`);

for (let i = 0; i < count; i++) {
  await page.evaluate((idx) => {
    document.querySelectorAll('.slide').forEach((s, j) => s.classList.toggle('active', j === idx));
  }, i);

  const num = String(i + 1).padStart(2, '0');
  await page.screenshot({
    path: path.join(outDir, `ot-${num}.png`),
    type: 'png',
    clip: { x: 0, y: 0, width: 1280, height: 720 }
  });
  console.log(`  ot-${num}.png`);
}

await browser.close();
console.log(`Done — ${count} slides exported to ${outDir}`);
