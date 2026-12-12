# Zenvok Software — website

Static, single-page site for Zenvok's software testing & QA services. No build step.

- `index.html` – content and structure
- `styles.css` – design (logo palette: `#1D3FD6` → `#0A9FC4` → `#00C795`, ink `#0E1433`)
- `script.js` – menu, scroll reveals, contact form
- `assets/` – logo files

## Before going live
- Set your real inbox in `script.js` (`CONTACT_EMAIL`). The form opens the visitor's mail app; swap in Formspree or a backend if you want submissions without that.

## Deploy
Push to GitHub, then Settings → Pages → Deploy from branch `main` / root. Or drop the folder into Netlify / Vercel / Cloudflare Pages.
