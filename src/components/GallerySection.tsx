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
} from '../data/enchantedData';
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
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, visibleItems.length]);

  const handleFilterChange = (nextFilter: OccasionCategory) => {
    setFilter(nextFilter);
    setActiveIndex(null);
  };

  return (
    <section id="gallery" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#5B21B6]">
              Celebration Gallery & Visual Direction
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141824] sm:text-4xl">
              Explore styling concepts by occasion
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
              Click any setup to inspect styling details in full view or enquire about a
              similar colour palette.{' '}
              <span className="font-medium text-[#141824]">
                Note: Previews shown are illustrative styling references ready to be
                replaced with verified EnchantedSurprises client photos.
              </span>
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by occasion"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-stone-200 bg-[#FAF9F6] p-1.5"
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
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#141824] text-white'
                      : 'text-stone-600 hover:bg-white hover:text-[#141824]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => {
            const isHeroTile = filter === 'all' && idx === 0;
            return (
              <article
                key={item.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white ${
                  isHeroTile ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Open full preview for ${item.title}`}
                  className="relative w-full overflow-hidden bg-stone-100 text-left cursor-pointer"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    aspectClassName={isHeroTile ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                    className={`w-full object-cover transition-transform duration-200 group-hover:scale-[1.02] ${
                      isHeroTile ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                    fallbackTitle={item.title}
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-[#141824]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    Inspect Setup
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500">
                      <span className="font-semibold text-[#5B21B6]">
                        {item.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.palette}</span>
                      {item.isIllustrative && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Illustrative Preview</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-[#141824]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3.5">
                    <span className="text-xs text-stone-500">{item.setting}</span>
                    <button
                      type="button"
                      onClick={() => onEnquireStyle(item)}
                      className="text-xs font-semibold text-[#5B21B6] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Book Similar Style
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6"
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200 px-5 py-3.5">
              <div className="flex items-center gap-2 text-xs text-stone-500">
                <span className="font-semibold text-[#5B21B6]">
                  {activeItem.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeItem.palette}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {activeIndex + 1} / {visibleItems.length}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setActiveIndex(null)}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-stone-600 hover:bg-stone-100 hover:text-[#141824] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="bg-[#141824]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.imageAlt}
                aspectClassName="aspect-[16/10]"
                className="max-h-[60vh] w-full object-contain"
                fallbackTitle={activeItem.title}
              />
            </div>

            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-[#141824]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-stone-600">{activeItem.summary}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous setup"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + visibleItems.length) % visibleItems.length
                    )
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 text-[#141824] hover:bg-stone-100 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next setup"
                  onClick={() => setActiveIndex((activeIndex + 1) % visibleItems.length)}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 text-[#141824] hover:bg-stone-100 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onEnquireStyle(activeItem);
                    setActiveIndex(null);
                  }}
                  className="inline-flex min-h-[40px] items-center rounded-lg bg-[#5B21B6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4C1D95] whitespace-nowrap cursor-pointer"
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
