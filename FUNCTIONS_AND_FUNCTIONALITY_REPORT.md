# FUNCTIONS_AND_FUNCTIONALITY_REPORT.md — EnchantedSurprises

## 1. System Overview
- **Application Name:** EnchantedSurprises — Osogbo Event Packages & Surprise Planning
- **Business Location:** Oke Baale / Sasa Area (`230101`) & Mueje Street (`230284`), Osogbo, Osun State, Nigeria (`7.77807° N, 4.59731° E`)
- **Primary Contact & WhatsApp:** `0806 154 5222` (`+234 806 154 5222`)
- **Architecture:** React 19 + TypeScript + Tailwind CSS v4 frontend served by an Express 4 (`server.ts`) backend on port `3000` (`dist/` static bundle + `server.js` in production).
- **Launch Readiness Status:** **Technically Launch-Ready** (production build, security headers, API rate limiting, validation, accessibility, SEO meta, favicon, `robots.txt`, and `9/9` bundled portfolio images verified). Commercial/legal prerequisites owned by the client (replacing third-party/watermarked photos, Nigerian legal review, and optional managed database upgrade) are documented in Section 7.

---

## 2. Frontend Page Architecture & Interactive Functions

### 2.1 Accessibility & Sticky Navigation (`Header.tsx`, `App.tsx`)
- **Skip-to-Content Link:** Keyboard-focusable `"Skip to main content"` link jumps past the header directly to `#main-content`.
- **3-Zone Sticky Top Bar:**
  - Brand wordmark (`EnchantedSurprises`) linking to `#top`.
  - 4 primary anchor links (`Packages`, `Builder`, `Gallery`, `About`) with `scroll-margin-top: 5rem` so anchored headings never hide beneath the sticky bar.
  - Direct telephone display (`0806 154 5222` on desktop) and `"Book a Surprise"` action button scrolling smoothly to `#booking`.
- **Responsive Mobile Drawer:** Toggleable mobile menu (`aria-expanded`) containing navigation links, full-width `"Book a Surprise"` button, and 1-tap `WhatsApp` and `Call Studio` quick actions.

### 2.2 Hero & Service Coverage Ledger (`App.tsx`)
- **Asymmetric Two-Photo Showcase:** Priority-loaded (`loading="eager"`, `fetchPriority="high"`) celebration suite photo paired with a rolled Naira money bouquet & custom drip cake photo (`ResilientImage` provides graceful icon/label fallback if any asset fails).
- **Primary Conversion CTAs:** `"Explore Event Packages"` (`#packages`) and direct pre-filled `"WhatsApp 0806 154 5222"` link (`rel="noopener noreferrer"`).
- **4-Column Coverage & Trust Ledger:** Summarises Osogbo & Osun delivery zones, diaspora ordering with live reveal photo/video updates, 24/7 consultation availability, and verified directory customer-service reputation without fabricated statistics or testimonials.

### 2.3 Curated Event Packages (`PackagesSection.tsx`)
- **Occasion Category Filter Tabs:** Horizontally scrollable underline tabs (`All Packages`, `Birthdays`, `Romance & Proposals`, `Gift Hampers`, `Event Backdrops`) with ARIA `tablist`/`tab` semantics.
- **4 Detailed Packages (`01`–`04`):**
  1. `01` — *Signature Birthday Room & Surprise Reveal* (`48 Hours Recommended`)
  2. `02` — *Romantic Evening, Proposal & Garden Styling* (`72 Hours Recommended`)
  3. `03` — *Custom Money Box, Bouquet & Gift Hamper* (`24 Hours Notice`)
  4. `04` — *Event Tablescape, Floral Backdrop & Buffet Styling* (`5–7 Days Recommended`)
- **Interactive Controls per Package:**
  - `"View Inclusions (4)"` / `"Hide Inclusions"` accordion (`aria-expanded`) revealing tailored checklist items and recommended occasions.
  - `"Select Package"` updates shared `selectedPackageId` state in `App.tsx`, highlights the chosen row, syncs the default occasion type in the booking form, and scrolls smoothly to `#builder`.
  - Honest pricing label (`"Bespoke Naira Quote · Confirmed via WhatsApp"`)—no invented Naira prices.

### 2.4 Interactive Surprise Scope Builder (`SurpriseBuilder.tsx`)
- **Base Package Switcher (`01 / Choose Base Package`):** Lets customers switch among all 4 packages in place.
- **7 Celebration Add-On Toggles (`02 / Toggle Celebration Add-ons`):** Multi-select `aria-pressed` toggles for local Nigerian celebration elements:
  - *Live Saxophonist Serenade* (`48 hrs`)
  - *Gangan Talking Drummer & Hype* (`48 hrs`)
  - *Custom Celebration Cake* (`48 hrs`)
  - *Rolled Money Bouquet or Money Tower* (`24 hrs`)
  - *Photographer & Highlight Reel* (`72 hrs`)
  - *Custom Acrylic / Foil Name Signage* (`5 days`)
  - *Early Morning / Express Osogbo Slot* (`24 hrs`)
- **Live Sticky Scope Specification Panel:** Tracks active package, live count and removable list of selected add-ons, transparent Naira (`₦`) quoting note, `"Carry Scope to Booking Form"` scroll action, and `"Send Scope on WhatsApp"` URL generator compiling the full scope message automatically.

### 2.5 Celebration Gallery & Keyboard Lightbox (`GallerySection.tsx`)
- **9-Item Portfolio Grid:** Filterable across `All Setups`, `Birthdays`, `Romance & Proposals`, `Gift Hampers`, and `Backdrops`. Clearly distinguishes `Setup Showcase` items from `Style Inspiration` references.
- **Accessible Lightbox Viewer:**
  - Opens on clicking any gallery frame (`role="dialog"`, `aria-modal="true"`), locks background body scroll while open, and closes on `Escape`, `X` button, or backdrop click.
  - Supports `ArrowLeft` / `ArrowRight` keyboard keys and Next/Previous buttons to cycle filtered items (`1 of N`).
  - **`"Book Similar Style"` / `"Enquire About This Style"`:** Auto-selects the matching base package, pre-fills `Style preference: <Title> (<Palette>)` into the booking form's notes textarea, closes the lightbox, and scrolls directly to `#booking`.

### 2.6 About, Verified Review Notice, Support & FAQs (`AboutFaqSection.tsx`)
- **Osogbo Studio Profile & Transparency Notice:** Explains local presence (`Oke Baale / Sasa` and `Mueje Street`) and explicitly states that individual attributed testimonials will be published only once confirmed by the business owner.
- **Customer Support & Directions:** 1-tap `Chat on WhatsApp`, `Call 0806 154 5222` (`tel:` link), and `Google Maps Directions` pinned to `7.77807° N, 4.59731° E`.
- **5-Question Accessible FAQ Accordion:** Covers booking notice lead times, diaspora ordering from Lagos/Abuja/UK/US/Canada, customising Naira denominations/cakes/colours, Osogbo & corridor coverage, and why bespoke Naira quotes are confirmed via WhatsApp.

### 2.7 Booking Enquiry Form, Reference Receipt & Status Tracker (`BookingSection.tsx`)
- **Pre-Wired Booking Form (`POST /api/enquiries`):**
  - Captures Full Name (`autoComplete="name"`), Phone/WhatsApp (`autoComplete="tel"`), Optional Email (`autoComplete="email"`), Booking Origin (`Osogbo/Osun`, `Other Nigerian State`, `Diaspora`), Occasion (auto-synced with package category), Base Package dropdown, Preferred Date (`min` set to today), Guest Count / Scope, Osogbo Area / Venue, automatically attached Builder Add-ons summary, Theme/Timing Notes, and mandatory NDPA Privacy & Terms acknowledgement checkbox.
  - Performs both client-side and server-side validation with inline field error messages.
- **Confirmation Receipt & WhatsApp Handoff:**
  - Displays server-generated reference (`ES-YYMM-XXXXXX`), 1-click **Copy Reference** button (`Copied` state), summary grid, `"Send Pre-Filled Enquiry on WhatsApp"` button containing the complete booking details + reference, and `"Submit Another Enquiry"` reset. Scrolls smoothly into view upon submission.
- **Privacy-Scoped Enquiry Status Tracker (`GET /api/enquiries/:reference`):**
  - Allows returning customers to verify an existing booking using their `ES-` reference code and the **last 4 digits** of their phone number, returning status, occasion, package, date, area, add-ons, and a PII-minimised WhatsApp follow-up link.

### 2.8 Legal, Privacy, Consumer & Accessibility Hub (`LegalModal.tsx`)
- Accessible from both the Booking Form acknowledgement links and the Footer (`Privacy Notice`, `Cookie Disclosure`, `Booking & Refund Terms`, `Accessibility & IP`), with `Escape`/backdrop close and body-scroll lock:
  1. **Privacy Notice (NDPA 2023):** Data controller identity, pre-contractual/contractual lawful basis, third-party processors (`WhatsApp/Meta`, `Google Fonts`, `Google Maps`), 90-day automatic pruning, and NDPA rights/NDPC escalation.
  2. **Cookie Disclosure:** Confirms zero tracking, advertising, or analytics cookies and zero `localStorage`/`sessionStorage` personal data storage.
  3. **Booking & Refund Terms (FCCPA 2018 & CBN Awareness):** Itemised Naira quotes prior to payment, fair cancellation/rescheduling distinction for custom perishables vs unstarted decor, non-destructive CBN-respecting Naira bouquet handling policy, cake/fragrance allergy disclosure notice, and FCCPC complaint redress notice.
  4. **IP & Accessibility:** Portfolio attribution notice for inspiration imagery, WCAG 2.1 AA / Nigerian Disability Act alignment, and informational disclaimer.

---

## 3. Backend API & Server Functions (`server.ts`)

| Endpoint / Route | Method | Function & Validation Rules | Rate Limit & Security Controls |
|---|---|---|---|
| `/api/health` | `GET` | Health-check returning `{ ok: true, service: "EnchantedSurprises Booking API" }`. | Security headers + `Cache-Control: no-store`. |
| `/api/enquiries` | `POST` | Validates required fields (`clientName` ≥ 2 chars, 10–15 digit phone, valid optional email, valid `YYYY-MM-DD` date within `[today - 1d, +2y]`, `locationArea` ≥ 2 chars, `privacyAcknowledged === true`), strips control characters, limits JSON body to `32kb`, generates `ES-YYMM-XXXXXX` reference, persists via serialized `writeQueue` to `data/enquiries.json` + in-memory store with 90-day pruning, returns `201` receipt + WhatsApp URL. | Sliding-window rate limit (`15` requests / 15 min / IP -> `429`), `no-store`. |
| `/api/enquiries/:reference` | `GET` | Validates `ES-YYMM-...` reference format and 4-digit `phoneLast4` query parameter, verifies match against non-expired records, returns `200` status summary + **PII-redacted** WhatsApp follow-up URL (omitting `clientName`, `phone`, and `notes`) or `404` on mismatch. | Sliding-window rate limit (`20` requests / 15 min / IP -> `429`), `no-store`. |
| `/robots.txt` & `/favicon.ico` | `GET` | Serves crawler `Allow: /` rule and clean `204` favicon fallback alongside inline SVG favicon in `index.html`. | Standard browser headers. |
| Static & SPA Serving | `GET` | Serves Vite-built `dist/` assets with `immutable` caching on hashed JS/CSS bundles, 7-day caching on images, `no-cache` on `index.html`, and graceful `SIGTERM`/`SIGINT` shutdown flushing disk writes. | `x-powered-by` disabled; `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, conditional `HSTS`. |

---

## 4. Technical Verification Summary (Executed)
- **Type Check (`tsc --noEmit`):** Passed with `0` errors.
- **Dependency Vulnerability Audit (`bun audit`):** `0` vulnerabilities found across `261` packages.
- **Production Build (`npm run build`):** Built `dist/index.html`, CSS/JS bundles, `dist/src/assets/images/uploads/` (all `9` photos), and `server.js`.
- **Production Runtime Smoke Test (`NODE_ENV=production node server.js`):** Verified `200 OK` for `/`, `/robots.txt`, `/api/health`, `/api/enquiries/:reference`, all `9` production images, `201 Created` on `POST /api/enquiries` (`ES-2612-WUJPKC`), `400` on missing privacy acknowledgement or past dates, `404` JSON on unknown `/api/*`, `204` on `/favicon.ico`, and PII omission on lookup responses.

---

## 5. Pre-Launch Owner Checklist (Recommended Before Paid Ads)
1. **Replace Third-Party / Watermarked Images:** Swap `room_birthday_pink_21.jpg` (`LittleBalloons`), `room_birthday_teddy_roses.jpg` (`GIFTPLUXX`), and `Style Inspiration` shots with original EnchantedSurprises photos.
2. **Confirm Official Brand Details:** Confirm CAC registered name, dedicated business email, social handles, and written deposit/cancellation terms.
3. **Legal Review:** Have a qualified Nigerian lawyer review `LegalModal.tsx` texts, CBN Act s.21 cash-bouquet procedures, ARCON ad-vetting rules, and NDPC registration thresholds.
4. **Production Persistence Upgrade (Optional for Scaling):** Move `data/enquiries.json` to an encrypted managed database (PostgreSQL or Firestore) with automated owner notifications before scaling traffic.
