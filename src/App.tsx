import {useState} from 'react';
import {ArrowRight, MessageCircle} from 'lucide-react';
import {
  BUSINESS_INFO,
  EVENT_PACKAGES,
  buildWhatsAppUrl,
  type EventPackage,
  type GalleryItem,
} from './enchantedData';
import {Header} from './components/Header';
import {ResilientImage} from './components/ResilientImage';
import {PackagesSection} from './components/PackagesSection';
import {SurpriseBuilder} from './components/SurpriseBuilder';
import {GallerySection} from './components/GallerySection';
import {AboutFaqSection} from './components/AboutFaqSection';
import {BookingSection} from './components/BookingSection';
import {LegalModal, type LegalTabId} from './components/LegalModal';

export default function App() {
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    EVENT_PACKAGES[0].id
  );
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([
    'addon-cake',
  ]);
  const [preselectedStyleNote, setPreselectedStyleNote] = useState('');
  const [activeLegalTab, setActiveLegalTab] = useState<LegalTabId | null>(null);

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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#5B21B6] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Header onBookClick={() => scrollToSection('booking')} />

      <main id="main-content">
        <section className="mx-auto max-w-[1280px] px-4 pt-8 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#5B21B6]" aria-hidden="true" />
                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#5B21B6]">
                  Oke Baale &amp; Mueje Street · Osogbo
                </p>
              </div>

              <h1 className="mt-5 font-display text-[clamp(2.3rem,4.5vw,3.9rem)] font-bold leading-[1.03] tracking-[-0.025em] text-[#141824]">
                Crafting Unforgettable Surprises Across Osogbo.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-[1.65] text-stone-600 sm:text-[17px]">
                Bespoke birthday and anniversary room reveals, curated gift hampers, and
                celebration styling executed with responsive, personal care — whether you
                are right here in Osun State or sending love from abroad.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href="#packages"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#5B21B6] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#4C1D95] sm:w-auto whitespace-nowrap shrink-0"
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
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-[#141824] transition-colors duration-150 hover:border-stone-400 hover:bg-[#FAF9F6] sm:w-auto whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4 text-[#5B21B6]" aria-hidden="true" />
                  WhatsApp {BUSINESS_INFO.primaryPhoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 items-end gap-3 sm:gap-4">
                <div className="col-span-8 overflow-hidden rounded-sm bg-[#FAF9F6]">
                  <ResilientImage
                    src="/src/assets/images/uploads/room_birthday_red_white.jpg"
                    alt="Birthday room surprise featuring red and white ceiling balloons, silver lettering, tiered money tower, and fresh red rose bouquet"
                    aspectClassName="aspect-[4/5]"
                    className="aspect-[4/5] w-full object-cover object-center"
                    fallbackTitle="EnchantedSurprises Celebration Setup"
                    priority
                  />
                </div>

                <div className="col-span-4 flex flex-col gap-3 sm:gap-4">
                  <div className="overflow-hidden rounded-sm bg-[#FAF9F6]">
                    <ResilientImage
                      src="/src/assets/images/uploads/money_bouquet_cake.jpg"
                      alt="Rolled Naira money bouquet with pink rose beside a custom chocolate-drip birthday cake"
                      aspectClassName="aspect-[3/4]"
                      className="aspect-[3/4] w-full object-cover object-center"
                      fallbackTitle="Money Bouquet & Custom Cake"
                      priority
                    />
                  </div>
                  <div className="border-t border-stone-300 pt-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-stone-500">
                      Setup Showcase
                    </p>
                    <p className="mt-1 text-xs leading-snug text-[#141824]">
                      Suite styling, money bouquets &amp; doorstep hampers.
                    </p>
                    <a
                      href="#gallery"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#5B21B6] hover:underline whitespace-nowrap"
                    >
                      View Gallery
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 border-y border-stone-200 py-7">
            <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-stone-200">
              <div className="lg:pr-7">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5B21B6]">
                  01 / Coverage
                </p>
                <p className="mt-2 font-display text-base font-bold text-[#141824]">
                  Osogbo &amp; Osun Delivery
                </p>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">
                  Oke Baale, Sasa, Ogo-Oluwa, Alekuwodo, Dada Estate, and nearby corridors.
                </p>
              </div>

              <div className="lg:px-7">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5B21B6]">
                  02 / Remote Orders
                </p>
                <p className="mt-2 font-display text-base font-bold text-[#141824]">
                  Diaspora-Ready Proof
                </p>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">
                  Order smoothly from Lagos, Abuja, UK, US, or Canada with live reveal
                  photo and video updates.
                </p>
              </div>

              <div className="lg:px-7">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5B21B6]">
                  03 / Availability
                </p>
                <p className="mt-2 font-display text-base font-bold text-[#141824]">
                  24/7 Consultation Line
                </p>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">
                  Direct WhatsApp and phone coordination on{' '}
                  <span className="font-mono text-[#141824]">
                    {BUSINESS_INFO.primaryPhoneDisplay}
                  </span>
                  .
                </p>
              </div>

              <div className="lg:pl-7">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5B21B6]">
                  04 / Reputation
                </p>
                <p className="mt-2 font-display text-base font-bold text-[#141824]">
                  Responsive Service
                </p>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">
                  Local directory feedback highlights warm communication and attentive
                  execution.
                </p>
              </div>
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

        <AboutFaqSection />

        <BookingSection
          selectedPackage={selectedPackage}
          selectedAddonIds={selectedAddonIds}
          preselectedStyleNote={preselectedStyleNote}
          onSelectPackageId={(id) => setSelectedPackageId(id)}
          onOpenLegal={(tab) => setActiveLegalTab(tab)}
        />
      </main>

      <footer className="border-t border-stone-200 bg-white py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-xl font-bold tracking-tight text-[#141824]">
                {BUSINESS_INFO.brandName}
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone-600">
                {BUSINESS_INFO.addressPrimary}
              </p>
              <p className="mt-2 text-xs text-stone-500">
                Primary Phone &amp; WhatsApp:{' '}
                <a
                  href={`tel:${BUSINESS_INFO.primaryPhoneE164}`}
                  className="font-mono font-semibold text-[#5B21B6] hover:underline"
                >
                  {BUSINESS_INFO.primaryPhoneDisplay}
                </a>
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-stone-500">
                Explore
              </p>
              <nav
                aria-label="Footer navigation"
                className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm font-medium text-stone-700"
              >
                <a href="#packages" className="hover:text-[#5B21B6]">
                  Event Packages
                </a>
                <a href="#builder" className="hover:text-[#5B21B6]">
                  Scope Builder
                </a>
                <a href="#gallery" className="hover:text-[#5B21B6]">
                  Celebration Gallery
                </a>
                <a href="#about" className="hover:text-[#5B21B6]">
                  About &amp; FAQs
                </a>
                <a href="#booking" className="hover:text-[#5B21B6]">
                  Booking Enquiry
                </a>
              </nav>
            </div>

            <div className="md:col-span-3">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-stone-500">
                Service Corridors
              </p>
              <p className="mt-3 text-xs leading-relaxed text-stone-600">
                {BUSINESS_INFO.serviceZones.join(' · ')}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-stone-200 pt-6 text-xs text-stone-500 lg:flex-row lg:items-center">
            <p>
              &copy; {new Date().getFullYear()} EnchantedSurprises · Osogbo, Osun State,
              Nigeria.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <button
                type="button"
                onClick={() => setActiveLegalTab('privacy')}
                className="hover:text-[#5B21B6] hover:underline cursor-pointer"
              >
                Privacy Notice
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalTab('cookies')}
                className="hover:text-[#5B21B6] hover:underline cursor-pointer"
              >
                Cookie Disclosure
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalTab('terms')}
                className="hover:text-[#5B21B6] hover:underline cursor-pointer"
              >
                Booking &amp; Refund Terms
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalTab('ip')}
                className="hover:text-[#5B21B6] hover:underline cursor-pointer"
              >
                Accessibility &amp; IP
              </button>
            </div>

            <p className="font-mono text-[11px]">
              {BUSINESS_INFO.coordinates} · By Consultation &amp; Advance Booking
            </p>
          </div>
        </div>
      </footer>

      <LegalModal
        activeTab={activeLegalTab}
        onSelectTab={(tab) => setActiveLegalTab(tab)}
        onClose={() => setActiveLegalTab(null)}
      />
    </div>
  );
}
