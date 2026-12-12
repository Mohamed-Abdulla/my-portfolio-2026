# Baseline (2026-12-12, before changes, `main` code on branch)

- `npm install`: ok. `npm run lint`: 0 errors, 14 warnings (unused imports and variables).
- `npm run build` (Turbopack): fails locally on `next/font/google` import-map errors; `npx next build --webpack` passes. Use `npm run build:check` (webpack) for local verification and confirm with the Vercel preview.
- Lighthouse mobile, `/` (`next start`, headless Chrome, simulated throttling):
  performance 44, accessibility 96, best-practices 96, SEO 100.
  LCP 5.8 s, TBT 4,670 ms, CLS 0.

Performance is the weak spot (heavy JavaScript: three.js grid and globe, framer-motion). Task 8 must not make it worse.

## After (filled in by Task 8)
