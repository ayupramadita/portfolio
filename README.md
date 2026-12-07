# ayu-portfolio

Portfolio website for Ayu Pramadita Dewi - Quality Assurance Analyst, Business Analyst,
and Project Manager. Single-page home with one case study page per product/project.

Built by hand with vanilla HTML, CSS, and JS. No frameworks, no build step.
Content lives in `assets/data.js`; `assets/main.js` and `assets/case.js` render it.

## Run locally

```bash
python -m http.server 8080
# open http://localhost:8080
```

## Deploy (GitHub Pages)

1. Create a repo named `ayu-portfolio` (or any name) and push this folder.
2. Settings → Pages → Deploy from branch → `main` / `(root)`.
3. Site is live at `https://<username>.github.io/ayu-portfolio/`.

## Editing content

- **Text, stats, skills, experience, case studies:** edit `assets/data.js`.
- **Structure or styling:** `index.html` / `assets/styles.css`.
- **Case page shells:** regenerate with `python tools/gen_cases.py` after changing
  the page list (titles/descriptions come from that script).

## Sources

All content is sourced from the Notion portfolio export and the CV PDF
(`assets/Ayu_Pramadita_Dewi-CV.pdf`). Nothing is invented; project periods are
left blank where the sources don't state them.
