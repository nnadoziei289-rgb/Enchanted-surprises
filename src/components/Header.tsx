import {useState} from 'react';
import {Menu, MessageCircle, Phone, X} from 'lucide-react';
import {BUSINESS_INFO, buildWhatsAppUrl} from '../enchantedData';

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  {label: 'Packages', href: '#packages'},
  {label: 'Builder', href: '#builder'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'About', href: '#about'},
];

export function Header({onBookClick}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/90 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#141824] sm:text-xl whitespace-nowrap shrink-0"
        >
          EnchantedSurprises
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1.5 transition-colors duration-150 hover:text-[#141824] hover:underline hover:decoration-[#5B21B6] hover:decoration-2 hover:underline-offset-8 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`tel:${BUSINESS_INFO.primaryPhoneE164}`}
            className="hidden lg:inline-flex items-center gap-1.5 font-mono text-xs font-medium text-stone-600 transition-colors hover:text-[#141824] whitespace-nowrap shrink-0"
          >
            {BUSINESS_INFO.primaryPhoneDisplay}
          </a>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookClick();
            }}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#5B21B6] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-[#4C1D95] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book a Surprise
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-stone-200 text-[#141824] transition-colors hover:bg-stone-50 md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-5 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-stone-100">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[46px] items-center justify-between text-base font-medium text-[#141824] hover:text-[#5B21B6]"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-stone-200 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#5B21B6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#4C1D95] cursor-pointer"
            >
              Book a Surprise
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={buildWhatsAppUrl(
                  'Hello EnchantedSurprises! I would like to enquire about an event or surprise in Osogbo.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-stone-200 bg-[#FAF9F6] px-3 text-xs font-semibold text-[#141824]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#5B21B6]" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={`tel:${BUSINESS_INFO.primaryPhoneE164}`}
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-stone-200 bg-[#FAF9F6] px-3 font-mono text-xs font-semibold text-[#141824]"
              >
                <Phone className="h-3.5 w-3.5 text-[#5B21B6]" aria-hidden="true" />
                Call Studio
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
