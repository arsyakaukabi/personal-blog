Personal website of Mohamad Arsya Kaukabi: one static page (`index.html`) with the photo `profil-480.jpg`; no build step.
To update, edit the content in `index.html` and change the "Last updated" date in the footer.
To deploy, push to `main`; GitHub Pages serves the repository root (Settings → Pages → Deploy from a branch → `main` / root).
The CV (`cv.pdf`) is generated from `cv/cv.html`: run `npm install` once in `cv/`, then `npm run build` (Playwright with Chromium).
