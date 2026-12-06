// Builds ../cv.pdf from cv.html with Playwright (Chromium).
// One-time setup in this folder:  npm install   (uses an installed Chromium; else: npx playwright install chromium)
// Build:                           npm run build   (or: node build.mjs)
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const source = pathToFileURL(path.join(here, 'cv.html')).href;
const output = path.join(here, '..', 'cv.pdf');

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(source, { waitUntil: 'load' });
  const updated = await page.$eval('meta[name="cv-updated"]', m => m.content);

  // Footer sits in the bottom page margin; its side padding matches the @page left/right margins in cv.html.
  const footerTemplate = `
    <div style="width:100%; box-sizing:border-box; padding:0 30mm 0 20mm; display:flex; justify-content:space-between;
                font-family:'Times New Roman', Times, 'Liberation Serif', serif; font-size:9pt; color:#000;">
      <span>Mohamad Arsya Kaukabi — CV</span>
      <span>Last updated ${updated}</span>
      <span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span>
    </div>`;

  await page.pdf({
    path: output,
    preferCSSPageSize: true,   // A4 and margins come from @page in cv.html
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate,
  });
  console.log('Wrote', output);
} finally {
  await browser.close();
}
