# Bhushan Technologies — Official Website

Static, high-performance business website for **Bhushan Technologies** (*Intelligence into Execution.*).

## Architecture

Zero-framework, zero-backend static site engineered for fast global delivery on **Cloudflare Pages**:

```text
.
├── index.html               # Semantic HTML5 landing page (Home, Solutions, Services, Work, About, Contact)
├── 404.html                 # Custom branded 404 page served automatically by Cloudflare Pages
├── _headers                 # Cloudflare Pages security & static-asset caching headers
├── robots.txt               # Search crawler directives
├── assets/
│   ├── css/
│   │   └── styles.css       # Mobile-first responsive CSS design system
│   ├── js/
│   │   └── main.js          # Vanilla JS navigation, active scroll spy, reveal observer, WhatsApp enquiry composer
│   └── img/
│       ├── favicon.svg      # Geometric B-inspired brand mark SVG
│       ├── og-card.svg      # Open Graph social card source
│       └── og-card.png      # Open Graph social card raster (1200x630)
└── README.md
```

## Local Preview

Run any static HTTP server from the repository root:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deployment (Cloudflare Pages — Free Tier)

**Production deployment is intentionally pending final browser QA and approval.** The active implementation is being reviewed on `version/gemini`; the production `main` branch will be created only after that review is complete.

After approval:

1. Connect `https://github.com/padmabhushanpagare/bhushan-technologies-` in the Cloudflare Pages dashboard.
2. Select `main` as the production branch.
3. Leave **Build command** empty and set **Build output directory** to `/` (repository root).
4. Deploy. Cloudflare Pages will serve the site over HTTPS on its assigned `*.pages.dev` subdomain and apply `_headers` and `404.html`.

After the production domain is assigned, add its canonical URL and absolute Open Graph/Twitter image URLs to the page metadata.
