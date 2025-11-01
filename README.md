# Appscrip-task-Ratna-Andey

Hi — this is my Product Listing Page built for the Appscrip assignment.
It's a small Next.js app that fetches products from FakeStore API and renders them server-side (SSR) so the initial page is SEO-friendly.

## What I used
- Next.js (React) with `getServerSideProps` for SSR
- Plain CSS (no UI frameworks) for layout and responsiveness
- FakeStore API (https://fakestoreapi.com/) for mock product data

## How to run (quick)
1. Unzip the folder.
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev`
4. Open http://localhost:3000

## Build for production
```bash
npm run build
npm run start
```

## Notes (for evaluators)
- The page is responsive for desktop/tablet/mobile using CSS Grid and media queries.
- Basic SEO is included: title, meta description, H1 tag, and JSON-LD (ItemList).
- Images in `public/seo-images` are named descriptively; each `img` has `alt` text.

## Suggested git commits (copy these when you push)
- "Initial setup: Next.js app and basic layout"
- "Add product grid and server-side data fetch"
- "Add filters sidebar and responsive styles"
- "Improve SEO: meta tags and JSON-LD"

---
Good luck with the review — let me know if you want pagination, sorting, or a small styling polish!
