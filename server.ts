import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express, {type Request, type Response} from 'express';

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
}

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(process.cwd(), 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const WHATSAPP_DIGITS = '2348061545222';

const memoryStore: BookingEnquiryRecord[] = [];

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLength);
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

async function readEnquiries(): Promise<BookingEnquiryRecord[]> {
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : memoryStore;
  } catch {
    return memoryStore;
  }
}

async function saveEnquiry(record: BookingEnquiryRecord): Promise<void> {
  memoryStore.unshift(record);
  try {
    await fs.mkdir(DATA_DIR, {recursive: true});
    const existing = await readEnquiries();
    const withoutDup = existing.filter((item) => item.reference !== record.reference);
    const updated = [record, ...withoutDup].slice(0, 500);
    await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(updated, null, 2), 'utf8');
  } catch {
    // Fallback gracefully to in-memory storage if filesystem is read-only
  }
}

function generateReference(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const code = crypto.randomInt(1000, 9999);
  return `ES-${yy}${mm}-${code}`;
}

function buildWhatsAppConfirmationUrl(record: BookingEnquiryRecord): string {
  const addonSummary =
    record.addons.length > 0 ? record.addons.join(', ') : 'No add-ons selected yet';
  const lines = [
    `Hello EnchantedSurprises! I just submitted a booking enquiry.`,
    `Reference: ${record.reference}`,
    `Name: ${record.clientName}`,
    `Phone: ${record.phone}`,
    `Sender From: ${record.senderLocation}`,
    `Occasion: ${record.occasion}`,
    `Package: ${record.packageName}`,
    `Add-ons: ${addonSummary}`,
    `Preferred Date: ${record.eventDate}`,
    `Osogbo Area / Venue: ${record.locationArea}`,
    `Guest / Delivery Scope: ${record.guestScope || 'To be discussed'}`,
    record.notes ? `Notes: ${record.notes}` : '',
  ].filter(Boolean);
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(lines.join('\n'))}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '64kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ok: true, service: 'EnchantedSurprises Booking API'});
  });

  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const body = req.body ?? {};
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
    if (!eventDate) {
      errors.eventDate = 'Please select your preferred celebration or delivery date.';
    }
    if (locationArea.length < 2) {
      errors.locationArea = 'Please enter the Osogbo area or venue.';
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
      whatsappUrl: buildWhatsAppConfirmationUrl(record),
    });
  });

  app.get('/api/enquiries/:reference', async (req: Request, res: Response) => {
    const reference = cleanText(req.params.reference, 24).toUpperCase();
    const phoneLast4 = normalizePhoneDigits(cleanText(req.query.phoneLast4, 10)).slice(-4);

    if (!reference || phoneLast4.length !== 4) {
      res.status(400).json({
        error: 'Enter both your booking reference and the last 4 digits of your phone number.',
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
      whatsappUrl: buildWhatsAppConfirmationUrl(match),
    });
  });

  if (IS_PRODUCTION) {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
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

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EnchantedSurprises server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
