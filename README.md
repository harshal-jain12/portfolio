# Harshal Gosavi — Portfolio

A single-page portfolio site built with plain HTML, CSS and JavaScript (no build step, no framework — works anywhere).

## Structure
```
index.html          Main page (all sections)
css/style.css        Styles, color tokens, animations
js/script.js          Role rotator, dropdown menus, scroll reveal
resumes/              5 downloadable resume PDFs (Java FS, .NET, DBA, Healthcare IT, QA)
```

## Deploy on GitHub Pages (free hosting)

1. Create a new GitHub repository, e.g. `harshal-jain12/portfolio`.
2. Upload all files in this folder to the repo root (keep the `css/`, `js/`, `resumes/` folder structure intact).
3. In the repo: **Settings → Pages**.
4. Under "Build and deployment", set **Source: Deploy from a branch**.
5. Set **Branch: main**, folder: **/ (root)** → **Save**.
6. Wait 1–2 minutes. Your live site will be at:
   `https://harshal-jain12.github.io/portfolio/`

### Updating the site later
Any time you edit a file and push to `main`, GitHub Pages redeploys automatically within a minute or two.

## Editing content
- All text content lives directly in `index.html` — search for the section you want (About, Experience, Education, Projects, Certifications, Contact).
- To swap a resume PDF, replace the file in `resumes/` with the same filename, or update the `href` in the resume dropdown menus (there are two — one in the nav, one in the hero).
- Colors and fonts are defined once at the top of `css/style.css` under `:root` — change a value there and it updates everywhere.

## Notes
- No external JS frameworks or paid services used — 100% free to host and maintain.
- Fonts load from Google Fonts (Space Grotesk, Inter, IBM Plex Mono) via CDN link in `index.html`.
- Fully responsive down to mobile; includes a reduced-motion fallback for accessibility.
