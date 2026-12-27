# lifesheet

Personal site & living CV for **Daniel Lopez Luis** — live at [daniellopezluis.github.io](https://daniellopezluis.github.io).

Zero build step, pure HTML/CSS/ES modules, bilingual (`en / es`), with static single-page PDF CVs.

## Files

- `index.html` — entry point
- `src/data/essay.js` — essay copy, margin notes, and timeline (`en / es`)
- `src/app.js` — SPA state, margin notes, timeline, and language toggle
- `src/styles/main.css` — utilitarian dark layout
- `daniel_lopez_cv.pdf` / `daniel_lopez_cv_es.pdf` — static 1-page PDF resumes
- `scripts/build_cv.py` — regenerates both PDFs via headless Chrome

## Local preview

```bash
python -m http.server 8000
```

## Updating

- Edit web copy in `src/data/essay.js`.
- Edit CV PDFs in `scripts/build_cv.py` and run `python scripts/build_cv.py`.
- Push to `main` — GitHub Actions deploys automatically to GitHub Pages.
