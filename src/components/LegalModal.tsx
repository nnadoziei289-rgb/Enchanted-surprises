import {useEffect} from 'react';
import {X} from 'lucide-react';
import {BUSINESS_INFO} from '../enchantedData';

export type LegalTabId = 'privacy' | 'cookies' | 'terms' | 'ip';

interface LegalModalProps {
  activeTab: LegalTabId | null;
  onSelectTab: (tab: LegalTabId) => void;
  onClose: () => void;
}

const TABS: {id: LegalTabId; label: string}[] = [
  {id: 'privacy', label: 'Privacy Notice (NDPA)'},
  {id: 'cookies', label: 'Cookie Disclosure'},
  {id: 'terms', label: 'Booking & Refund Terms'},
  {id: 'ip', label: 'IP & Accessibility'},
];

export function LegalModal({activeTab, onSelectTab, onClose}: LegalModalProps) {
  useEffect(() => {
    if (!activeTab) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeTab, onClose]);

  if (!activeTab) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Legal, Privacy and Consumer Information"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-md bg-white shadow-2xl"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-stone-200 px-5 py-4">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5B21B6]">
              EnchantedSurprises · Osogbo, Osun State
            </p>
            <h2 className="mt-0.5 font-display text-xl font-bold text-[#141824]">
              Privacy, Consumer Terms &amp; Website Notices
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close legal notices"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-md text-stone-600 hover:bg-stone-100 hover:text-[#141824] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Legal document sections"
          className="no-scrollbar flex shrink-0 items-center gap-5 overflow-x-auto border-b border-stone-200 bg-[#FAF9F6] px-5"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => onSelectTab(tab.id)}
                className={`-mb-px min-h-[44px] border-b-2 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'border-[#5B21B6] text-[#141824]'
                    : 'border-transparent text-stone-500 hover:text-[#141824]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 text-sm leading-relaxed text-stone-700 sm:px-6">
          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-stone-500">
                Nigeria Data Protection Act 2023 (NDPA) Transparency Notice · Effective December 2026
              </p>

              <h3 className="font-display text-base font-bold text-[#141824]">
                1. Who Processes Your Data
              </h3>
              <p>
                EnchantedSurprises ({BUSINESS_INFO.addressPrimary}; Primary Phone &amp;
                WhatsApp: <span className="font-mono">{BUSINESS_INFO.primaryPhoneDisplay}</span>)
                collects and coordinates booking enquiry details submitted on this website.
              </p>

              <h3 className="font-display text-base font-bold text-[#141824]">
                2. Information Collected &amp; Lawful Basis
              </h3>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Enquiry Details:</strong> Your name, phone/WhatsApp number,
                  optional email address, booking origin (local or diaspora), occasion,
                  package selection, preferred date, Osogbo venue/area, guest scope, and
                  theme notes.
                </li>
                <li>
                  <strong>Lawful Basis:</strong> Processed primarily as steps taken at your
                  request prior to entering into a service contract and for performance of
                  that contract (NDPA 2023, s.25(1)(b)). We do not currently send
                  unsolicited promotional newsletters or automated marketing campaigns.
                </li>
                <li>
                  <strong>Recipient Information:</strong> When arranging a surprise for
                  someone else, only provide recipient venue or delivery details you are
                  authorised to share for gift fulfilment. Bookings are intended for adults
                  aged 18 and above.
                </li>
              </ul>

              <h3 className="font-display text-base font-bold text-[#141824]">
                3. Third-Party Services &amp; Cross-Border Transfers
              </h3>
              <p>
                If you choose to click our WhatsApp confirmation buttons or Google Maps
                directions link, or when your browser loads Google Fonts typography, your
                connection interacts with third-party providers (WhatsApp LLC / Meta and
                Google LLC) whose servers may operate outside Nigeria under their
                respective privacy policies. Website enquiry records are not sold or rented
                to third parties.
              </p>

              <h3 className="font-display text-base font-bold text-[#141824]">
                4. Retention, Security &amp; Your NDPA Rights
              </h3>
              <p>
                Website booking enquiry logs are automatically pruned after 90 days unless
                required longer to fulfil a confirmed event or resolve a dispute. Under the
                Nigeria Data Protection Act 2023, you may request access to, correction of,
                or deletion of your personal data, object to or restrict processing, or
                lodge a complaint with the Nigeria Data Protection Commission (NDPC). To
                exercise any right or report a concern, contact{' '}
                <span className="font-mono font-semibold text-[#141824]">
                  {BUSINESS_INFO.primaryPhoneDisplay}
                </span>
                .
              </p>
            </div>
          )}

          {activeTab === 'cookies' && (
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-stone-500">
                Cookie &amp; Browser Storage Disclosure
              </p>

              <h3 className="font-display text-base font-bold text-[#141824]">
                No Advertising, Analytics or Tracking Cookies
              </h3>
              <p>
                This website does <strong>not</strong> set first-party advertising,
                behavioural profiling, or third-party analytics cookies, and does{' '}
                <strong>not</strong> store personal booking data inside browser{' '}
                <code className="font-mono text-xs">localStorage</code> or{' '}
                <code className="font-mono text-xs">sessionStorage</code>.
              </p>

              <h3 className="font-display text-base font-bold text-[#141824]">
                Strictly Necessary &amp; External Connections
              </h3>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Hosting Transport:</strong> Our hosting infrastructure may use
                  strictly necessary technical headers or security routing to deliver pages
                  reliably.
                </li>
                <li>
                  <strong>Typography CDN:</strong> Fonts are requested from Google Fonts
                  when pages load.
                </li>
                <li>
                  <strong>External Links:</strong> Clicking &ldquo;WhatsApp&rdquo; or
                  &ldquo;Google Maps Directions&rdquo; leaves this site and opens external
                  platforms governed by Meta/WhatsApp and Google policies.
                </li>
              </ul>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-stone-500">
                Booking, Consumer Fairness (FCCPA 2018) &amp; Gift Handling Policy
              </p>

              <h3 className="font-display text-base font-bold text-[#141824]">
                1. Quotes &amp; Written Confirmation
              </h3>
              <p>
                Submitting an online enquiry creates a reference number and scope summary;
                it does not charge your card or bind a booking until EnchantedSurprises
                confirms date availability and provides an itemised Naira (₦) quote
                (including any applicable Osogbo or out-of-corridor transport fee) via
                WhatsApp (<span className="font-mono">{BUSINESS_INFO.primaryPhoneDisplay}</span>).
                Only pay into verified account details confirmed directly through our
                official line.
              </p>

              <h3 className="font-display text-base font-bold text-[#141824]">
                2. Rescheduling, Cancellations &amp; Consumer Rights
              </h3>
              <p>
                In line with the Federal Competition and Consumer Protection Act 2018
                (FCCPA), you will receive clear cancellation and rescheduling terms in your
                written quote prior to payment. Bespoke perishable items (fresh flowers,
                custom baked cakes, printed vinyl or framed portraits) cannot usually be
                restocked once production begins, whereas unstarted styling bookings may
                be rescheduled by mutual agreement. Nothing in these terms limits your
                statutory rights under Nigerian law regarding non-delivery or services not
                performed with reasonable care and skill.
              </p>

              <h3 className="font-display text-base font-bold text-[#141824]">
                3. Naira Money Bouquets &amp; Allergy Notice
              </h3>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Naira Handling:</strong> Cash gift arrangements use
                  non-destructive wrapping and ribbon techniques designed not to tear,
                  glue, staple, or deface Nigerian currency notes in respect of the Central
                  Bank of Nigeria (CBN) Act. Craftsmanship and packaging fees cover design,
                  materials, and delivery—not currency trading.
                </li>
                <li>
                  <strong>Food &amp; Fragrance Sensitivities:</strong> Please disclose any
                  recipient allergies (nuts, dairy, eggs, gluten, or fragrance
                  sensitivities) in your booking notes before production.
                </li>
              </ul>

              <h3 className="font-display text-base font-bold text-[#141824]">
                4. Complaints &amp; Redress
              </h3>
              <p>
                If any setup or delivery issue occurs, contact{' '}
                <span className="font-mono font-semibold text-[#141824]">
                  {BUSINESS_INFO.primaryPhoneDisplay}
                </span>{' '}
                immediately with your booking reference so we can address it promptly.
                Consumers also retain statutory rights to escalate unresolved disputes to
                the Federal Competition and Consumer Protection Commission (FCCPC).
              </p>
            </div>
          )}

          {activeTab === 'ip' && (
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-stone-500">
                Intellectual Property, Accessibility &amp; Operational Disclaimer
              </p>

              <h3 className="font-display text-base font-bold text-[#141824]">
                1. Portfolio &amp; Inspiration Imagery
              </h3>
              <p>
                The gallery clearly distinguishes between <em>Setup Showcase</em> images
                and <em>Style Inspiration</em> mood-board references used during initial
                concept previews. All third-party brand marks or inspiration photographs
                remain the intellectual property of their respective owners and are
                scheduled for replacement with verified, owner-licensed original
                photographs prior to commercial advertising campaigns.
              </p>

              <h3 className="font-display text-base font-bold text-[#141824]">
                2. Accessibility Commitment
              </h3>
              <p>
                EnchantedSurprises aims to align with WCAG 2.1 Level AA usability and the
                principles of the Discrimination Against Persons with Disabilities
                (Prohibition) Act 2018—supporting keyboard navigation, visible focus
                outlines, readable contrast, and reduced-motion preferences. If you
                encounter any barrier when booking, please call or message{' '}
                <span className="font-mono font-semibold text-[#141824]">
                  {BUSINESS_INFO.primaryPhoneDisplay}
                </span>{' '}
                for personal assistance.
              </p>

              <h3 className="font-display text-base font-bold text-[#141824]">
                3. Operational Notice Disclaimer
              </h3>
              <p>
                These website notices accurately reflect EnchantedSurprises&rsquo; current
                technical workflows and consumer commitments and are provided for
                transparency. They do not constitute formal legal advice from a called
                Nigerian legal practitioner.
              </p>
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center justify-between border-t border-stone-200 bg-[#FAF9F6] px-5 py-3.5 text-xs text-stone-500">
          <span>Questions? Call or WhatsApp {BUSINESS_INFO.primaryPhoneDisplay}</span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[#141824] px-4 py-2 font-semibold text-white hover:bg-stone-800 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
