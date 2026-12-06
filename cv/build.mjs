// Builds the site's generated files with Playwright (Chromium):
//   ../cv.pdf                 from cv.html
//   ../og-image.png           from ../og/og.html (1200×630 link-preview image)
//   ../favicon-32.png         from ../favicon.svg
//   ../apple-touch-icon.png   from ../favicon.svg, square corners (iOS rounds them)
// One-time setup in this folder:  npm install   (uses an installed Chromium; else: npx playwright install chromium)
// Build:                           npm run build   (or: node build.mjs)
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const fileUrl = p => pathToFileURL(path.join(root, p)).href;

const browser = await chromium.launch();
try {
  // CV
  {
    const page = await browser.newPage();
    await page.goto(fileUrl('cv/cv.html'), { waitUntil: 'load' });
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
      path: path.join(root, 'cv.pdf'),
      preferCSSPageSize: true,   // A4 and margins come from @page in cv.html
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate,
    });
    await page.close();
    console.log('Wrote cv.pdf');
  }

  // Link-preview image
  {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.goto(fileUrl('og/og.html'), { waitUntil: 'load' });
    await page.screenshot({ path: path.join(root, 'og-image.png'), clip: { x: 0, y: 0, width: 1200, height: 630 } });
    await page.close();
    console.log('Wrote og-image.png');
  }

  // Favicon PNGs
  {
    const svg = fs.readFileSync(path.join(root, 'favicon.svg'), 'utf8');
    const icons = [
      { file: 'favicon-32.png', size: 32, svg },
      { file: 'apple-touch-icon.png', size: 180, svg: svg.replace(/ rx="[^"]*"/, '') },
    ];
    for (const { file, size, svg: src } of icons) {
      const page = await browser.newPage({ viewport: { width: size, height: size } });
      await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${src}`);
      await page.screenshot({ path: path.join(root, file), omitBackground: true });
      await page.close();
      console.log('Wrote', file);
    }
  }
} finally {
  await browser.close();
}
