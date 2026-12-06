Personal website of Mohamad Arsya Kaukabi: one static page (`index.html`) with the photo `profil-480.jpg`; no build step.
To update, edit the content in `index.html` and change the "Last updated" date in the footer.
To deploy, push to `main`; GitHub Pages serves the repository root (Settings → Pages → Deploy from a branch → `main` / root).
Generated files: `cv.pdf` (from `cv/cv.html`), `og-image.png` (from `og/og.html`), and `favicon-32.png` and `apple-touch-icon.png` (from `favicon.svg`). To rebuild them, run `npm install` once in `cv/`, then `npm run build` (Playwright with Chromium).
