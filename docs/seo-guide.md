# SEO Implementation Guide

## Technical SEO
- Dynamic metadata via Next.js `metadata` export.
- Canonical URLs via `alternates` metadata.
- Robots.txt via `app/robots.ts`.
- Sitemap via `app/sitemap.ts`.
- Open Graph metadata in layout.
- JSON-LD ready for page-level injection.

## Content SEO
- Blog-friendly routes with slug-based URLs.
- Public content API endpoints ready for indexing.

## Performance SEO
- Image optimization via Next.js.
- Code splitting and tree-shaking by default.
- Tailwind + utility-first CSS for minimal bundles.

## Core Web Vitals
- Mobile-first layout and minimal CLS with fixed layout blocks.
- TTFB optimized via SSR and edge caching.
