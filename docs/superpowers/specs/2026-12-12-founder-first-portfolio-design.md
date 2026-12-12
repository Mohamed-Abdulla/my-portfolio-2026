# Founder-first portfolio: design

Status: draft for approval (2026-12-12)

## Intent
Mohamed has about 8 weeks to turn the job search and freelancing into income. The portfolio must convert two audiences from one site: founders and small teams who might hire him for a project (first), and recruiters who check his CV (second). A founder should understand what he builds, see real proof, and book a call within one scroll.

## Goals
- Home page leads with a founder promise and a single primary action: **Book a call** (a Cal.com link, quotes on request, no public prices).
- Three offers, described by outcome and timeline: AI-native MVP sprint; Flutter app plus backend; cloud, auth and security setup.
- Only real proof: the multi-cloud deployment platform, the wellness app, Wattflow (40,000 records/sec, load-tested), Video Studio.
- Recruiters keep a fast path: `/resume` and the CV download stay, linked from the header and footer.
- Production quality: no layout shift, accessible, fast on a mid-range phone, no broken or empty states.

## Non-goals
- No full visual redesign and no new design system (see Approaches).
- No quote form, backend, database or email service yet.
- No public pricing.

## Anti-goals (would make this a failure)
- Any invented or unverifiable claim, testimonial, logo or metric.
- Presenting someone else's project as his own: `claude-faceless-shorts-creator` (a fork of hassancs91) and the Proofline `sdk-typescript` (a fork) are not shown. LoveNest is excluded (name conflict).
- A booking button that fails silently or sends visitors to a dead end.

## Constraints
- Next.js 16.2.12 and React 19 in `new-portfolio`. `AGENTS.md` says this Next.js differs from older versions: read the matching guide in `node_modules/next/dist/docs/` before writing code (run `npm install` first; it is not installed yet).
- Content lives in `src/data/portfolioData.ts`; sections are in `src/components/sections/`.
- Work on branch `feature/founder-first-portfolio`; merge to `main` only after the checks below pass, since `main` deploys to Vercel.

## Approaches considered
Booking:
- A. Cal.com link plus email fallback. Chosen: no backend, nothing to maintain, a call converts better than a form.
- B. Quote form via API route and an email service. Later, once leads arrive; needs spam protection and secrets.
- C. Both. Deferred.

Interface:
1. Keep the current dark design, fix content and targeted problems. Chosen.
2. Redesign from scratch. Rejected for now: weeks of work with no proven return, and the current look is already strong.
3. Swap the template. Rejected: loses the interactive widgets that set him apart.

## Design
Home page order: Hero (badge "Open to full-time remote roles and select projects"; headline "I build and ship full-stack products, web and mobile, from API to cloud."; proof strip; equal-size "Book a call" and "View Resume" buttons, per the user's later decision) → Offers (3 cards) → Case studies (4, each: problem, what he built, result) → How we work (async, weekly demos, IST overlap with AU/EU, fixed scope) → Skills → About → Contact. Header primary button changes from "View Resume" to "Book a call"; "Resume" becomes a normal link.

Booking link: one constant `BOOKING_URL` (from an environment variable with a safe default), used by every button. Plain `<a target="_blank" rel="noopener noreferrer">`, no embedded script (keeps the page fast and avoids third-party cookies). A visible `mailto:` fallback next to it. Cal.com event: 15 minutes, availability in IST windows that overlap AU, EU and US mornings, minimum notice, a buffer, and a short intake question ("What are you building?").

Cleanup: delete mock testimonials and the placeholder brand strip (and their sections if they become empty, with no leftover blank gap); remove the forked project; drop the public phone number from the page (spam and scraping risk), keeping email and booking.

Edge cases to cover: Cal.com down (email fallback stays visible); visitor outside working windows (Cal.com shows times in their timezone); no JavaScript or slow phone (content readable without the 3D canvas); `prefers-reduced-motion` (stop typewriter, grid and globe animation); keyboard and screen reader use (focus states, link purpose in text, contrast); long names or text wrapping on small screens; the hero typewriter text clipping seen at about 800px width; Open Graph image and metadata updated to match the new headline; the `/resume` page and downloadable CV still work; broken external links checked.

## Verification before merge
`npm run lint`, `npm run build`, manual check at 375, 768 and 1280 px, keyboard-only pass, Lighthouse (performance, accessibility, SEO) before and after with the numbers recorded, and a click-through of the booking link on desktop and mobile.

## Left to the builder
Exact copy and visual styling of the Offers and case study sections, within the existing design language.

## Needed from Mohamed
The Cal.com booking URL (create the free account and a 15-minute event), and approval of the offer wording.
