# PROJECT_PROGRESS.md — EnchantedSurprises

## Completed Work
- [x] Inspected existing full-stack project structure (`server.ts`, `vite.config.ts`, React components, Tailwind v4 styling, and uploaded image assets).
- [x] Processed and verified 9 celebration, gift hamper, tablescape, and buffet images under `src/assets/images/uploads/` (excluding unrelated screenshot).
- [x] Built cohesive **Osogbo Kinetic & Festive Atelier** UI (`Bricolage Grotesque` + `Manrope` + `JetBrains Mono`, 60-30-10 white/slate/amethyst-marigold palette) and refined layout to remove repetitive card boxes, add an asymmetric hero diptych, unboxed hairline package rows, and horizontally scrollable underline filter tabs.
- [x] Implemented sticky 3-zone responsive Header (`Packages`, `Builder`, `Gallery`, `About`, `Book a Surprise` CTA) and mobile drawer menu with direct WhatsApp/call links.
- [x] Implemented Split Hero with verified Osogbo location (`Oke Baale & Mueje Street`), WhatsApp CTA (`0806 154 5222`), and unboxed 4-column Coverage/Trust ledger.
- [x] Implemented filterable Event Packages (`01.`–`04.`) with expandable inclusions and direct builder/booking selection.
- [x] Implemented Interactive Surprise Scope Builder (dark contrast band) with 7 local Nigerian celebration add-ons and live WhatsApp / form export.
- [x] Implemented 9-item Celebration Gallery with occasion filters, honest `Setup Showcase` vs `Style Inspiration` labels, keyboard-accessible Lightbox (`ESC`, Left/Right, backdrop close), and style pre-fill.
- [x] Implemented **About, Verified Review Notice, Customer Support, Google Maps Directions & Accessible FAQ Accordion** (`src/components/AboutFaqSection.tsx`).
- [x] Implemented Booking Enquiry API (`POST /api/enquiries`, `GET /api/enquiries/:reference?phoneLast4=...`) with server validation, high-entropy `ES-YYMM-XXXXXX` reference generation, copy-reference, and pre-filled WhatsApp confirmation.
- [x] Completed **Task 2: Nigerian Legal Compliance & Cybersecurity Audit**:
  - Created `src/components/LegalModal.tsx` with NDPA 2023 Privacy Notice, Cookie Disclosure, FCCPA 2018 Booking & Refund Terms (including CBN Section 21 Naira bouquet handling & allergen notices), and IP & WCAG 2.1 AA Accessibility Statement.
  - Added required `privacyAcknowledged` checkbox in `BookingSection.tsx` and `Skip to main content` + footer policy links in `App.tsx`.
  - Hardened `server.ts` with sliding-window API rate limiting, browser security headers, `Cache-Control: no-store`, strict `YYYY-MM-DD` date validation, control-character sanitization, PII redaction on status lookups, serialized writes, and 90-day retention pruning.
  - Audited 261 packages via `bun audit` (0 vulnerabilities found).
- [x] Completed launch-readiness polish: SVG favicon, `theme-color`, `<noscript>` fallback, anchor `scroll-margin-top`, hero `priority` image loading, modal scroll lock, form `autoComplete` + receipt auto-scroll, `/robots.txt`, production cache headers, graceful shutdown, and verified `npm run build` + `NODE_ENV=production node server.js`.
- [x] Documented findings in `DESIGN_REPORT.md`, `LEGAL_COMPLIANCE_REPORT.md`, `walkthrough.md`, and `FUNCTIONS_AND_FUNCTIONALITY_REPORT.md`.

## Outstanding Tasks (For Business Owner & Legal Review)
- [ ] Replace third-party/watermarked/Pinterest gallery items (`room_birthday_pink_21.jpg`, `room_birthday_teddy_roses.jpg`, and inspiration shots) with verified, copyright-cleared original EnchantedSurprises photographs before commercial launch or paid ads.
- [ ] Obtain qualified Nigerian legal review on Privacy/Terms, CBN Act Section 21 cash-bouquet presentation compliance, ARCON ad-vetting rules, and NDPC DCMI registration applicability.
- [ ] Confirm CAC legal entity name, official brand email, Instagram/TikTok handles, preferred primary vs secondary phone (`+234 701 370 6787`), and written deposit/refund schedule.
- [ ] Collect and publish real, attributed client testimonials once provided by the business owner.
- [ ] Clean up raw root image uploads (`*.jpeg`, `Screenshot_*.jpg`) and unused template dependency (`@google/genai`) when preparing production release.
- [ ] Upgrade `data/enquiries.json` to a hosted database with encryption-at-rest and automated owner notification webhooks for stateless cloud hosting.
- [ ] Perform manual real-device QA across Android/iOS browsers before production deployment.
