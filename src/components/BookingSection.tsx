import {useEffect, useRef, useState, type FormEvent} from 'react';
import {
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Search,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  EVENT_PACKAGES,
  SURPRISE_ADDONS,
  type EventPackage,
} from '../enchantedData';
import type {LegalTabId} from './LegalModal';

interface BookingSectionProps {
  selectedPackage: EventPackage;
  selectedAddonIds: string[];
  preselectedStyleNote: string;
  onSelectPackageId: (packageId: string) => void;
  onOpenLegal: (tab: LegalTabId) => void;
}

interface SubmittedReceipt {
  reference: string;
  createdAt: string;
  status: string;
  packageName: string;
  eventDate: string;
  locationArea: string;
  addons: string[];
  whatsappUrl: string;
}

interface LookupResult {
  reference: string;
  createdAt: string;
  status: string;
  occasion: string;
  packageName: string;
  eventDate: string;
  locationArea: string;
  addons: string[];
  whatsappUrl: string;
}

const OCCASION_OPTIONS = [
  'Birthday Surprise',
  'Marriage Proposal / Romantic Setup',
  'Wedding Anniversary',
  'Curated Gift Hamper / Breakfast Tray',
  'Bridal or Baby Shower',
  'Corporate / Appreciation Gift',
  'Custom Event Styling',
];

const SENDER_LOCATIONS = [
  'Within Osogbo / Osun State',
  'Other Nigerian State (Lagos, Abuja, Ibadan, etc.)',
  'Diaspora (UK / US / Canada / Europe / Other)',
];

function categoryToOccasion(category: EventPackage['category']): string {
  switch (category) {
    case 'birthdays':
      return 'Birthday Surprise';
    case 'romance':
      return 'Marriage Proposal / Romantic Setup';
    case 'hampers':
      return 'Curated Gift Hamper / Breakfast Tray';
    case 'backdrops':
      return 'Bridal or Baby Shower';
  }
}

export function BookingSection({
  selectedPackage,
  selectedAddonIds,
  preselectedStyleNote,
  onSelectPackageId,
  onOpenLegal,
}: BookingSectionProps) {
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [senderLocation, setSenderLocation] = useState(SENDER_LOCATIONS[0]);
  const [occasion, setOccasion] = useState(() =>
    categoryToOccasion(selectedPackage.category)
  );
  const [eventDate, setEventDate] = useState('');
  const [locationArea, setLocationArea] = useState('');
  const [guestScope, setGuestScope] = useState('');
  const [notes, setNotes] = useState('');
  const [privacyAcknowledged, setPrivacyAcknowledged] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  const [lookupRef, setLookupRef] = useState('');
  const [lookupLast4, setLookupLast4] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [lookupResult, setLookupResult] = useState<LookupResult | null>(null);
  const formCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOccasion(categoryToOccasion(selectedPackage.category));
  }, [selectedPackage]);

  useEffect(() => {
    if (preselectedStyleNote) {
      setNotes((prev) => {
        if (prev.includes(preselectedStyleNote)) return prev;
        return prev ? `${preselectedStyleNote}\n${prev}` : preselectedStyleNote;
      });
    }
  }, [preselectedStyleNote]);

  const selectedAddonNames = SURPRISE_ADDONS.filter((addon) =>
    selectedAddonIds.includes(addon.id)
  ).map((addon) => addon.name);

  const minDate = new Date().toISOString().split('T')[0];

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError('');
    setFieldErrors({});

    const nextErrors: Record<string, string> = {};
    if (clientName.trim().length < 2) {
      nextErrors.clientName = 'Please enter your name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Enter a valid WhatsApp or mobile number (10–15 digits).';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address or leave blank.';
    }
    if (!eventDate) {
      nextErrors.eventDate = 'Select your preferred date.';
    }
    if (locationArea.trim().length < 2) {
      nextErrors.locationArea = 'Specify the Osogbo neighbourhood or venue.';
    }
    if (!privacyAcknowledged) {
      nextErrors.privacyAcknowledged =
        'Please acknowledge the Privacy Notice and Booking Terms to proceed.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          clientName: clientName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          senderLocation,
          occasion,
          packageId: selectedPackage.id,
          packageName: selectedPackage.name,
          addons: selectedAddonNames,
          eventDate,
          locationArea: locationArea.trim(),
          guestScope: guestScope.trim(),
          notes: notes.trim(),
          privacyAcknowledged,
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        if (payload?.fields) {
          setFieldErrors(payload.fields);
        }
        setSubmitError(payload?.error || 'Could not submit your booking enquiry.');
        return;
      }

      setReceipt(payload as SubmittedReceipt);
      requestAnimationFrame(() => {
        formCardRef.current?.scrollIntoView({behavior: 'smooth', block: 'nearest'});
      });
    } catch {
      setSubmitError(
        'Network error while submitting your enquiry. Please retry or message +234 806 154 5222 directly on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLookup = async (event: FormEvent) => {
    event.preventDefault();
    setLookupError('');
    setLookupResult(null);

    const cleanRef = lookupRef.trim().toUpperCase();
    const cleanLast4 = lookupLast4.replace(/\D/g, '').slice(-4);
    if (!cleanRef || cleanLast4.length !== 4) {
      setLookupError('Enter your booking reference and the last 4 digits of your phone.');
      return;
    }

    setLookupLoading(true);
    try {
      const response = await fetch(
        `/api/enquiries/${encodeURIComponent(cleanRef)}?phoneLast4=${encodeURIComponent(
          cleanLast4
        )}`
      );
      const data = await response.json();
      if (!response.ok) {
        setLookupError(data?.error || 'Enquiry not found.');
        return;
      }
      setLookupResult(data as LookupResult);
    } catch {
      setLookupError('Unable to check enquiry right now. Please try again.');
    } finally {
      setLookupLoading(false);
    }
  };

  const handleCopyReference = async (refCode: string) => {
    try {
      await navigator.clipboard.writeText(refCode);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      // Clipboard blocked in restricted iframe fallback
    }
  };

  return (
    <section
      id="booking"
      className="border-t border-stone-200 bg-[#FAF9F6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="space-y-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[#5B21B6]" aria-hidden="true" />
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5B21B6]">
                  Direct Booking &amp; Consultation
                </p>
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#141824] sm:text-4xl">
                Plan your surprise in Osogbo with clear coordination
              </h2>
              <p className="mt-3 text-base leading-relaxed text-stone-600">
                Submit your celebration details to generate a booking reference, then
                confirm your Naira quote and delivery slot directly on WhatsApp.
              </p>
            </div>

            <div className="border-t border-stone-300 pt-6">
              <h3 className="font-display text-lg font-bold text-[#141824]">
                Verified Studio &amp; Contact Details
              </h3>

              <dl className="mt-4 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#5B21B6]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#141824]">Location &amp; Coverage</dt>
                    <dd className="mt-0.5 text-stone-600">
                      {BUSINESS_INFO.addressPrimary}
                    </dd>
                    <dd className="text-xs text-stone-500">
                      Directory listing also references {BUSINESS_INFO.addressSecondary} (
                      <span className="font-mono">{BUSINESS_INFO.coordinates}</span>)
                    </dd>
                    <dd className="mt-1">
                      <a
                        href={BUSINESS_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#5B21B6] hover:underline"
                      >
                        View Osogbo Pin on Google Maps
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#5B21B6]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#141824]">
                      Primary Phone &amp; WhatsApp
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${BUSINESS_INFO.primaryPhoneE164}`}
                        className="font-mono font-semibold text-[#5B21B6] hover:underline"
                      >
                        {BUSINESS_INFO.primaryPhoneDisplay}
                      </a>{' '}
                      <span className="text-xs text-stone-500">
                        ({BUSINESS_INFO.primaryPhoneE164})
                      </span>
                    </dd>
                    <dd className="mt-1 text-xs text-stone-500">
                      Directory secondary listing:{' '}
                      <span className="font-mono">
                        {BUSINESS_INFO.directoryPhoneDisplay}
                      </span>{' '}
                      (subject to owner confirmation)
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#5B21B6]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#141824]">Availability</dt>
                    <dd className="mt-0.5 text-stone-600">
                      {BUSINESS_INFO.operatingHours}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 border-t border-stone-200 pt-5">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#141824]">
                  How Remote &amp; Diaspora Orders Work
                </p>
                <ol className="mt-3 space-y-2 text-xs leading-relaxed text-stone-600">
                  <li>
                    <span className="font-mono font-semibold text-[#5B21B6]">01.</span>{' '}
                    Send your preferred date, Osogbo neighbourhood, and chosen package.
                  </li>
                  <li>
                    <span className="font-mono font-semibold text-[#5B21B6]">02.</span>{' '}
                    Receive an itemised Naira (₦) quote and verified bank transfer details
                    on WhatsApp.
                  </li>
                  <li>
                    <span className="font-mono font-semibold text-[#5B21B6]">03.</span>{' '}
                    Receive photo/video proof of your setup or doorstep surprise reveal.
                  </li>
                </ol>
              </div>
            </div>

            <div className="border-t border-stone-300 pt-6">
              <h3 className="font-display text-base font-bold text-[#141824]">
                Track an Existing Enquiry
              </h3>
              <p className="mt-1 text-xs text-stone-600">
                Verify your saved enquiry using your reference code and the last 4 digits
                of your phone number.
              </p>

              <form onSubmit={handleLookup} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  value={lookupRef}
                  onChange={(e) => setLookupRef(e.target.value)}
                  placeholder="Ref (e.g. ES-2612-4821)"
                  aria-label="Booking reference code"
                  className="min-h-[42px] rounded-md border border-stone-300 bg-white px-3 font-mono text-xs text-[#141824] placeholder:text-stone-400 focus:border-[#5B21B6] focus:outline-none sm:col-span-2"
                />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  value={lookupLast4}
                  onChange={(e) => setLookupLast4(e.target.value)}
                  placeholder="Last 4 digits"
                  aria-label="Last 4 digits of phone number"
                  className="min-h-[42px] rounded-md border border-stone-300 bg-white px-3 font-mono text-xs text-[#141824] placeholder:text-stone-400 focus:border-[#5B21B6] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={lookupLoading}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md bg-[#141824] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-stone-800 disabled:opacity-60 sm:col-span-3 cursor-pointer"
                >
                  <Search className="h-3.5 w-3.5" aria-hidden="true" />
                  {lookupLoading ? 'Checking...' : 'Check Enquiry Status'}
                </button>
              </form>

              {lookupError && (
                <p role="alert" className="mt-3 text-xs font-medium text-red-700">
                  {lookupError}
                </p>
              )}

              {lookupResult && (
                <div className="mt-4 rounded-md border border-stone-300 bg-white p-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-[#5B21B6]">
                      {lookupResult.reference}
                    </span>
                    <span className="font-semibold text-emerald-800">
                      {lookupResult.status}
                    </span>
                  </div>
                  <p className="mt-1.5 font-medium text-[#141824]">
                    {lookupResult.packageName}
                  </p>
                  <p className="mt-0.5 text-stone-600">
                    Date: {lookupResult.eventDate} · Area: {lookupResult.locationArea}
                  </p>
                  <a
                    href={lookupResult.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 font-semibold text-[#5B21B6] hover:underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Continue on WhatsApp
                  </a>
                </div>
              )}
            </div>
          </div>

          <div
            ref={formCardRef}
            className="rounded-md border border-stone-200 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            {receipt ? (
              <div className="space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-5">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-emerald-800">
                      {receipt.status}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#141824]">
                      Enquiry Saved — Next Step: WhatsApp Quote
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyReference(receipt.reference)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-stone-200 px-3 py-1.5 font-mono text-xs font-semibold text-[#141824] hover:bg-stone-50 cursor-pointer"
                  >
                    {copiedRef ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        {receipt.reference}
                      </>
                    )}
                  </button>
                </div>

                <dl className="grid grid-cols-1 gap-4 rounded-md border border-stone-200 bg-[#FAF9F6] p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-stone-500">Package Selected</dt>
                    <dd className="mt-0.5 font-semibold text-[#141824]">
                      {receipt.packageName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-stone-500">Preferred Date</dt>
                    <dd className="mt-0.5 font-mono font-semibold tabular-nums text-[#141824]">
                      {receipt.eventDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-stone-500">Osogbo Area / Venue</dt>
                    <dd className="mt-0.5 font-semibold text-[#141824]">
                      {receipt.locationArea}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-stone-500">Selected Add-ons</dt>
                    <dd className="mt-0.5 text-[#141824]">
                      {receipt.addons.length > 0
                        ? receipt.addons.join(', ')
                        : 'Base package only'}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={receipt.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md bg-[#5B21B6] px-5 py-3 text-sm font-semibold text-white hover:bg-[#4C1D95] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Send Pre-Filled Enquiry on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-stone-200 px-5 py-3 text-sm font-semibold text-[#141824] hover:bg-stone-50 whitespace-nowrap cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-stone-200 pb-4">
                  <h3 className="font-display text-2xl font-bold text-[#141824]">
                    Request Availability &amp; Custom Quote
                  </h3>
                  <p className="mt-1 text-sm text-stone-600">
                    Fields marked with * are required. Your custom add-ons from the
                    builder are automatically attached below.
                  </p>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                  >
                    {submitError}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="clientName"
                      className="block text-xs font-semibold text-[#141824]"
                    >
                      Your Full Name *
                    </label>
                    <input
                      id="clientName"
                      type="text"
                      autoComplete="name"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Adebayo Ogunleye"
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-stone-300 px-3.5 text-sm text-[#141824] placeholder:text-stone-400 focus:border-[#5B21B6] focus:outline-none"
                    />
                    {fieldErrors.clientName && (
                      <p className="mt-1 text-xs font-medium text-red-700">
                        {fieldErrors.clientName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-[#141824]"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 0803 000 0000 or +44..."
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-stone-300 px-3.5 text-sm text-[#141824] placeholder:text-stone-400 focus:border-[#5B21B6] focus:outline-none"
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1 text-xs font-medium text-red-700">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-[#141824]"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-stone-300 px-3.5 text-sm text-[#141824] placeholder:text-stone-400 focus:border-[#5B21B6] focus:outline-none"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs font-medium text-red-700">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="senderLocation"
                      className="block text-xs font-semibold text-[#141824]"
                    >
                      Where Are You Booking From?
                    </label>
                    <select
                      id="senderLocation"
                      value={senderLocation}
                      onChange={(e) => setSenderLocation(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-stone-300 bg-white px-3.5 text-sm text-[#141824] focus:border-[#5B21B6] focus:outline-none"
                    >
                      {SENDER_LOCATIONS.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="occasion"
                      className="block text-xs font-semibold text-[#141824]"
                    >
                      Occasion *
                    </label>
                    <select
                      id="occasion"
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-stone-300 bg-white px-3.5 text-sm text-[#141824] focus:border-[#5B21B6] focus:outline-none"
                    >
                      {OCCASION_OPTIONS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.occasion && (
                      <p className="mt-1 text-xs font-medium text-red-700">
                        {fieldErrors.occasion}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="packageSelect"
                      className="block text-xs font-semibold text-[#141824]"
                    >
                      Base Package
                    </label>
                    <select
                      id="packageSelect"
                      value={selectedPackage.id}
                      onChange={(e) => onSelectPackageId(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-stone-300 bg-white px-3.5 text-sm text-[#141824] focus:border-[#5B21B6] focus:outline-none"
                    >
                      {EVENT_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.index}. {pkg.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="eventDate"
                      className="block text-xs font-semibold text-[#141824]"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="eventDate"
                      type="date"
                      required
                      min={minDate}
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-stone-300 px-3.5 font-mono text-sm text-[#141824] focus:border-[#5B21B6] focus:outline-none"
                    />
                    {fieldErrors.eventDate && (
                      <p className="mt-1 text-xs font-medium text-red-700">
                        {fieldErrors.eventDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="guestScope"
                      className="block text-xs font-semibold text-[#141824]"
                    >
                      Guest Count / Scope
                    </label>
                    <input
                      id="guestScope"
                      type="text"
                      value={guestScope}
                      onChange={(e) => setGuestScope(e.target.value)}
                      placeholder="e.g. 2 guests / 1 doorstep delivery"
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-stone-300 px-3.5 text-sm text-[#141824] placeholder:text-stone-400 focus:border-[#5B21B6] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="locationArea"
                    className="block text-xs font-semibold text-[#141824]"
                  >
                    Osogbo Area / Venue *
                  </label>
                  <input
                    id="locationArea"
                    type="text"
                    required
                    value={locationArea}
                    onChange={(e) => setLocationArea(e.target.value)}
                    placeholder="e.g. Oke Baale, Ogo-Oluwa, Dada Estate, or hotel name"
                    className="mt-1.5 min-h-[44px] w-full rounded-md border border-stone-300 px-3.5 text-sm text-[#141824] placeholder:text-stone-400 focus:border-[#5B21B6] focus:outline-none"
                  />
                  {fieldErrors.locationArea && (
                    <p className="mt-1 text-xs font-medium text-red-700">
                      {fieldErrors.locationArea}
                    </p>
                  )}
                </div>

                <div className="border-y border-stone-200 bg-[#FAF9F6] px-4 py-3">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#141824]">
                    Attached Builder Add-ons ({selectedAddonNames.length})
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">
                    {selectedAddonNames.length > 0
                      ? selectedAddonNames.join(' · ')
                      : 'None selected yet — you can toggle add-ons above or describe custom items below.'}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-xs font-semibold text-[#141824]"
                  >
                    Colour Theme, Gift Preferences &amp; Timing Notes
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share preferred colours, recipient's likes, cake message, or target surprise time..."
                    className="mt-1.5 w-full rounded-md border border-stone-300 p-3.5 text-sm text-[#141824] placeholder:text-stone-400 focus:border-[#5B21B6] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="flex items-start gap-3 text-xs leading-relaxed text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={privacyAcknowledged}
                      onChange={(e) => setPrivacyAcknowledged(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-stone-300 text-[#5B21B6] focus:ring-[#5B21B6]"
                    />
                    <span>
                      I confirm these enquiry details are accurate and acknowledge the{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('privacy')}
                        className="font-semibold text-[#5B21B6] underline underline-offset-2 hover:text-[#4C1D95] cursor-pointer"
                      >
                        Privacy Notice
                      </button>{' '}
                      and{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('terms')}
                        className="font-semibold text-[#5B21B6] underline underline-offset-2 hover:text-[#4C1D95] cursor-pointer"
                      >
                        Booking &amp; Refund Terms
                      </button>{' '}
                      (enquiry records are stored solely to quote and coordinate this celebration and automatically pruned after 90 days).
                    </span>
                  </label>
                  {fieldErrors.privacyAcknowledged && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">
                      {fieldErrors.privacyAcknowledged}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#5B21B6] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#4C1D95] disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting
                    ? 'Submitting Booking Enquiry...'
                    : 'Submit Booking Enquiry & Get Reference'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
