import {useState} from 'react';
import {Menu, X} from 'lucide-react';

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  {label: 'Packages', href: '#packages'},
  {label: 'Builder', href: '#builder'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Booking', href: '#booking'},
];

export function Header({onBookClick}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[#141824] whitespace-nowrap shrink-0"
        >
          EnchantedSurprises
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 transition-colors hover:text-[#5B21B6] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookClick();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#5B21B6] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#4C1D95] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book a Surprise
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-stone-200 text-[#141824] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#141824] hover:bg-stone-100"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#5B21B6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#4C1D95] cursor-pointer"
            >
              Book a Surprise
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
