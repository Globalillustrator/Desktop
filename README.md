# Rakesh Mohan — Portfolio

A pure HTML5/CSS3/Vanilla JavaScript portfolio website. No frameworks, no build tools, no dependencies.

## Quick Start

1. **Upload to GitHub:**
   - Create a new repository (e.g., `portfolio`)
   - Upload all files from this package to the repository root
   - The `index.html` must be at the repository root

2. **Enable GitHub Pages:**
   - Go to repository **Settings** → **Pages**
   - Under **Source**, select **Deploy from a branch**
   - Select **main** branch and **/ (root)** folder
   - Click **Save**
   - Your site will be live at `https://yourusername.github.io/portfolio/`

3. **Alternative hosting (Netlify / Cloudflare Pages / Vercel):**
   - Drag and drop the entire `portfolio` folder
   - No build command needed
   - Publish directory: `portfolio` (or root if uploading contents directly)

## File Structure

```
portfolio/
├── index.html                    ← Homepage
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
│   ├── gifs/                     ← MORA & FEGO motion GIFs
│   └── projects/
│       ├── mora/                 ← MORA case study assets
│       ├── fego/                 ← FEGO case study assets
│       ├── project-03/           ← Varahi brand assets
│       ├── project-04/           ← Iconography assets
│       ├── project-05/           ← Illustration assets
│       ├── project-06/           ← Campaign assets
│       ├── project-07/           ← Mobile website assets
│       └── project-08/           ← Ads & illustration assets
└── projects/
    ├── mora.html                 ← MORA — UX Case Study
    ├── fego.html                 ← FEGO — UX Case Study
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
| FEGO Case Study | `projects/fego.html` | Custom HTML |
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
