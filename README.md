# semoss.org

Static website for **SEMOSS** — the Apache 2.0 open-source governed enterprise AI platform.

Built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**. Running `npm run build` outputs a self-contained static bundle in `dist/` (`index.html`, compiled CSS/JS, `favicon.svg`, and `images/`) that can be hosted on any static web server: **Caddy, Nginx, Apache, GitHub Pages, Cloudflare Pages, S3/CloudFront, or Vercel**.

## Local Development

```bash
npm install
npm run dev
```

## Production Static Build

```bash
npm run build
# Output lives in dist/ — copy dist/* to any static web root
```

## Preview Production Build Locally

```bash
npm run preview
```
