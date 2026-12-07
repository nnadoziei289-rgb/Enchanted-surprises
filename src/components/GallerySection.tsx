import {useEffect, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  X,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  type GalleryItem,
  type OccasionCategory,
} from '../enchantedData';
import {ResilientImage} from './ResilientImage';

interface GallerySectionProps {
  onEnquireStyle: (item: GalleryItem) => void;
}

const GALLERY_FILTERS: {id: OccasionCategory; label: string}[] = [
  {id: 'all', label: 'All Setups'},
  {id: 'birthdays', label: 'Birthdays'},
  {id: 'romance', label: 'Romance & Proposals'},
  {id: 'hampers', label: 'Gift Hampers'},
  {id: 'backdrops', label: 'Backdrops'},
];

export function GallerySection({onEnquireStyle}: GallerySectionProps) {
  const [filter, setFilter] = useState<OccasionCategory>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % visibleItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, visibleItems.length]);

  const handleFilterChange = (nextFilter: OccasionCategory) => {
    setFilter(nextFilter);
    setActiveIndex(null);
  };

  return (
    <section id="gallery" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-[#5B21B6]" aria-hidden="true" />
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5B21B6]">
              Celebration Gallery &amp; Style Portfolio
            </p>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#141824] sm:text-4xl">
            Real setups &amp; curated styling inspiration
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
            Browse real birthday room surprises, Naira money boxes, and bouquets
            alongside curated tablescape and buffet styling inspiration. Select any frame
            to inspect details or request a similar look.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter gallery by occasion"
          className="no-scrollbar mt-8 flex items-center gap-6 overflow-x-auto border-b border-stone-200"
        >
          {GALLERY_FILTERS.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => handleFilterChange(tab.id)}
                className={`-mb-px min-h-[44px] border-b-2 pb-3 pt-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-[#141824] text-[#141824]'
                    : 'border-transparent text-stone-500 hover:text-[#141824]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
          {visibleItems.map((item, idx) => (
            <article key={item.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Open full preview for ${item.title}`}
                className="relative w-full overflow-hidden rounded-sm bg-stone-100 text-left cursor-pointer"
              >
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  aspectClassName="aspect-[4/5]"
                  className={`aspect-[4/5] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
                    item.imagePosition === 'top' ? 'object-top' : 'object-center'
                  }`}
                  fallbackTitle={item.title}
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-sm bg-[#141824]/80 text-white transition-colors group-hover:bg-[#5B21B6]"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between pt-4">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.06em] text-stone-500">
                    <span className="font-semibold text-[#5B21B6]">
                      {item.categoryLabel}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>{item.sourceLabel}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-[#141824]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-stone-200 pt-3">
                  <span className="text-xs text-stone-500">{item.palette}</span>
                  <button
                    type="button"
                    onClick={() => onEnquireStyle(item)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B21B6] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Book Similar Style
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-md bg-white shadow-2xl"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-stone-200 px-4 py-3 sm:px-5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-stone-500">
                <span className="font-semibold text-[#5B21B6]">
                  {activeItem.categoryLabel}
                </span>
                <span aria-hidden="true">/</span>
                <span className="hidden sm:inline">{activeItem.palette}</span>
                <span aria-hidden="true" className="hidden sm:inline">
                  /
                </span>
                <span className="tabular-nums text-[#141824]">
                  {activeIndex + 1} of {visibleItems.length}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setActiveIndex(null)}
                className="flex h-10 w-10 items-center justify-center rounded-md text-stone-600 hover:bg-stone-100 hover:text-[#141824] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-hidden bg-[#141824]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.imageAlt}
                aspectClassName="aspect-[16/10]"
                className="h-full max-h-[56vh] w-full object-contain"
                fallbackTitle={activeItem.title}
              />
            </div>

            <div className="flex shrink-0 flex-col gap-4 border-t border-stone-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <h3 className="font-display text-lg font-bold text-[#141824] sm:text-xl">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-stone-600 sm:text-sm">
                  {activeItem.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous setup"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + visibleItems.length) % visibleItems.length
                    )
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-stone-200 text-[#141824] hover:bg-stone-100 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next setup"
                  onClick={() => setActiveIndex((activeIndex + 1) % visibleItems.length)}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-stone-200 text-[#141824] hover:bg-stone-100 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onEnquireStyle(activeItem);
                    setActiveIndex(null);
                  }}
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-md bg-[#5B21B6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4C1D95] sm:flex-initial whitespace-nowrap cursor-pointer"
                >
                  Enquire About This Style
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
