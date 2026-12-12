# Founder-First Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the portfolio home page speak to founders first, with a "Book a call" action and three outcome-based offers, while keeping the recruiter path and removing every misleading or risky item.

**Architecture:** Keep the existing Next.js app and dark design. Content stays in `src/data/portfolioData.ts`; small pure helpers go in `src/lib/` and are unit tested; sections are reordered and rewritten in `src/components/sections/`.

**Tech Stack:** Next.js 16.2.12, React 19, Tailwind v4, framer-motion, vitest (added in Task 1 for the pure helpers only).

**Spec:** `docs/superpowers/specs/2026-12-12-founder-first-portfolio-design.md` (approved 2026-12-12)

## Global Constraints

- Booking URL: `https://cal.com/mohamed-abdulla-9c1fkg/15min`. Every "Book a call" button uses the one constant from `src/lib/site.ts`.
- No public prices. The button wording for a price enquiry is "Get a quote".
- Offers (outcome and timeline only): AI-native MVP sprint (2-4 weeks); Flutter app plus backend (iOS and Android, auth, payments); cloud, auth and security setup (Terraform, Keycloak, Kong, CI/CD, monitoring).
- Real proof only. Never show `claude-faceless-shorts-creator`, the Proofline `sdk-typescript` repo, or LoveNest. Video Studio is private: describe it, do not link its code.
- Remove the public phone number everywhere (home Contact section and `/resume`). Keep email and booking.
- Booking links: `target="_blank" rel="noopener noreferrer"`, no embedded third-party script. A visible `mailto:` fallback sits next to the main button.
- Before writing code that touches Next.js APIs, read the matching guide in `node_modules/next/dist/docs/` (per `AGENTS.md`).
- Work only on branch `feature/founder-first-portfolio`; never touch `main` until the final task; never read or print `.env`.

## Review Focus

1. `NEXT_PUBLIC_BOOKING_URL` set to a malformed, `http://` or non-Cal.com value: fall back to the default booking URL, never render a broken or unsafe link. (Task 2)
2. `/api/contact` receiving an empty body, invalid JSON, a huge message, or text with Markdown or HTML: reject or trim cleanly, return a generic error, never echo internal error text. (Task 6)
3. Visitors with `prefers-reduced-motion`: no flipping words, no grid animation, nothing hidden at opacity 0 waiting for an animation. (Task 3)
4. Hero at 375 px wide: no clipped or overflowing text (the flip-words line clips today at about 800 px). (Task 3)
5. Cal.com unavailable or blocked: the `mailto:` fallback is visible without hovering. (Task 2)

---

### Task 1: Baseline and test tooling

**Files:**
- Modify: `package.json`; Create: `vitest.config.ts`, `docs/superpowers/notes/baseline.md`

**Interfaces:**
- Produces: `npm test` runs vitest over `src/**/*.test.ts`.

- [ ] **Step 1:** Run `npm install`, then `npm run lint` and `npm run build`. Record pass or fail in `docs/superpowers/notes/baseline.md`.
- [ ] **Step 2:** Read the `node_modules/next/dist/docs/` guides for route handlers and metadata; note in the baseline file any rule that differs from older Next.js.
- [ ] **Step 3:** Add `vitest` as a devDependency, a `"test": "vitest run"` script, and `vitest.config.ts` (node environment, `src/**/*.test.ts`).
- [ ] **Step 4:** With `npm run start` running, record Lighthouse mobile scores (performance, accessibility, SEO) for `/` in the baseline file.
- [ ] **Step 5:** Run `npm test` (expected: no tests found, exit 0 with `passWithNoTests`) and commit `chore: add vitest and baseline notes`.

### Task 2: Booking helper and button

**Files:**
- Create: `src/lib/site.ts`, `src/lib/site.test.ts`, `src/components/ui/BookCallButton.tsx`

**Interfaces:**
- Produces: `DEFAULT_BOOKING_URL: string`; `resolveBookingUrl(raw: string | undefined): string` (returns `raw` only if it parses as `https:` with host `cal.com`, otherwise `DEFAULT_BOOKING_URL`); `BOOKING_URL: string = resolveBookingUrl(process.env.NEXT_PUBLIC_BOOKING_URL)`; `CONTACT_EMAIL` re-exported from `resumeInfo.email`.
- Produces: `<BookCallButton variant="primary" | "secondary" label?: string />` rendering the anchor described in Global Constraints plus an adjacent visible `mailto:` link.

- [ ] **Step 1:** Write `site.test.ts` first: `resolveBookingUrl(undefined)`, `("http://cal.com/x")`, `("https://evil.example/x")`, `("not a url")` and `("")` all return `DEFAULT_BOOKING_URL`; `("https://cal.com/other/30min")` returns itself.
- [ ] **Step 2:** Run `npm test`; expected FAIL (module missing).
- [ ] **Step 3:** Implement `src/lib/site.ts` using the `URL` constructor inside try/catch.
- [ ] **Step 4:** Run `npm test`; expected PASS.
- [ ] **Step 5:** Implement `BookCallButton` matching the existing button styling in `Hero.tsx`; default label "Book a call"; accessible name includes "opens in a new tab".
- [ ] **Step 6:** `npm run lint`; commit `feat: booking url helper and book-a-call button`.

### Task 3: Hero and navbar for founders

**Files:**
- Modify: `src/components/sections/Hero.tsx`, `src/components/layout/Navbar.tsx`, `src/components/ui/FlipWords.tsx`, `src/components/three/WavingGrid.tsx`

**Interfaces:**
- Consumes: `BookCallButton`, `BOOKING_URL` (Task 2).

- [ ] **Step 1:** Hero copy: headline "I build and ship your MVP in weeks, not months."; subline "Full-stack and cloud engineer · 4 years remote with an Australian company"; proof strip with the three verified facts (3-week multi-cloud platform, 4,000+ user Flutter app, 40,000 records/sec Kafka load-tested). Primary action `BookCallButton`; secondary "See the work" linking `#work`; "View Resume" becomes a small text link to `/resume`.
- [ ] **Step 2:** Navbar (desktop and mobile): primary button becomes "Book a call" using `BOOKING_URL`; "Resume" becomes a normal nav link to `/resume`; keep "Back to Home" on `/resume`.
- [ ] **Step 3:** Make `FlipWords` and `WavingGrid` respect `prefers-reduced-motion` (static first word; no animation loop).
- [ ] **Step 4:** Fix the clipped flip-words line so it wraps at 375, 768 and 1280 px.
- [ ] **Step 5:** `npm run lint && npm run build`; check the three widths in a browser; commit `feat: founder-first hero and navbar`.

### Task 4: Offers and How-we-work sections

**Files:**
- Create: `src/components/sections/Offers.tsx`, `src/components/sections/HowWeWork.tsx`
- Modify: `src/data/portfolioData.ts` (add `offersData: { title; outcome; timeline; includes: string[] }[]` with the three offers), `src/app/page.tsx` (order: Hero, Offers, Work, HowWeWork, Highlights/About, Skills, Experience, Contact)

**Interfaces:**
- Consumes: `BookCallButton`. Offer cards end with "Get a quote" linking to the booking URL.

- [ ] **Step 1:** Add `offersData` with exact offer titles and timelines from Global Constraints; no prices.
- [ ] **Step 2:** Build both sections in the existing card style; `HowWeWork` states: async updates, weekly demos, IST overlap with AU and EU mornings, fixed scope.
- [ ] **Step 3:** Update `page.tsx` order and the navbar anchors (`#offers`, `#work`, `#contact`).
- [ ] **Step 4:** `npm run lint && npm run build`; commit `feat: offers and how-we-work sections`.

### Task 5: Contact section and phone removal

**Files:**
- Modify: `src/components/sections/Contact.tsx`, `src/app/resume/page.tsx`

- [ ] **Step 1:** Contact: lead with `BookCallButton` ("Book a 15-minute call") and the email card; delete the phone card; keep `ContactTerminal` as "or send a message".
- [ ] **Step 2:** `/resume`: remove the `tel:` link and phone text; keep the print layout intact.
- [ ] **Step 3:** `grep -rn "phone" src` shows no rendered phone; build; commit `fix: remove public phone number`.

### Task 6: Contact API hardening

**Files:**
- Create: `src/lib/contact.ts`, `src/lib/contact.test.ts`
- Modify: `src/app/api/contact/route.ts`

**Interfaces:**
- Produces: `parseContact(input: unknown): { ok: true; value: { name: string; email: string; message: string } } | { ok: false; error: string }` (trims; name 1-100 chars; email valid and at most 254; message 1-2000 chars; all fields must be strings).
- Produces: `formatTelegramText(v: { name: string; email: string; message: string }): string` (plain text, no parse mode).

- [ ] **Step 1:** Write `contact.test.ts`: empty object, non-string fields, 2001-char message, bad email, whitespace-only name all return `ok: false`; a valid input returns trimmed values; `formatTelegramText` output contains the three fields and no more than 4096 chars.
- [ ] **Step 2:** Run `npm test`; expected FAIL.
- [ ] **Step 3:** Implement `contact.ts`.
- [ ] **Step 4:** Update the route: parse JSON inside try/catch (invalid JSON returns 400), use `parseContact` (400 with its generic message), return a fixed generic 500 message (never `error.message`), and keep the Telegram call. Verify the `GET` health route still responds.
- [ ] **Step 5:** `npm test && npm run build`; commit `fix: validate contact api input and hide internal errors`.

### Task 7: Content cleanup and metadata

**Files:**
- Modify: `src/data/portfolioData.ts`, `src/app/layout.tsx`, `src/components/sections/Work.tsx` (only if it lists removed items)

- [ ] **Step 1:** Delete `testimonialsData` and `brandsData` (confirmed unused outside the data file) and any leftover imports.
- [ ] **Step 2:** In `independentProjects`, replace "AI-Native Media & Studio Pipeline / claude-faceless-shorts-creator" with "Video Studio" using only facts from its README: a monorepo with a React Flow studio web app (prompt builder, output gallery, skills map), 16+ video-editing and animation skills, Remotion renders. No repo link. Ask Mohamed to confirm the wording before merge.
- [ ] **Step 3:** Update `layout.tsx` title, description, Open Graph and Twitter text to the founder-first headline; keep `metadataBase`.
- [ ] **Step 4:** `grep -rni "mock client\|faceless" src` returns nothing; lint and build; commit `chore: remove placeholder proof and forked project, update metadata`.

### Task 8: Verification and handoff

- [ ] **Step 1:** `npm test`, `npm run lint`, `npm run build` all pass.
- [ ] **Step 2:** Manual: 375, 768 and 1280 px; keyboard-only pass; reduced-motion on; click the booking link on desktop and a phone-size view; check `/resume` prints without the phone.
- [ ] **Step 3:** Lighthouse mobile after-scores next to the baseline in `docs/superpowers/notes/baseline.md`. Performance must not be worse than baseline; if it is, lazy-load `WavingGrid` below a width threshold before merging.
- [ ] **Step 4:** Push the branch and open a pull request for Mohamed to review (Vercel preview). Do not merge to `main` without his approval.
