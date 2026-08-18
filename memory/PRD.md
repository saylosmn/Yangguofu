# Yangguofu Malatang — Landing Page PRD

## Original Problem Statement
Build an Awwwards-level landing page for Yangguofu Malatang (杨国福麻辣烫), a Chinese malatang restaurant at Peace Avenue, BGD-2 khoroo, Ulaanbaatar 16050. Facts from Google listing: 5.0 rating (14 reviews), ₮20,000–30,000/person, open daily till 10 PM, phone 9449 1913, takeaway available. Real reviews: "Best Malatang soup in UB" (yangao), "So nice service" (Odkhuu Odkhuu), "So cheap and delicious" (tenuun shoovdor). Required: kinetic hero with masked line-by-line reveal, numbered manifesto chapters, editorial marquee, framer-motion reveals, lenis smooth scroll, parallax hero.

## Business Answers (user selected all options)
- Goal: enquiries + search presence + menu/prices + review trust
- Audience: mix — office workers, students, tourists/expats, Chinese food lovers
- Service: one shop, Peace Avenue, Ulaanbaatar (dine-in + takeaway)
- Differentiator: "Best malatang soup in UB" + 5.0 (14 reviews)
- Contact: call 9449 1913, pre-order form, WhatsApp, directions — ALL wired in

## Architecture
- Frontend: React + Tailwind + framer-motion + lenis + react-fast-marquee. Components in /app/frontend/src/components/landing/ (Hero, Marquee, Manifesto, Menu, Reviews, Booking, Location, StickyBar)
- Backend: FastAPI, /api/preorders POST + GET, MongoDB (preorders collection)
- Design: /app/design_guidelines.json — Editorial Luxury (bone white #F9F6F0, void #0C0C0C, chili #C32A2A, Cormorant Garamond + Inter)

## Implemented (Aug 18, 2026)
- Full landing page: parallax kinetic hero, editorial marquee, 3-chapter manifesto (I The Pick, II The Broth, III The Scale), menu/pricing stat strip, real review showcase, brutalist pre-order form, location/hours grid with maps link, sticky glass contact bar (Call / WhatsApp / Pre-order / Directions)
- Pre-order API storing to MongoDB with toast confirmation
- MN/EN language toggle (Mongolian default for local guests, EN one-tap in hero header) via /app/frontend/src/i18n.jsx LangProvider; every section, form label, toast and the sticky bar translate
- Verified: backend curl (POST + GET preorders), browser form submission e2e in EN and MN, language toggle both directions, screenshots of hero/form/footer
- Owner email alerts (Aug 18, 2026): every new pre-order emails full order details to saylosmn@gmail.com via Emergent managed email (EMERGENT_EMAIL_KEY + EMAIL_FROM_NAME in backend/.env). Verified live: 202 Accepted, email id e3f716de. Email failure never blocks the customer order (try/except). SMS via Twilio NOT yet configured — owner skipped Twilio credentials; needs TWILIO_ACCOUNT_SID / TWILIO_AUTH_TOKEN / sender number to switch on

- Live Google Maps embed (Aug 18, 2026): interactive map pinned at WV7P+XH Peace Avenue in the Find Us section, grayscale-to-color on hover, no API key needed
- Test pre-orders cleared (Aug 18, 2026): all 6 test/junk entries removed, order list starts at zero
- Orders admin page (Aug 18, 2026): /admin with JWT httpOnly-cookie auth (bcrypt, brute-force lockout 5 tries/15 min), GET /api/preorders now requires auth. Owner login: owner@yangguofu.mn / YGF-Malatang-2026 (seeded from .env, in test_credentials.md). Dashboard lists orders with tap-to-call phone, refresh, sign out. Verified: 401 unauth, 401 bad password, login + authed list + browser login flow all pass
- CORS_ORIGINS now pinned to the frontend URL (was *) for credentialed cookies
- Order status workflow (Aug 18, 2026): orders carry status new → confirmed → done; PATCH /api/preorders/{id}/status (auth required), Confirm/Done buttons on each admin card with live badge. Verified: PATCH chain, 401 unauth, UI badge
- Admin credentials changed by owner (Aug 18, 2026): login is now saylosmn7@gmail.com; old owner@yangguofu.mn account deleted. Verified: old login 401, new login + session OK

## Backlog
- P1: Real menu photos and exact item prices from the owner; real opening hours detail (only "closes 10 PM" known)
- P1: Have a native speaker review the Mongolian copy (self-review pass done Aug 18, 2026: fixed "халуunaыг" typo, "жинэлж"→"жинлэж", "халуун хачиртай"→"халуун цочроом", spice scale "зөөлнөөс хатуу"→"зөөлнөөс цочроом хүртэл")
- P2: Admin view for incoming pre-orders (/api/preorders GET exists, no UI)
- P2: SEO meta/OG tags, Google Maps embed
- P2: Email/SMS notification to owner on new pre-order

## Test Credentials
No auth in this app. See /app/memory/test_credentials.md.
