# Supperspace

Minimal static placeholder site + Markdown blog skeleton built with Astro and Tailwind CSS.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Build output is generated in `dist/`.

## Cloudflare Pages

- Framework preset: `Astro`
- Build command: `npm run build`
- Output directory: `dist`

## Custom domain on Cloudflare Pages

1. Open your project in Cloudflare Pages.
2. Go to `Custom domains`.
3. Click `Set up a custom domain`.
4. Enter your domain and follow the DNS prompts.
5. Wait for SSL provisioning to complete.

## Content authoring

- Add posts in `src/content/blog/*.md`.
- Frontmatter schema lives in `src/content/config.ts`.
- `draft: true` posts are always hidden from published blog and RSS.
- The repo currently ships with no public posts.

## Feeds and indexing

- RSS feed: `/rss.xml`
- Sitemap: generated automatically by `@astrojs/sitemap`
- Robots file: `public/robots.txt`
