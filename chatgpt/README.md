# Bhushan Technologies — Website Starter

A responsive, static website built with HTML, CSS and vanilla JavaScript. No build step, framework, paid API or database is required.

## Before publishing

1. Open `script.js`.
2. Replace `REPLACE_WITH_YOUR_EMAIL` with an inbox you control.
3. Review the project descriptions and status labels in `index.html`.
4. Test the contact form on desktop and mobile.
5. Replace or remove any social links that are not yet active.

The enquiry form uses the visitor's email application (`mailto:`). It does not store submissions or send data to a third-party service.

## Run locally

Open `index.html` in a browser. For a local server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish free with Cloudflare Pages

1. Create a GitHub account if you do not already have one.
2. Create a public repository named `bhushan-technologies`.
3. Upload `index.html`, `styles.css`, `script.js` and this README to the repository root.
4. Create a Cloudflare account and open **Workers & Pages → Create → Pages → Connect to Git** (the dashboard wording may evolve).
5. Connect the repository.
6. Choose no framework / static HTML. Set the build command to blank and the output directory to `/`.
7. Deploy. Cloudflare will provide a `*.pages.dev` address.

Official references:
- Cloudflare Pages: https://developers.cloudflare.com/pages/
- Cloudflare Pages limits: https://developers.cloudflare.com/pages/platform/limits/
- GitHub: https://github.com/

## Notes

- The site is static and has no server-side form handler.
- Google Fonts are loaded from Google Fonts; system fonts remain as fallbacks.
- No testimonials, client logos, revenue claims or unverified performance metrics are included.
- The portfolio cards clearly label concepts and work in development.
- A custom domain can be connected later without rebuilding the site.
