import {useState} from 'react';
import {ArrowRight, MessageCircle} from 'lucide-react';
import {
  BUSINESS_INFO,
  EVENT_PACKAGES,
  buildWhatsAppUrl,
  type EventPackage,
  type GalleryItem,
} from './data/enchantedData';
import {Header} from './components/Header';
import {ResilientImage} from './components/ResilientImage';
import {PackagesSection} from './components/PackagesSection';
import {SurpriseBuilder} from './components/SurpriseBuilder';
import {GallerySection} from './components/GallerySection';
import {BookingSection} from './components/BookingSection';

export default function App() {
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    EVENT_PACKAGES[0].id
  );
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([
    'addon-cake',
  ]);
  const [preselectedStyleNote, setPreselectedStyleNote] = useState('');

  const selectedPackage =
    EVENT_PACKAGES.find((pkg) => pkg.id === selectedPackageId) ?? EVENT_PACKAGES[0];

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleSelectPackage = (pkg: EventPackage) => {
    setSelectedPackageId(pkg.id);
    scrollToSection('builder');
  };

  const handleToggleAddon = (addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const handleEnquireStyle = (item: GalleryItem) => {
    const matchingPkg =
      EVENT_PACKAGES.find((pkg) => pkg.category === item.category) ?? EVENT_PACKAGES[0];
    setSelectedPackageId(matchingPkg.id);
    setPreselectedStyleNote(
      `Style preference: ${item.title} (${item.palette})`
    );
    scrollToSection('booking');
  };

  return (
    <div id="top" className="min-h-screen bg-white text-[#141824]">
      <Header onBookClick={() => scrollToSection('booking')} />

      <main>
        <section className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-[#5B21B6]">
                Oke Baale &amp; Mueje Street · Osogbo, Osun State
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-[#141824]">
                Crafting Unforgettable Surprises Across Osogbo.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
                Bespoke birthday and anniversary surprise setups, curated gift hampers,
                and celebration styling executed with responsive, personal care — whether
                you are right here in Osun State or sending love from abroad.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#packages"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#5B21B6] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#4C1D95] whitespace-nowrap shrink-0"
                >
                  Explore Event Packages
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={buildWhatsAppUrl(
                    'Hello EnchantedSurprises! I would like to enquire about an event or surprise package in Osogbo.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-[#141824] transition-colors duration-150 hover:bg-stone-50 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4 text-[#5B21B6]" aria-hidden="true" />
                  WhatsApp {BUSINESS_INFO.primaryPhoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-[#FAF9F6]">
                <div className="relative flex-1 overflow-hidden">
                  <ResilientImage
                    src="/src/assets/images/hero_celebration_osogbo_1796330754019.jpg"
                    alt="Joyful Nigerian birthday surprise setup with royal purple, ivory, and marigold balloon arch and celebration cake"
                    aspectClassName="aspect-[16/10]"
                    className="h-full w-full object-cover"
                    fallbackTitle="EnchantedSurprises Celebration Setup"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 bg-white px-5 py-3 text-xs text-stone-600">
                  <span>Illustrative Setup Direction · Birthday &amp; Milestone Styling</span>
                  <a
                    href="#gallery"
                    className="font-semibold text-[#5B21B6] hover:underline whitespace-nowrap"
                  >
                    Browse Gallery
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-[#FAF9F6] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            <div className="p-5">
              <p className="font-mono text-xs font-medium text-[#5B21B6]">01 · Coverage</p>
              <p className="mt-1.5 font-display text-base font-bold text-[#141824]">
                Osogbo &amp; Osun Delivery
              </p>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                Oke Baale, Sasa, Ogo-Oluwa, Alekuwodo, Dada Estate, and nearby corridors.
              </p>
            </div>

            <div className="p-5">
              <p className="font-mono text-xs font-medium text-[#5B21B6]">02 · Remote Orders</p>
              <p className="mt-1.5 font-display text-base font-bold text-[#141824]">
                Diaspora-Ready Proof
              </p>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                Order smoothly from Lagos, Abuja, UK, US, or Canada with live reveal
                photo/video updates.
              </p>
            </div>

            <div className="p-5">
              <p className="font-mono text-xs font-medium text-[#5B21B6]">03 · Availability</p>
              <p className="mt-1.5 font-display text-base font-bold text-[#141824]">
                24/7 Consultation Line
              </p>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                Direct WhatsApp and phone coordination on{' '}
                <span className="font-mono">{BUSINESS_INFO.primaryPhoneDisplay}</span>.
              </p>
            </div>

            <div className="p-5">
              <p className="font-mono text-xs font-medium text-[#5B21B6]">04 · Reputation</p>
              <p className="mt-1.5 font-display text-base font-bold text-[#141824]">
                Responsive Service
              </p>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                Local directory feedback highlights warm communication and attentive
                execution.
              </p>
            </div>
          </div>
        </section>

        <PackagesSection
          selectedPackageId={selectedPackageId}
          onSelectPackage={handleSelectPackage}
        />

        <SurpriseBuilder
          selectedPackage={selectedPackage}
          selectedAddonIds={selectedAddonIds}
          onChangePackage={(pkg) => setSelectedPackageId(pkg.id)}
          onToggleAddon={handleToggleAddon}
          onApplyToBooking={() => scrollToSection('booking')}
        />

        <GallerySection onEnquireStyle={handleEnquireStyle} />

        <BookingSection
          selectedPackage={selectedPackage}
          selectedAddonIds={selectedAddonIds}
          preselectedStyleNote={preselectedStyleNote}
          onSelectPackageId={(id) => setSelectedPackageId(id)}
        />
      </main>

      <footer className="border-t border-stone-200 bg-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="font-display text-lg font-bold text-[#141824]">
                {BUSINESS_INFO.brandName}
              </p>
              <p className="mt-1 text-xs text-stone-600">
                {BUSINESS_INFO.addressPrimary} · Phone &amp; WhatsApp:{' '}
                <a
                  href={`tel:${BUSINESS_INFO.primaryPhoneE164}`}
                  className="font-mono font-semibold text-[#5B21B6] hover:underline"
                >
                  {BUSINESS_INFO.primaryPhoneDisplay}
                </a>
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 text-xs font-medium text-stone-600">
              <a href="#packages" className="hover:text-[#141824]">
                Event Packages
              </a>
              <a href="#builder" className="hover:text-[#141824]">
                Scope Builder
              </a>
              <a href="#gallery" className="hover:text-[#141824]">
                Gallery
              </a>
              <a href="#booking" className="hover:text-[#141824]">
                Booking Enquiry
              </a>
            </nav>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-2 border-t border-stone-100 pt-6 text-xs text-stone-500 sm:flex-row">
            <p>
              &copy; {new Date().getFullYear()} EnchantedSurprises · Osogbo, Osun State,
              Nigeria.
            </p>
            <p>
              Service zones: {BUSINESS_INFO.serviceZones.slice(0, 4).join(', ')} &amp;
              surrounding areas.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
