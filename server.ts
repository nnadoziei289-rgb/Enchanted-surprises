import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express, {type NextFunction, type Request, type Response} from 'express';

interface BookingEnquiryRecord {
  reference: string;
  createdAt: string;
  status: 'Received · Awaiting WhatsApp Confirmation';
  clientName: string;
  phone: string;
  phoneLast4: string;
  email: string;
  senderLocation: string;
  occasion: string;
  packageId: string;
  packageName: string;
  addons: string[];
  eventDate: string;
  locationArea: string;
  guestScope: string;
  notes: string;
  privacyAcknowledged: boolean;
}

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(process.cwd(), 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const WHATSAPP_DIGITS = '2348061545222';
const RETENTION_DAYS = 90;
const REFERENCE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const memoryStore: BookingEnquiryRecord[] = [];
let writeQueue: Promise<void> = Promise.resolve();

interface RateBucket {
  count: number;
  resetAt: number;
}

function createRateLimiter(maxRequests: number, windowMs: number) {
  const buckets = new Map<string, RateBucket>();

  return (req: Request, res: Response, next: NextFunction) => {
    const now = Date.now();
    const forwarded = req.headers['x-forwarded-for'];
    const clientIp =
      (typeof forwarded === 'string' ? forwarded.split(',')[0]?.trim() : '') ||
      req.ip ||
      req.socket.remoteAddress ||
      'unknown';

    if (buckets.size > 5000) {
      for (const [key, bucket] of buckets.entries()) {
        if (bucket.resetAt <= now) {
          buckets.delete(key);
        }
      }
    }

    const existing = buckets.get(clientIp);
    if (!existing || existing.resetAt <= now) {
      buckets.set(clientIp, {count: 1, resetAt: now + windowMs});
      next();
      return;
    }

    if (existing.count >= maxRequests) {
      const retrySeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retrySeconds));
      res.status(429).json({
        error: 'Too many requests from this network. Please wait a few minutes or message +234 806 154 5222 on WhatsApp.',
      });
      return;
    }

    existing.count += 1;
    next();
  };
}

const enquirySubmitLimiter = createRateLimiter(15, 15 * 60 * 1000);
const enquiryLookupLimiter = createRateLimiter(20, 15 * 60 * 1000);

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .replace(/\s+/g, ' ')
    .slice(0, maxLength);
}

function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

function isValidPhone(phone: string): boolean {
  const digits = normalizePhoneDigits(phone);
  return digits.length >= 10 && digits.length <= 15;
}

function isValidEmail(email: string): boolean {
  if (!email) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidEventDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== dateStr) {
    return false;
  }
  const now = new Date();
  const minAllowed = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 1));
  const maxAllowed = new Date(Date.UTC(now.getUTCFullYear() + 2, now.getUTCMonth(), now.getUTCDate()));
  return parsed >= minAllowed && parsed <= maxAllowed;
}

function pruneExpired(records: BookingEnquiryRecord[]): BookingEnquiryRecord[] {
  const cutoff = Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000;
  return records.filter((item) => {
    const ts = Date.parse(item.createdAt);
    return !Number.isNaN(ts) && ts >= cutoff;
  });
}

async function readEnquiries(): Promise<BookingEnquiryRecord[]> {
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return pruneExpired(parsed);
    }
    return pruneExpired(memoryStore);
  } catch {
    return pruneExpired(memoryStore);
  }
}

async function saveEnquiry(record: BookingEnquiryRecord): Promise<void> {
  memoryStore.unshift(record);
  if (memoryStore.length > 500) {
    memoryStore.length = 500;
  }

  writeQueue = writeQueue.then(async () => {
    try {
      await fs.mkdir(DATA_DIR, {recursive: true});
      const existing = await readEnquiries();
      const withoutDup = existing.filter((item) => item.reference !== record.reference);
      const updated = pruneExpired([record, ...withoutDup]).slice(0, 500);
      await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(updated, null, 2), 'utf8');
    } catch {
      // Fallback gracefully to in-memory storage if filesystem is read-only
    }
  });

  await writeQueue;
}

function generateReference(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += REFERENCE_ALPHABET[crypto.randomInt(0, REFERENCE_ALPHABET.length)];
  }
  return `ES-${yy}${mm}-${suffix}`;
}

function buildWhatsAppConfirmationUrl(record: BookingEnquiryRecord, includePersonalContact: boolean): string {
  const addonSummary =
    record.addons.length > 0 ? record.addons.join(', ') : 'No add-ons selected yet';
  const lines = [
    `Hello EnchantedSurprises! I am following up on my booking enquiry.`,
    `Reference: ${record.reference}`,
    includePersonalContact ? `Name: ${record.clientName}` : '',
    includePersonalContact ? `Phone: ${record.phone}` : '',
    `Sender From: ${record.senderLocation}`,
    `Occasion: ${record.occasion}`,
    `Package: ${record.packageName}`,
    `Add-ons: ${addonSummary}`,
    `Preferred Date: ${record.eventDate}`,
    `Osogbo Area / Venue: ${record.locationArea}`,
    `Guest / Delivery Scope: ${record.guestScope || 'To be discussed'}`,
    includePersonalContact && record.notes ? `Notes: ${record.notes}` : '',
  ].filter(Boolean);
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(lines.join('\n'))}`;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    res.setHeader('X-DNS-Prefetch-Control', 'off');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    if (IS_PRODUCTION && req.secure) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  app.use('/api', (_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  app.use(express.json({limit: '32kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ok: true, service: 'EnchantedSurprises Booking API'});
  });

  app.post('/api/enquiries', enquirySubmitLimiter, async (req: Request, res: Response) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const clientName = cleanText(body.clientName, 80);
    const phone = cleanText(body.phone, 30);
    const email = cleanText(body.email, 120);
    const senderLocation = cleanText(body.senderLocation, 60) || 'Within Osogbo / Osun State';
    const occasion = cleanText(body.occasion, 80);
    const packageId = cleanText(body.packageId, 60) || 'custom';
    const packageName = cleanText(body.packageName, 120) || 'Custom Surprise Package';
    const eventDate = cleanText(body.eventDate, 30);
    const locationArea = cleanText(body.locationArea, 140);
    const guestScope = cleanText(body.guestScope, 60);
    const notes = cleanText(body.notes, 600);
    const privacyAcknowledged = body.privacyAcknowledged === true;

    const rawAddons: unknown[] = Array.isArray(body.addons) ? body.addons : [];
    const addons = rawAddons
      .map((item) => cleanText(item, 80))
      .filter(Boolean)
      .slice(0, 10);

    const errors: Record<string, string> = {};
    if (clientName.length < 2) {
      errors.clientName = 'Please enter your full name.';
    }
    if (!isValidPhone(phone)) {
      errors.phone = 'Please enter a valid Nigerian or international phone/WhatsApp number.';
    }
    if (!isValidEmail(email)) {
      errors.email = 'Please enter a valid email address or leave it blank.';
    }
    if (!occasion) {
      errors.occasion = 'Please choose an occasion type.';
    }
    if (!isValidEventDate(eventDate)) {
      errors.eventDate = 'Please select a valid upcoming date.';
    }
    if (locationArea.length < 2) {
      errors.locationArea = 'Please enter the Osogbo area or venue.';
    }
    if (!privacyAcknowledged) {
      errors.privacyAcknowledged =
        'Please acknowledge the Privacy Notice and Booking Terms before submitting.';
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({error: 'Please check the highlighted fields.', fields: errors});
      return;
    }

    const digits = normalizePhoneDigits(phone);
    const record: BookingEnquiryRecord = {
      reference: generateReference(),
      createdAt: new Date().toISOString(),
      status: 'Received · Awaiting WhatsApp Confirmation',
      clientName,
      phone,
      phoneLast4: digits.slice(-4),
      email,
      senderLocation,
      occasion,
      packageId,
      packageName,
      addons,
      eventDate,
      locationArea,
      guestScope,
      notes,
      privacyAcknowledged,
    };

    await saveEnquiry(record);

    res.status(201).json({
      reference: record.reference,
      createdAt: record.createdAt,
      status: record.status,
      packageName: record.packageName,
      eventDate: record.eventDate,
      locationArea: record.locationArea,
      addons: record.addons,
      whatsappUrl: buildWhatsAppConfirmationUrl(record, true),
    });
  });

  app.get('/api/enquiries/:reference', enquiryLookupLimiter, async (req: Request, res: Response) => {
    const reference = cleanText(req.params.reference, 24).toUpperCase();
    const phoneLast4 = normalizePhoneDigits(cleanText(req.query.phoneLast4, 10)).slice(-4);

    if (!/^ES-\d{4}-[A-Z0-9]{4,8}$/.test(reference) || phoneLast4.length !== 4) {
      res.status(400).json({
        error: 'Enter a valid booking reference and the last 4 digits of your phone number.',
      });
      return;
    }

    const all = await readEnquiries();
    const match = all.find(
      (item) => item.reference.toUpperCase() === reference && item.phoneLast4 === phoneLast4
    );

    if (!match) {
      res.status(404).json({
        error: 'No matching enquiry was found. Please verify your reference and last 4 phone digits.',
      });
      return;
    }

    res.json({
      reference: match.reference,
      createdAt: match.createdAt,
      status: match.status,
      occasion: match.occasion,
      packageName: match.packageName,
      eventDate: match.eventDate,
      locationArea: match.locationArea,
      addons: match.addons,
      whatsappUrl: buildWhatsAppConfirmationUrl(match, false),
    });
  });

  app.get('/robots.txt', (_req: Request, res: Response) => {
    res.type('text/plain').send('User-agent: *\nAllow: /\n');
  });

  app.get('/favicon.ico', (_req: Request, res: Response) => {
    res.status(204).end();
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({error: 'API endpoint not found.'});
  });

  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'body' in err) {
      res.status(400).json({error: 'Invalid JSON request body.'});
      return;
    }
    if (req.path.startsWith('/api')) {
      res.status(500).json({error: 'Unexpected server error. Please try again or contact WhatsApp.'});
      return;
    }
    next(err);
  });

  if (IS_PRODUCTION) {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(
      express.static(distPath, {
        setHeaders: (res, filePath) => {
          if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (/\.(jpg|jpeg|png|webp|svg)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=604800');
          } else {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (_req: Request, res: Response) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`EnchantedSurprises server running on http://0.0.0.0:${PORT}`);
  });

  const shutdown = async () => {
    await writeQueue.catch(() => {});
    server.close(() => {
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

startServer();
