# semoss.org

Modern open-source website for **SEMOSS** — the Apache 2.0 Enterprise AI, Agents, MCP & Data Platform.

Built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**, ready for zero-config free hosting on **Vercel**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel (Free Hobby Tier)

### Option 1: GitHub + Vercel Dashboard
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects Vite via `vercel.json` (`npm run build` → `dist`).
4. Add `semoss.org` as a custom domain in **Project Settings → Domains**.

### Option 2: Vercel CLI
```bash
npx vercel
# For production:
npx vercel --prod
```
