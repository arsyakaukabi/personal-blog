Personal website of Mohamad Arsya Kaukabi: plain static pages, no framework and no build step.
Pages: `index.html` (Home), `research/`, `engineering/`, `education/`, `awards/` and `more/`, each with its own `index.html`. Shared styles are in `assets/site.css` and shared scripts (Expand all, printing) in `assets/site.js`. The header, tab bar and footer are repeated in each page, so change them in all six.
To update, edit the content in the page concerned and change the "Last updated" date in the footer of each page and the `lastmod` dates in `sitemap.xml`.
To deploy, push to `main`; GitHub Pages serves the repository root (Settings → Pages → Deploy from a branch → `main` / root).
Generated files: `cv.pdf` (from `cv/cv.html`), `og-image.png` (from `og/og.html`), and `favicon-32.png` and `apple-touch-icon.png` (from `favicon.svg`). To rebuild them, run `npm install` once in `cv/`, then `npm run build` (Playwright with Chromium).
Publications appear in four places that must agree: the cards and the JSON-LD (`ScholarlyArticle` list) on `research/index.html`, the publication counts on the Home page, and `llms.txt` at the root.
