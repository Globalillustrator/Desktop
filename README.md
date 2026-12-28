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
│   ├── future.css                ← Homepage futuristic theme (dark tech ambience)
│   └── project.css               ← Project detail page styles
├── js/
│   ├── main.js                   ← Homepage interactions
│   ├── future.js                 ← Homepage futuristic effects (atom field, custom cursor, hero starfield)
│   └── projects.js               ← Project page interactions (lightbox, nav)
├── data/
│   └── projects.json             ← Project data (for JSON-driven pages)
├── assets/
│   ├── logos/logo.svg            ← Rakesh Mohan logo
│   ├── profile/
│   │   ├── rakesh-portrait.webp  ← Homepage header portrait (avatar, top-left)
│   │   └── profile.svg           ← Profile image placeholder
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

- **Fonts:** Poppins + Playfair Display (project pages); Space Grotesk, Inter + JetBrains Mono accents (homepage futuristic theme) — all loaded from Google Fonts CDN
- **Images:** WebP format (photos), SVG (icons/logos/illustrations), PNG (wireframes/UI screens)
- **No build step required** — all files are ready to deploy as-is
- **Responsive:** Works on desktop, tablet, and mobile
- **No server-side code** — pure static files

## License

© 2025 Rakesh Mohan. All rights reserved.
