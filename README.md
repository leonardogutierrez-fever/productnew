# Product News

A minimalist Next.js blog that surfaces the daily PM digests stored as HTML
files in `posts/`. Each post is read from disk at build time, the body is
extracted, and the homepage lists posts newest-first.

## What's here

- `app/` – Next.js App Router (homepage + dynamic post pages)
- `lib/posts.js` – HTML parser that pulls title, date (from filename), and body
- `posts/` – Source HTML digests, one per day. Add or replace files here.
- `app/globals.css` – Modern minimalist styles (light + dark)

## Disclaimer

The site shows a clear disclaimer on the homepage and every post: content is
AI-generated and aggregates from multiple PM blogs; the original ideas and
reporting belong to the linked sources.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

You have two paths. Both work — pick whichever is faster for you.

### Option A — GitHub + Vercel dashboard (recommended)

1. Initialize a Git repo at the root of `blog-site/`:
   ```bash
   cd "blog-site"
   git init
   git add .
   git commit -m "Initial commit: Product News blog"
   ```
2. Create a new empty repo on GitHub (e.g. `product-news`) and push:
   ```bash
   git remote add origin git@github.com:<your-username>/product-news.git
   git branch -M main
   git push -u origin main
   ```
3. Go to https://vercel.com/new, import the repo, and click **Deploy**.
   Vercel auto-detects Next.js — no settings needed.

### Option B — Vercel CLI

1. Install once: `npm i -g vercel`
2. From inside `blog-site/`:
   ```bash
   vercel        # first run: links the project
   vercel --prod # promote to production
   ```

## Adding new posts

Drop a new `.html` file into `posts/`. The filename should contain a date in
`YYYY-MM-DD` format (e.g. `pm-daily-digest-2026-06-01.html`) so the loader can
sort it correctly.

The loader extracts:
- **Title** from `<title>...</title>`
- **Date** from the filename
- **Body** from inside `<body>` (the original `<header>` and `<footer>` are
  stripped because the site renders its own)

## Tech

- Next.js 14 (App Router, JavaScript)
- No CSS framework — pure CSS variables with a built-in dark mode
- No external HTML parser — minimal regex extractors in `lib/posts.js`
