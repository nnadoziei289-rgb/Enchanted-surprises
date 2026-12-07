import {useState} from 'react';
import {ChevronDown, MapPin, MessageCircle, Phone} from 'lucide-react';
import {
  BUSINESS_INFO,
  FAQ_ITEMS,
  buildWhatsAppUrl,
} from '../enchantedData';

export function AboutFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="about"
      className="border-t border-stone-200 bg-[#F5F3EE] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-[#5B21B6]" aria-hidden="true" />
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5B21B6]">
                About EnchantedSurprises
              </p>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#141824] sm:text-4xl">
              Personal celebration planning rooted in Osogbo
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-700">
              Based around Oke Baale / Sasa and Mueje Street in Osogbo, Osun State,
              EnchantedSurprises coordinates birthday room reveals, romantic setups,
              curated gift boxes, and celebration styling with hands-on attention to detail.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              {BUSINESS_INFO.reputationNote}
            </p>

            <div className="mt-8 border-t border-stone-300 pt-6">
              <h3 className="font-display text-base font-bold text-[#141824]">
                Verified Client Reviews
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Public business listings note responsive communication and attentive
                customer care. Verified individual client testimonials will be published
                here once confirmed directly by EnchantedSurprises.
              </p>
            </div>

            <div className="mt-6 border-t border-stone-300 pt-6">
              <h3 className="font-display text-base font-bold text-[#141824]">
                Customer Support &amp; Directions
              </h3>
              <p className="mt-1.5 text-sm text-stone-600">
                Need quick guidance on timing, venue access, or urgent delivery in Osogbo?
              </p>
              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <a
                  href={buildWhatsAppUrl(
                    'Hello EnchantedSurprises! I have a question about booking an event or surprise in Osogbo.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#5B21B6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#4C1D95] sm:w-auto whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <a
                  href={`tel:${BUSINESS_INFO.primaryPhoneE164}`}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-[#141824] transition-colors hover:bg-stone-50 sm:w-auto whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-[#5B21B6]" aria-hidden="true" />
                  Call {BUSINESS_INFO.primaryPhoneDisplay}
                </a>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 px-2 text-xs font-semibold text-[#141824] underline decoration-stone-400 underline-offset-4 transition-colors hover:text-[#5B21B6] hover:decoration-[#5B21B6] sm:justify-start whitespace-nowrap"
                >
                  <MapPin className="h-4 w-4 text-[#5B21B6]" aria-hidden="true" />
                  Google Maps Directions
                </a>
              </div>
            </div>
          </div>

          <div id="faq" className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-[#5B21B6]" aria-hidden="true" />
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5B21B6]">
                Frequently Asked Questions
              </p>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#141824] sm:text-3xl">
              Clear answers before you book
            </h3>

            <div className="mt-6 divide-y divide-stone-300 border-y border-stone-300">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const panelId = `panel-${faq.id}`;
                const btnId = `btn-${faq.id}`;

                return (
                  <div key={faq.id} className="py-4 sm:py-5">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenFaqId((prev) => (prev === faq.id ? '' : faq.id))
                      }
                      className="flex min-h-[44px] w-full items-center justify-between gap-4 py-1 text-left cursor-pointer"
                    >
                      <span className="font-display text-base font-semibold text-[#141824] sm:text-lg">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-stone-600 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#5B21B6]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        className="pt-2.5 pb-1 pr-6 text-sm leading-relaxed text-stone-700"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
