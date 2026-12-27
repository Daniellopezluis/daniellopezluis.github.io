# lifesheet

A quiet, utilitarian living CV for **Daniel Lopez Luis** — structured as a short first-person essay with interactive margin notes.

## Structure

- `index.html` — entry point
- `src/data/essay.js` — single source of truth for EN/ES prose, margin notes, and timeline
- `src/app.js` — lightweight SPA logic (margin notes, timeline expand, EN/ES, print, 404)
- `src/styles/main.css` — utilitarian dark editorial layout (`#0a0a0a`)
- `src/styles/print.css` — clean recruiter print / PDF stylesheet
- `.github/workflows/deploy.yml` — automatic GitHub Pages deployment

## Local Preview

```bash
python -m http.server 8000
```

## GitHub Pages & Custom Domain

1. Push to GitHub and set **Settings → Pages → Source: GitHub Actions**.
2. To use a custom domain, add a `CNAME` file in the repo root with your domain, point your DNS (`A` records for apex or `CNAME` for subdomain) to GitHub Pages, and enable **Enforce HTTPS**.
