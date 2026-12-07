# LEGAL_COMPLIANCE_REPORT.md — EnchantedSurprises

> **Important Scope Disclaimer:** This document is a technical and compliance assessment prepared from inspecting the implemented **EnchantedSurprises** web application and its publicly available Osogbo business profile. It is **not** formal legal advice or a legal opinion, no qualified Nigerian legal practitioner has reviewed or approved the website notices, and completion of this audit does **not** render the business or website fully legally compliant until owner-supplied assets, operational checks, and qualified Nigerian legal review are completed.

---

## 1. Executive Summary

EnchantedSurprises operates as an event planning, surprise reveal, curated gift hamper, and celebration styling service based in **Osogbo, Osun State, Nigeria** (`Oke Baale / Sasa Area` and `Mueje Street`), taking enquiries via an online booking form (`POST /api/enquiries`), enquiry status tracker (`GET /api/enquiries/:reference`), telephone (`0806 154 5222`), and WhatsApp (`https://wa.me/2348061545222`).

The website does **not** run user accounts, online card checkout/payment gateways, third-party advertising trackers, analytics cookies, or AI chat/LLM calls. Its primary compliance and security exposure therefore centres on:
1. **Nigeria Data Protection Act 2023 (NDPA)** transparency, lawful-basis accuracy, retention limits, and lookup PII exposure.
2. **Federal Competition and Consumer Protection Act 2018 (FCCPA)** quote transparency, fair cancellation/refund disclosures, and complaint redress channels.
3. **Copyright Act 2022** commercial licensing clearance for third-party/Pinterest portfolio photographs currently embedded in `src/assets/images/uploads/`.
4. **Central Bank of Nigeria (CBN) Act 2007 (Section 21)** currency-handling awareness for rolled Naira money bouquets and money towers.
5. **Express API & Browser Hardening** (rate limiting, security response headers, higher-entropy booking reference codes, strict date/input validation, and PII minimisation on status lookup).

During this task, all technical security controls and customer-facing notices (Privacy Notice, Cookie Disclosure, Booking & Refund Terms, Accessibility & IP Disclosures) were implemented directly in the application codebase.

---

## 2. Applicable Laws and Regulations

| Jurisdiction / Instrument | Applicability Assessment | Reason |
|---|---|---|
| **Nigeria Data Protection Act 2023 (NDPA)** & **NDPC Guidance** | **Applicable** | EnchantedSurprises operates in Nigeria and processes personal data (`clientName`, `phone`, `email`, `locationArea`, `notes`) electronically through `POST /api/enquiries`. |
| **Federal Competition and Consumer Protection Act 2018 (FCCPA)** | **Applicable** | Applies to B2C event, decor, gift hamper, and bespoke cake supply to consumers in Nigeria. |
| **Copyright Act 2022 (Nigeria)** | **Applicable** | Applies to all photographs, copy, fonts, and software assets published on the commercial website. |
| **Cybercrimes (Prohibition, Prevention, etc.) Act 2015 (as amended in 2024)** | **Applicable** | Applies to safeguarding customer enquiry data against unauthorised access, interception, and impersonation fraud. |
| **Central Bank of Nigeria (CBN) Act 2007 (Section 21)** | **Conditionally / Operationally Relevant** | Business actively promotes rolled Naira money bouquets and tiered money towers; physical currency handling must avoid defacement, mutilation, or unlawful currency sale. |
| **Advertising Regulatory Council of Nigeria (ARCON) Act 2022** | **Conditionally Relevant** | Governs commercial advertisements targeting Nigeria, especially if EnchantedSurprises runs paid Meta/Google/social ads or publishes endorsements. |
| **Discrimination Against Persons with Disabilities (Prohibition) Act 2018** | **Relevant Benchmark (WCAG 2.1 AA)** | Establishes non-discrimination principles; WCAG 2.1 AA serves as the technical web accessibility benchmark. |
| **NAFDAC Regulations (Food / Cosmetics)** | **Operationally Relevant via Supply Chain** | Packages coordinate custom celebration cakes, chocolates, and fragrances/perfumes in gift hampers. |
| **UK GDPR / EU GDPR** | **Conditionally Relevant (Territorial Scope)** | Booking form explicitly accepts enquiries from diaspora customers (`UK / US / Canada / Europe`). If EnchantedSurprises actively targets EU/UK residents or monitors their behaviour, EU/UK GDPR Art. 3(2) may become relevant; purely passive acceptance of cross-border gift orders for delivery inside Osogbo requires legal review if diaspora marketing is pursued. |
| **CBN Payment / PCI-DSS / SEC / Real Estate / Insurance / Gambling Laws** | **Not Currently Applicable** | No online payment card processing, wallet, investment, property, insurance, or gaming service is implemented on this website. |

---

## 3. Legal Findings (Classified)

### Finding L-1: Third-Party / Unverified Copyright Status of Portfolio & Inspiration Photographs
- **Classification:** `1. Legally required` (prior to commercial launch / marketing) & `4. Requires qualified Nigerian legal review`
- **The Issue:** Several images bundled in `src/assets/images/uploads/` originate from third-party/Pinterest/Google search screenshots supplied during development, including visible third-party branding (`LittleBalloons` watermark in `room_birthday_pink_21.jpg`; `GIFTPLUXX` gift bags in `room_birthday_teddy_roses.jpg`) and unverified inspiration shots (`garden_chandelier_reception.jpg`, `tented_floral_tablescape.jpg`, `buffet_floral_chafing.jpg`, `indoor_banquet_buffet.jpg`).
- **Why It Matters:** Publicly accessible photos on search engines or Pinterest remain protected by copyright. Commercial display without a licence or owner permission exposes the business to copyright infringement claims and reputational confusion.
- **Relevant Law:** Copyright Act 2022 (Nigeria), Part I & Part II (exclusive rights of reproduction and communication to the public).
- **How It Applies:** EnchantedSurprises uses these images on its commercial service pages and gallery.
- **Recommended Correction:** Replace all third-party/watermarked/Pinterest photos with verified original photographs taken of EnchantedSurprises' own Osogbo setups (or obtain written commercial licences/model releases).
- **Implementation Status:** **Partially implemented in UI** (`GallerySection.tsx` separates `Setup Showcase` from `Style Inspiration`, and `LegalModal.tsx` includes an IP attribution disclaimer). **Full replacement depends on the business owner supplying original unwatermarked photos.**

### Finding L-2: Absence of Transparent Booking, Cancellation, Refund & Delivery Terms
- **Classification:** `1. Legally required`
- **The Issue:** Before this audit, the website displayed package scopes and collected enquiries without disclosing how quotes are finalised, when cancellation/rescheduling applies, what happens for perishable custom items vs unstarted decor, or how consumer complaints are handled.
- **Why It Matters:** Unclear or one-sided terms risk violating consumer fairness and pre-contractual disclosure standards, and invite disputes with local or diaspora buyers.
- **Relevant Law:** Federal Competition and Consumer Protection Act 2018 (FCCPA), including provisions prohibiting misleading representations, unfair contract terms, and preserving implied warranties of reasonable care and skill.
- **How It Applies:** Customers request bespoke decor, cakes, hampers, and surprise deliveries, often paying remotely by bank transfer via WhatsApp.
- **Recommended Correction:** Publish fair, plain-language Booking & Refund Terms avoiding unlawful blanket "no refund" wording, clarifying written Naira (`₦`) quotes before payment, distinguishing perishable custom items from reschedulable setups, and providing an immediate complaints phone/WhatsApp channel plus FCCPC statutory escalation notice.
- **Implementation Status:** **Implemented** in `src/components/LegalModal.tsx` (`Booking & Refund Terms` tab) and linked directly from `BookingSection.tsx` and the footer.

### Finding L-3: Naira Money Bouquet & Money Tower Handling (Currency Integrity)
- **Classification:** `2. Conditionally required` & `4. Requires qualified Nigerian legal review`
- **The Issue:** EnchantedSurprises actively advertises rolled Naira money bouquets and tiered money towers (`EVENT_PACKAGES` item `03`, `SURPRISE_ADDONS` item `addon-money-bouquet`, and 3 showcase photos).
- **Why It Matters:** Improper handling of Naira banknotes (gluing, stapling, tearing, spraying, or selling crisp notes above face value as currency hawking) carries serious regulatory and criminal exposure in Nigeria.
- **Relevant Law:** Central Bank of Nigeria (CBN) Act 2007, Section 21 (prohibiting tampering, defacing, mutilating, or hawking Nigerian currency notes).
- **Recommended Correction:** Explicitly state that cash arrangements use non-destructive wrapping/folding techniques without adhesive/staples directly on notes, and that fees cover design/packaging/delivery rather than currency resale. Have operational cash-sourcing practices reviewed by a Nigerian lawyer.
- **Implementation Status:** **Operational notice implemented** in `LegalModal.tsx` (`Booking & Refund Terms`); actual workshop assembly practices remain the business owner's responsibility.

### Finding L-4: Food / Cake Allergen & Fragrance Disclosures (Hampers & Bakery Coordination)
- **Classification:** `3. Recommended good practice` (and `2. Conditionally required` depending on whether items are produced in-house vs sourced)
- **The Issue:** Packages include celebration cakes, chocolates, and fragrances/perfumes without prompting customers to disclose recipient allergies or sensitivities.
- **Why It Matters:** Unlabelled allergens or unverified packaged consumables create consumer safety and NAFDAC supply-chain liability.
- **Relevant Law:** FCCPA 2018 (duty of care / product safety); NAFDAC Act / Pre-Packaged Food & Cosmetic Regulations (for third-party manufactured items).
- **Recommended Correction:** Source packaged treats and cosmetics only from NAFDAC-compliant vendors and prompt buyers to disclose allergies in the booking notes.
- **Implementation Status:** **Notice implemented** in `LegalModal.tsx`.

### Finding L-5: ARCON Advertising & Paid Campaign Compliance
- **Classification:** `4. Requires qualified Nigerian legal review` (triggered if paid adverts or sponsored promotions are launched)
- **The Issue:** EnchantedSurprises' website currently makes factual claims without fabricated testimonials or fake discounts, which supports truthfulness. However, running paid social media or search ads in Nigeria triggers ARCON oversight.
- **Relevant Law:** Advertising Regulatory Council of Nigeria (ARCON) Act 2022.
- **Recommended Correction:** Obtain ARCON pre-exposure compliance guidance (via an ARCON-registered practitioner or Nigerian counsel) before launching paid digital advertising campaigns.
- **Implementation Status:** Outside website code scope; documented for client handover.

### Finding L-6: Digital Accessibility & Disability Inclusion
- **Classification:** `3. Recommended good practice` (aligned with `Discrimination Against Persons with Disabilities (Prohibition) Act 2018` & WCAG 2.1 AA)
- **The Issue:** Although semantic HTML, `focus-visible` rings, `aria-expanded`, `aria-modal`, `Escape` handling, and `prefers-reduced-motion` were present, the page lacked a keyboard skip link and a published accessibility assistance contact statement.
- **Implementation Status:** **Implemented** (`Skip to main content` link added in `src/App.tsx`; Accessibility Statement added in `src/components/LegalModal.tsx`).

### Finding L-7: Developer & Client Commercial Protections
- **Classification:** `3. Recommended good practice` & `4. Requires qualified Nigerian legal review`
- **The Issue:** A production website requires clear division of legal and operational obligations between the developer and business owner (domain/hosting ownership, content warranties, third-party software licences, maintenance renewals, security patching, and governing law—Oyo/Osun State or Federal Republic of Nigeria).
- **Implementation Status:** Detailed responsibility split documented in Section 11 below for inclusion in the client service agreement.

---

## 4. Privacy and Data Protection Findings (NDPA 2023)

1. **Lawful Basis Accuracy (`1. Legally required` — Fixed):**
   - Booking enquiry processing (`POST /api/enquiries`) is based on **taking steps at the data subject's request prior to entering into a contract / contract performance** under **NDPA 2023 s.25(1)(b)**—**not** blanket "consent".
   - Because the site sends **zero automated marketing emails/SMS** and uses **zero advertising/analytics cookies**, consent banners for tracking cookies are unnecessary and would be misleading. Separate explicit opt-in consent (NDPA s.25(1)(a), s.26) must be added only if marketing lists or analytics cookies are introduced in the future.
2. **Transparency & Privacy Notice (`1. Legally required` — Fixed):**
   - Previously absent. Created `LegalModal.tsx` (`Privacy Notice (NDPA)` tab) explaining controller identity, collected fields, lawful basis, third-party processors (`WhatsApp / Meta`, `Google Fonts`, `Google Maps`), cross-border transfer disclosure, 90-day retention, breach reporting commitment (NDPA s.40), and NDPC complaint rights.
   - Added a required privacy notice acknowledgement checkbox directly above submission in `BookingSection.tsx` and enforced `privacyAcknowledged === true` on `POST /api/enquiries` in `server.ts`.
3. **Data Minimisation & Lookup Exposure (`1. Legally required` — Fixed):**
   - Previously, `GET /api/enquiries/:reference` embedded `clientName`, full `phone`, and `notes` inside the returned `whatsappUrl`. This was fixed in `server.ts`: status lookups now generate `buildWhatsAppConfirmationUrl(match, false)`, excluding `clientName`, `phone`, and `notes` from the lookup response.
4. **Data Retention & Pruning (`2. Conditionally required` — Fixed):**
   - Previously `data/enquiries.json` retained up to 500 records indefinitely. Added automatic **90-day expiration pruning** (`pruneExpired`) on reads and writes in `server.ts`.
5. **Sensitive Personal Data & Children's Data:**
   - The form does not request sensitive personal data (health, biometrics, NIN, religion, financial cards). Free-text `notes` may incidentally include dietary allergies or event preferences—handled under minimal retention. Bookings are intended for adults aged 18+; adult senders are advised only to supply authorised recipient delivery details.
6. **NDPC Registration Thresholds (`4. Requires qualified Nigerian legal review`):**
   - Under NDPA 2023 and NDPC Guidance Notice on Registration of Data Controllers and Data Processors of Major Importance (DCMI), EnchantedSurprises should confirm with Nigerian counsel whether its processing volume/revenue places it below or within registration tiers.

---

## 5. Cybersecurity Findings

| ID | Area | Finding / Pre-Audit State | Severity | Status & Fix Applied |
|---|---|---|---|---|
| **S-1** | Brute-Force & Reference Enumeration | `ES-YYMM-XXXX` had only 9,000 codes/month, and neither `POST /api/enquiries` nor `GET /api/enquiries/:ref` had rate limiting. | **High** | **Fixed in `server.ts`:** Added sliding-window per-IP rate limiting (`15` POST / 15m; `20` GET / 15m returning `429` + `Retry-After`) and upgraded `generateReference()` to 6 unambiguous alphanumeric characters (`ES-YYMM-XXXXXX`, $>10^9$ combinations). |
| **S-2** | PII Exposure via Status Lookup | `GET /api/enquiries/:ref` embedded `clientName`, full `phone`, and `notes` inside `whatsappUrl`. | **Medium** | **Fixed in `server.ts`:** Lookup responses now omit `clientName`, `phone`, and `notes` from `whatsappUrl`. |
| **S-3** | Missing HTTP Security Headers & Fingerprinting | Express exposed `X-Powered-By: Express` and lacked `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Cache-Control: no-store` on `/api/*`. | **Medium** | **Fixed in `server.ts`:** Disabled `x-powered-by`, added safe iframe-compatible security headers (`nosniff`, `strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, conditional `HSTS`), and `Cache-Control: no-store` on `/api/*`. |
| **S-4** | Weak Date Validation, Control Chars & Concurrent Disk Writes | `eventDate` accepted arbitrary strings; control chars were not stripped; concurrent writes could race `data/enquiries.json`; malformed JSON/unknown `/api/*` paths fell through to Express default handler / SPA fallback. | **Medium** | **Fixed in `server.ts`:** Added strict `YYYY-MM-DD` date range validation, control-character stripping, serialized `writeQueue` for file writes, `32kb` JSON body limit, JSON syntax error handler (`400`), and `/api/*` `404` JSON fallback. |
| **S-5** | XSS, SQLi, Secrets & Dependencies | Checked `src/` and `server.ts` + ran `bun audit` across 261 lockfile packages. | **Verified Clean** | Zero `dangerouslySetInnerHTML`/`innerHTML`/`localStorage` PII usage; no SQL engine; no private API keys in frontend; `bun audit` reported **0 vulnerabilities**. |

---

## 6. Implemented Corrections

1. **`server.ts`:**
   - Added `createRateLimiter` middleware (`429` + `Retry-After`) on `POST /api/enquiries` and `GET /api/enquiries/:reference`.
   - Hardened `generateReference()` to `ES-YYMM-XXXXXX` (while keeping lookup regex compatible with older 4-digit test codes if present).
   - Added `app.disable('x-powered-by')`, `trust proxy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-DNS-Prefetch-Control: off`, `Cross-Origin-Opener-Policy`, production HTTPS `HSTS`, and `/api/*` `Cache-Control: no-store`.
   - Enforced `isValidEventDate`, control-character sanitization, `privacyAcknowledged === true`, serialized `writeQueue` file writes, 90-day `pruneExpired` retention, JSON error middleware, and `/api/*` `404` JSON route.
   - Redacted `clientName`, `phone`, and `notes` from `GET /api/enquiries/:reference` lookup responses.
2. **`src/components/LegalModal.tsx`:**
   - Built an accessible tabbed modal hosting **Privacy Notice (NDPA 2023)**, **Cookie Disclosure**, **Booking & Refund Terms (FCCPA 2018 & CBN Awareness)**, and **IP & Accessibility** disclosures.
3. **`src/components/BookingSection.tsx`:**
   - Added the `privacyAcknowledged` checkbox linked directly to `Privacy Notice` and `Booking & Refund Terms` modals and passed the flag to `POST /api/enquiries`.
4. **`src/App.tsx`:**
   - Added `Skip to main content` keyboard accessibility link, footer legal triggers (`Privacy Notice`, `Cookie Disclosure`, `Booking & Refund Terms`, `Accessibility & IP`), and mounted `LegalModal`.

---

## 7. Documents Created or Modified

- **Created:** `src/components/LegalModal.tsx`, `LEGAL_COMPLIANCE_REPORT.md`, `walkthrough.md`.
- **Modified:** `server.ts`, `src/components/BookingSection.tsx`, `src/App.tsx`, `PROJECT_PROGRESS.md`.

---

## 8. Outstanding Vulnerabilities & Technical Limitations

1. **Plaintext Local JSON Storage (`data/enquiries.json`):** Enquiries are stored unencrypted on local container disk and will reset on stateless/ephemeral cloud restarts (and are not shared across multiple horizontal server instances). **Remediation:** Migrate to a hosted managed database with encryption-at-rest and TLS before scaling or running paid campaigns.
2. **In-Memory Rate Limiter Scope:** The rate limiter in `server.ts` resets on server restart and tracks per single Node process. For multi-instance hosting, pair with edge/reverse-proxy rate limiting (e.g., Cloudflare or Cloud Run/Nginx WAF).
3. **No Owner Authentication Dashboard:** The website has no staff login portal (`GET /api/enquiries` lists nothing publicly; only single-reference + 4-digit phone verification exists). Staff coordinate directly via WhatsApp. Adding an admin dashboard later will require full server-side authentication (e.g., Firebase Auth or hashed credentials with CSRF/Bearer protection).
4. **WhatsApp Payment Verification / Impersonation Risk:** Because pricing quotes and bank transfers occur via WhatsApp outside the app, third-party scammers could impersonate a business account if official handles are unclear. Always verify bank account name matches EnchantedSurprises' registered business name.
5. **Unused Template Dependency:** `@google/genai` remains in `package.json` and `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API` in `metadata.json` from the initial starter template, though no Gemini calls or secrets are active.

---

## 9. Missing Information Required from the Business Owner

1. **Registered Legal Entity Name & CAC Status:** Whether EnchantedSurprises is registered with the Corporate Affairs Commission (Business Name or Limited Liability Company) and its exact legal name for Privacy/Terms headers.
2. **Official Email Address & Social Handles:** Dedicated business email for NDPA data subject requests and complaints (currently routing through phone/WhatsApp `0806 154 5222`), plus confirmed Instagram/TikTok handles.
3. **Original Unwatermarked Portfolio Photography:** High-resolution owner-captured images to replace third-party/watermarked/Pinterest shots.
4. **Confirmed Telephone Policy:** Confirmation of whether `+234 701 370 6787` (listed on third-party directories) belongs to EnchantedSurprises and remains active.
5. **Written Refund / Deposit Schedule & Delivery Zone Fee Rules:** Client-approved deposit percentage, rescheduling notice window (e.g., 24h vs 72h), and Osogbo/Ede/Ile-Ife delivery fee policy.

---

## 10. Matters Requiring a Qualified Nigerian Lawyer

1. Formal review and sign-off on **Privacy Notice**, **Terms & Conditions**, **Cancellation/Refund clauses** under **NDPA 2023** and **FCCPA 2018**.
2. Assessment of **Central Bank of Nigeria (CBN) Act Section 21** compliance for rolled Naira money bouquets and money towers (presentation rules, cash sourcing, and fee framing).
3. **ARCON Act 2022** ad-vetting requirements prior to running paid social, influencer, or search campaigns in Nigeria.
4. **Copyright Act 2022** clearance or replacement confirmation for all marketing imagery.
5. Determination of whether EnchantedSurprises triggers **NDPC Data Controller of Major Importance (DCMI)** registration thresholds or cross-border **UK/EU GDPR** obligations if marketing directly to diaspora residents.
6. Drafting/executing a formal **Website Development & Maintenance Agreement** between developer and client.

---

## 11. Remaining Recommendations & Developer–Client Responsibility Split

### A. Recommended Next Actions
1. Replace all third-party/Pinterest/watermarked photos before commercial publication or paid ads.
2. Connect a managed database (e.g., PostgreSQL or Firestore) with automated owner notifications and encrypted backups before scaling traffic.
3. Have a Nigerian lawyer review and approve the final legal texts and operational Naira/NAFDAC vendor practices.
4. Remove unused template packages (`@google/genai`) and unused raw root image uploads (`*.jpeg`, `Screenshot_*.jpg`) during production hardening.

### B. Developer vs Client Commercial Responsibility Checklist
| Area | Developer Responsibility | Client (EnchantedSurprises) Responsibility |
|---|---|---|
| **Code & Technical Security** | Deliver clean TypeScript/React/Express codebase, API validation, rate limiting, security headers, and zero hardcoded secrets. | Maintain hosting account security, rotate any future API/DB credentials, and fund ongoing maintenance/updates if contracted. |
| **Domain, Hosting & Renewals** | Assist with initial deployment setup and handover documentation. | Own domain registrar and cloud hosting accounts in business name; pay annual/monthly renewals. |
| **Portfolio & Brand Content** | Implement supplied copy, fonts (`OFL-1.1`), and open-source libraries (`MIT`/`ISC`). | Supply copyright-cleared original photos, truthful service descriptions, verified phone/bank details, and approve final staging build. |
| **Legal, Regulatory & Operations** | Implement technical privacy notices, retention pruning, and accessible UI structure reflecting actual code behaviour. | Obtain qualified Nigerian legal review, verify NDPA/FCCPA/CBN/ARCON/NAFDAC compliance, honour consumer refund/data rights, and verify payments before delivery. |
