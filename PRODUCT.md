# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People who are stressed, hurting or hesitant, often reading on a phone, and often deciding whether to reach out at all. Also parents looking for help for their kid, and referrers such as pediatricians and schools.

## Product Purpose

The website for Re-Frame Counseling, a solo therapy practice in Metairie, Louisiana, run by Melissa Robles, M.Ed., LPC. She sees preteens, teens and adults, in person in Metairie and by telehealth across Louisiana.

The job of every page: build trust quickly, answer "can she help me, can I afford it, how do I start", and make booking easy without pressure.

## Operating Context

Booking and intake happen in Headway, linked from the site ("Book a Free Consultation", a free 15-minute consultation). The site itself collects no health information: no contact form, no intake forms, no symptom questions. Phone and email are tappable links.

## Capabilities and Constraints

- Static marketing site (Astro). No database, no accounts, no server endpoints.
- No tracking pixels, tag managers or third-party analytics beyond Vercel Web Analytics. No third-party scripts, embeds, fonts or widgets; link out instead.
- The 988 crisis line appears on every page. The Good Faith Estimate notice stays on Fees & Insurance and is linked from every page.
- Not indexed by search engines until launch.

## Brand Commitments

- Voice: warm, plain, calm, direct. Never salesy. Writing standards from CLAUDE.md: no em dashes, plain words, contractions, no hype, no made-up facts, lists only for real lists.
- Page copy comes from the Claude Doc "Re-Frame Counseling Website Copy" (snapshot in `content/copy.md`) and is not reworded in code.
- The logo is a placeholder until her real logo arrives.
- Anti-references: the generic therapist template. Everything centered, stock sunsets, leaves and stones, pastel blobs, icon grids of services, "Welcome to my practice" heroes, testimonial carousels, pop-ups.

## Evidence on Hand

- Real photos: her headshot and three office photos in `src/assets/photos/`.
- Facts (license, address, hours, fee, insurance list) in `src/content/site.ts`.
- No testimonials, and none may be added. No AI-generated or stock people.

## Product Principles

1. Trust first: credentials, plain facts and real photos before anything persuasive.
2. Answer the three questions fast: can she help me, can I afford it, how do I start.
3. Booking is always one tap away and never pushed.
4. Privacy is part of the care: nothing on the site watches or records the visitor.

## Accessibility & Inclusion

WCAG 2.2 AA. Readers may be anxious or distracted and on a phone: large body text, visible focus, 44px tap targets, reduced motion respected, works at 200% zoom.
