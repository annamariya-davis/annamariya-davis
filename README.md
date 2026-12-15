# Anna Mariya — Cybersecurity Portfolio

A responsive, front-end-only portfolio built with HTML, CSS, and vanilla JavaScript.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a modern browser, or run a local static server from this folder:
   - Python: `python -m http.server 8000`
   - Then visit `http://localhost:8000`

## Personalize before publishing
Open `script.js` and fill the `PROFILE` values:
- `github`: full GitHub profile URL
- `linkedin`: full LinkedIn profile URL
- `email`: professional email address

Replace `assets/profile.svg` with your own profile photo if desired (keep the same filename, or update the image path in `index.html`).
Replace the illustrative evidence images in `assets/` with sanitized screenshots from your authorized lab. The current gallery images are clearly marked as placeholders.
Replace `assets/project-report-placeholder.txt` with your actual report, then update the report link in `index.html`.
Review the project descriptions and skill indicators so they accurately represent your own work and current proficiency. Update `resume.txt` with verified contact details and any additional experience.

## Deploy
### GitHub Pages
1. Create a GitHub repository and upload the contents of this folder to the repository root.
2. In repository Settings → Pages, choose deployment from the `main` branch and `/ (root)`.
3. Save and wait for the published site URL.

### Netlify
Drag the extracted project folder into Netlify's manual deploy area, or connect the GitHub repository. No build command is needed; publish directory is `.`.

## Notes
- No backend, database, Firebase, or build tooling is used.
- Google Fonts are loaded from Google Fonts; system fallbacks are provided.
- Social/contact links are intentionally inactive until you add your own URLs.
- Project report and proof-of-concept screenshots are placeholders until replaced with your real, redacted materials.
