# Security Summary

**Reviewed Files**: 14 (`server.ts`, `index.html`, `package.json`, `vite.config.ts`, `src/App.tsx`, `src/enchantedData.ts`, `src/index.css`, and 7 files under `src/components/`)
**Issues Resolved**: 4

### Issues Resolved
| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Unthrottled Booking & Lookup Endpoints | `server.ts` | 113, 192 | `POST /api/enquiries` and `GET /api/enquiries/:reference` had no request rate limiting, and reference codes used only 4 numeric digits (`9,000` combinations/month). | Medium | Fixed | Added per-IP sliding-window rate limiters (`429` + `Retry-After`) and upgraded booking reference generation to 6 unambiguous alphanumeric characters (`>10^9` combinations/month). |
| Excess Personal Data in Status Lookup | `server.ts` | 224 | `GET /api/enquiries/:reference` returned a `whatsappUrl` embedding `clientName`, full `phone`, and `notes` when queried with a reference and 4-digit phone suffix. | Medium | Fixed | Restricted `GET /api/enquiries/:reference` to generate a non-PII summary `whatsappUrl` containing only reference, occasion, package, date, and area. |
| Missing HTTP Security Headers & API Cache Control | `server.ts` | 106 | Express exposed `X-Powered-By` and omitted `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Cache-Control: no-store` on `/api/*`. | Medium | Fixed | Disabled `x-powered-by`, added iframe-safe browser security headers and conditional HTTPS HSTS, set `Cache-Control: no-store` on `/api/*`, and added clean JSON error/404 handlers. |
| Weak Date Validation, Control Characters & Unbounded File Retention | `server.ts` | 33, 64, 146 | `eventDate` accepted arbitrary non-date strings, control characters were not stripped, concurrent writes lacked serialization, and `data/enquiries.json` retained records indefinitely. | Medium | Fixed | Added strict `YYYY-MM-DD` date-window validation, ASCII control-char stripping, serialized file-write queueing, `32kb` payload cap, required `privacyAcknowledged` check, and automatic 90-day retention pruning. |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| Client Rendering & Links | `src/components/GallerySection.tsx`, `src/components/BookingSection.tsx`, `src/components/AboutFaqSection.tsx` | All user inputs and catalog data render via escaped React text nodes (zero raw HTML sinks), and external WhatsApp/Maps links use `rel="noopener noreferrer"`. |
| Secrets & Browser Storage | `src/`, `.env.example`, `.gitignore` | No private API keys, payment credentials, or personal enquiry data are embedded in frontend code or stored in `localStorage`/`sessionStorage`/tracking cookies. |
| Package Dependencies | `package.json`, `bun.lock` | Checked 261 packages with `bun audit` and confirmed zero known dependency vulnerabilities. |

## PoC Verification

### 1. Booking Status Lookup Rate Limiting & PII Redaction

#### Summary
| Field | Value |
|---|---|
| Issue Type | Unthrottled lookup & excessive personal data returned on reference lookup |
| Impact | Medium |
| Affected File | `server.ts:192` |
| Test Scenario | Repeated requests to `GET /api/enquiries/:reference?phoneLast4=...` and inspection of returned `whatsappUrl` payload |

#### How It Was Fixed
Added `enquiryLookupLimiter` (20 requests per 15-minute window per IP), tightened the reference format regex, and updated `buildWhatsAppConfirmationUrl(match, false)` on `GET` lookups so `clientName`, `phone`, and `notes` are omitted.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Lookup hits `GET /api/enquiries/:reference` (`server.ts:242`) | Passes through `enquiryLookupLimiter` |
| 2 | Over 20 requests in 15 min triggers `buckets` check (`server.ts:66`) | Returns `429` with `Retry-After` header |
| 3 | Valid request matches reference + `phoneLast4` (`server.ts:255`) | Calls `buildWhatsAppConfirmationUrl(match, false)` (`server.ts:273`) |
| 4 | Final result | **Handled Safely** — personal phone/name/notes are omitted |

#### Conclusion
**Fix Verified** — Automated enumeration is throttled and status lookups no longer expose personal contact details inside `whatsappUrl`.

### 2. Strict Date Validation, Control-Character Stripping & Privacy Acknowledgement

#### Summary
| Field | Value |
|---|---|
| Issue Type | Unchecked date string & missing privacy acknowledgement enforcement |
| Impact | Medium |
| Affected File | `server.ts:178` |
| Test Scenario | `POST /api/enquiries` with invalid date (`not-a-date` or `2020-01-01`) or `privacyAcknowledged: false` |

#### How It Was Fixed
Added `isValidEventDate` checking `YYYY-MM-DD` validity and booking range, stripped ASCII control characters in `cleanText`, and required `privacyAcknowledged === true`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Payload arrives at `POST /api/enquiries` (`server.ts:178`) | Passes through `enquirySubmitLimiter` & `32kb` JSON parser |
| 2 | `cleanText` removes control chars (`server.ts:81`) | Sanitized strings prepared |
| 3 | `isValidEventDate` & `privacyAcknowledged` checks run (`server.ts:207-218`) | Invalid date or unacknowledged notice rejected with `400` |
| 4 | Valid enquiry saved via serialized `writeQueue` with 90-day pruning (`server.ts:139`) | **Handled Safely** — returns `201` with higher-entropy `ES-YYMM-XXXXXX` code |

#### Conclusion
**Fix Verified** — Malformed booking payloads and unacknowledged submissions are rejected cleanly before persistence.
