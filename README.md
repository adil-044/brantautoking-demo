# Brant Auto King — quote request demo

Static Next.js demo for [Brant Auto King](https://www.instagram.com/brantautoking/) (Brantford, ON). Built by [Uptisement](https://uptisement.com).

**Live:** https://adil-044.github.io/brantautoking-demo/

## Stack

- Next.js App Router + TypeScript + Tailwind
- Static export (`output: 'export'`) with `basePath: '/brantautoking-demo'`
- Deployed via GitHub Actions → GitHub Pages

## Local

```bash
npm install
npm run build
npx serve out
```

## Honesty constraints

This demo intentionally omits phone numbers, email, reviews, ratings, testimonials, prices, and unevidenced services. It is marked `noindex` and ships a disallow-all `robots.txt`.
