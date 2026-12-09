# Bubble Paws — Mobile Dog Grooming (South Austin)

[![CI](https://github.com/omid511/bubblepaw/actions/workflows/ci.yml/badge.svg)](https://github.com/omid511/bubblepaw/actions/workflows/ci.yml)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-0F172A?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-D95B16?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-2D6351.svg)](#license)

A bespoke, editorial-warm single-page marketing and booking website for **Bubble Paws**, a one-on-one mobile dog grooming service in South Austin, TX.

**Live Demo:** [bubblepaw.vercel.app](https://bubblepaw.vercel.app)

---

## Demo

> **Presentation walkthrough video coming soon.**
>
> _Placeholder for upcoming recorded walkthrough showcasing mobile/desktop responsiveness, interactive dog-size pricing estimation, gallery lightbox controls, and booking form pre-fill._

---

## Design & Architecture Highlights

- **Warm Editorial Craft (`PRODUCT.md`-aligned):** Refined warm-paper cream (`#FBF6EE`), terracotta (`#D95B16`), deep coastal navy (`#111C2D`), and sage (`#2D6351`) palette paired with **Fraunces** (display serif), **Plus Jakarta Sans** (body UI), and **Caveat** (handwritten margin notes).
- **Zero-Friction Above the Fold:** Immediate first-paint value proposition, booking CTA, direct click-to-call, trust proof points, and real studio photography on both mobile and desktop — no blocking intro curtain.
- **Interactive Size-Tier Pricing Estimator:** Visitors toggle dog size (`Small`, `Medium`, `Large`) and optional add-ons (`Teeth Brushing`, `De-shed Treatment`) to see live estimated pricing, then click **Book** to pre-populate the booking form with their selected service, size, and add-ons.
- **User-Controlled Gallery & Lightbox:** Seamless horizontal before-and-after strip with explicit **Pause / Play**, **Previous / Next** step buttons, drag support, keyboard-accessible lightbox navigation, and automatic `prefers-reduced-motion` compliance.
- **Mobile-First & Accessible (WCAG AA):** Smart floating mobile booking/call pill that hides when the contact form is visible, skip-to-content link, semantic landmarks, live ARIA validation errors, JSON-LD `LocalBusiness` metadata, and EmailJS integration with demo fallback.
- **Config-Driven Content:** All business copy, prices, services, reviews, and contact details live in [`config/`](config/) so updates require zero component edits.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Static Export) & React 19
- **Styling:** Tailwind CSS v4 + shadcn/ui primitives
- **Motion:** Framer Motion (`<MotionConfig reducedMotion="user">`)
- **Forms:** EmailJS with built-in offline demo mode (`NEXT_PUBLIC_DEMO=true`)
- **Testing & CI:** Playwright E2E suite, TypeScript strict type-checking, ESLint 9, GitHub Actions

---

## Project Structure

```text
├── app/                # Next.js App Router layout, global tokens, homepage, 404
├── components/         # Editorial sections (Hero, TrustBar, About, Services, Pricing, Testimonials, Gallery, Contact, Footer, StickyCTA)
├── config/             # Editable business content (content, pricing, services, testimonials, contact)
├── public/images/      # Real van, owner, and before/after grooming photography
├── tests/              # Playwright E2E test suite
└── .github/workflows/  # CI pipeline (lint, typecheck, build)
```

---

## Local Quickstart

```bash
git clone https://github.com/omid511/bubblepaw.git
cd bubblepaw
bun install
NEXT_PUBLIC_DEMO=true bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Verification Commands

```bash
bun run lint            # ESLint
bunx tsc --noEmit       # TypeScript strict check
bun run build           # Static production build
bunx playwright test    # End-to-end tests (demo mode)
```

---

## Environment Variables (Production)

To enable live email inquiries via EmailJS (omit or set `NEXT_PUBLIC_DEMO=true` for local preview mode):

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## License

MIT
