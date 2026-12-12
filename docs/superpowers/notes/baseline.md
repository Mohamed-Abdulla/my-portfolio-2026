# Baseline (2026-12-12, before changes, `main` code on branch)

- `npm install`: ok. `npm run lint`: 0 errors, 14 warnings (unused imports and variables).
- `npm run build` (Turbopack): fails locally on `next/font/google` import-map errors; `npx next build --webpack` passes. Use `npm run build:check` (webpack) for local verification and confirm with the Vercel preview.
- Lighthouse mobile, `/` (`next start`, headless Chrome, simulated throttling):
  performance 44, accessibility 96, best-practices 96, SEO 100.
  LCP 5.8 s, TBT 4,670 ms, CLS 0.

Performance is the weak spot (heavy JavaScript: three.js grid and globe, framer-motion). Task 8 must not make it worse.

## After (filled in by Task 8)

Lighthouse mobile, `/` (same method as the baseline):
- After tasks 1-7: performance 78, accessibility 96, best-practices 96, SEO 100. LCP 6.1 s, TBT 50 ms, CLS 0.
- After keeping hero text opaque in the server HTML: performance 100, accessibility 96, best-practices 96, SEO 100. LCP 1.1 s, TBT 50 ms, CLS 0.

Known and unchanged: React hydration warning #418 appears in the console on the live site and on this branch (present before this work; not caused by it).

After the review fix pass (hero image served through `next/image`, content visible before JavaScript, reduced-motion support): performance 100, accessibility 96, best-practices 96, SEO 100. LCP 1.1 s, TBT 40 ms, CLS 0.
