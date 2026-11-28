# Fodderax Corporate Website

Official static corporate website for **Fodderax (富德牧)** (`www.fodderax.com`) — fodder & feed processing machinery manufacturer since 1973.

Built with **Astro 5** (`output: 'static'`, `trailingSlash: 'always'`).

## Local Development

```bash
npm install
npm run dev
```

Build and preview production static output locally:

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which automatically sets `SITE_URL` and `BASE_PATH` from the repository owner/name and deploys `./dist` to GitHub Pages.

> Note: GitHub Pages is static hosting and does not execute `public/api/inquiry.php`. Inquiry forms still validate client-side and direct visitors to WhatsApp (`+86 175 0399 6333`) and `sales@fodderax.com`.

## Hostinger Production Deployment (Custom Domain + PHP Forms)

Run a standard root build (`BASE_PATH=/` default):

```bash
npm ci
npm run build
```

Upload all contents of `dist/` (including `api/inquiry.php`, `robots.txt`, and `sitemap-index.xml`) to Hostinger `public_html/`.
