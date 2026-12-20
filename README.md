# Rakesh Mohan — Portfolio

A pure HTML5/CSS3/Vanilla JavaScript portfolio website. No frameworks, no build tools, no dependencies.

## Upload to GitHub (2 ways)

**Option A — Upload in browser (no tools needed):**
1. Create a new repository on GitHub (e.g., `portfolio`), **do not** add a README/.gitignore/license via the UI (this package already has them)
2. On the repo page, click **“uploading an existing file”** and drag the **contents** of the `rakesh-mohan-portfolio` folder (so `index.html` sits at the repository root), then commit

**Option B — Git command line:**
```bash
cd rakesh-mohan-portfolio
git init
git add .
git commit -m "Initial commit — portfolio website"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Enable GitHub Pages (pick one)

**Method 1 — Deploy from branch (simplest):**
1. Repository **Settings** → **Pages**
2. **Source:** Deploy from a branch → **main** branch → **/ (root)** folder → **Save**
3. Wait 1–2 minutes; site goes live at `https://<your-username>.github.io/<repo-name>/`

**Method 2 — GitHub Actions (included workflow):**
1. Repository **Settings** → **Pages** → **Source:** **GitHub Actions**
2. The included `.github/workflows/deploy-pages.yml` builds and publishes the site automatically on every push to `main`

> `.nojekyll` is included so GitHub Pages serves files exactly as-is, skipping Jekyll processing.

## Local preview

No build step. Open `index.html` directly, or serve it (recommended, since some pages fetch JSON):
```bash
python3 -m http.server 8080   # then open http://localhost:8080
```

## Alternative hosting (Netlify / Cloudflare Pages / Vercel)

- Drag and drop the entire `rakesh-mohan-portfolio` folder
- No build command needed
- Publish directory: repository root

## File Structure

```
rakesh-mohan-portfolio/          ← upload these contents to the repo root
├── index.html                    ← Homepage
├── .nojekyll                     ← tells GitHub Pages to serve files as-is
├── .gitignore
├── .github/workflows/deploy-pages.yml  ← optional Actions auto-deploy
├── css/
│   ├── style.css                 ← Global styles
│   └── project.css               ← Project detail page styles
├── js/
│   ├── main.js                   ← Homepage interactions
│   └── projects.js               ← Project page interactions (lightbox, nav)
├── data/
│   └── projects.json             ← Project data (for JSON-driven pages)
├── assets/
│   ├── logos/logo.svg            ← Rakesh Mohan logo
│   ├── profile/profile.svg       ← Profile image
│   ├── hero/                     ← Homepage hero SVGs
│   ├── icons/                    ← Arrow, LinkedIn icons
│   ├── gifs/                     ← MORA & SETU motion GIFs
│   └── projects/
│       ├── mora/                 ← MORA case study assets
│       ├── setu/                 ← SETU case study assets
│       ├── project-03/           ← Varahi brand assets
│       ├── project-04/           ← Iconography assets
│       ├── project-05/           ← Illustration assets
│       ├── project-06/           ← Campaign assets
│       ├── project-07/           ← Mobile website assets
│       └── project-08/           ← Ads & illustration assets
└── projects/
    ├── mora.html                 ← MORA — UX Case Study
    ├── setu.html                 ← SETU — UX Case Study
    ├── varahi-brand-showcase.html← Varahi — Visual Identity & Brand Applications
    ├── project-03.html           ← (JSON-driven)
    ├── project-04.html           ← (JSON-driven)
    ├── project-05.html           ← (JSON-driven)
    ├── project-06.html           ← (JSON-driven)
    ├── project-07.html           ← (JSON-driven)
    └── project-08.html           ← Ads & Illustration
```

## Pages

| Page | File | Type |
|------|------|------|
| Homepage | `index.html` | Static HTML |
| MORA Case Study | `projects/mora.html` | Custom HTML |
| SETU Case Study | `projects/setu.html` | Custom HTML |
| Varahi Brand Showcase | `projects/varahi-brand-showcase.html` | Custom HTML |
| Project 03–07 | `projects/project-0X.html` | JSON-driven |
| Ads & Illustration | `projects/project-08.html` | JSON-driven |

## Technical Notes

- **Fonts:** Poppins + Playfair Display (loaded from Google Fonts CDN)
- **Images:** WebP format (photos), SVG (icons/logos/illustrations), PNG (wireframes/UI screens)
- **No build step required** — all files are ready to deploy as-is
- **Responsive:** Works on desktop, tablet, and mobile
- **No server-side code** — pure static files

## License

© 2025 Rakesh Mohan. All rights reserved.
