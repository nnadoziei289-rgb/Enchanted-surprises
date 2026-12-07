import {useState} from 'react';
import {ArrowRight, Check, ChevronDown, ChevronUp} from 'lucide-react';
import {
  EVENT_PACKAGES,
  type EventPackage,
  type OccasionCategory,
} from '../enchantedData';
import {ResilientImage} from './ResilientImage';

interface PackagesSectionProps {
  selectedPackageId: string;
  onSelectPackage: (pkg: EventPackage) => void;
}

const FILTER_OPTIONS: {id: OccasionCategory; label: string}[] = [
  {id: 'all', label: 'All Packages'},
  {id: 'birthdays', label: 'Birthdays'},
  {id: 'romance', label: 'Romance & Proposals'},
  {id: 'hampers', label: 'Gift Hampers'},
  {id: 'backdrops', label: 'Event Backdrops'},
];

export function PackagesSection({
  selectedPackageId,
  onSelectPackage,
}: PackagesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<OccasionCategory>('all');
  const [expandedId, setExpandedId] = useState<string>(EVENT_PACKAGES[0].id);

  const visiblePackages =
    activeFilter === 'all'
      ? EVENT_PACKAGES
      : EVENT_PACKAGES.filter((pkg) => pkg.category === activeFilter);

  return (
    <section
      id="packages"
      className="border-t border-stone-200 bg-[#FAF9F6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-[#5B21B6]" aria-hidden="true" />
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#5B21B6]">
              Curated Event Packages
            </p>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#141824] sm:text-4xl">
            Tailored celebrations without guesswork
          </h2>
          <p className="mt-3 text-base leading-relaxed text-stone-600">
            Select a foundational setup below to customise add-ons or carry it directly
            into your booking enquiry. Exact Naira quotes are confirmed promptly based on
            your Osogbo venue, guest count, and preferred inclusions.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter event packages by occasion"
          className="no-scrollbar mt-8 flex items-center gap-6 overflow-x-auto border-b border-stone-300/80"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveFilter(option.id)}
                className={`-mb-px min-h-[44px] border-b-2 pb-3 pt-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-[#5B21B6] text-[#141824]'
                    : 'border-transparent text-stone-500 hover:text-[#141824]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="divide-y divide-stone-300/80 border-b border-stone-300/80">
          {visiblePackages.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;
            const isExpanded = expandedId === pkg.id;

            return (
              <article
                key={pkg.id}
                className={`py-8 transition-colors duration-150 sm:py-10 ${
                  isSelected
                    ? '-mx-4 bg-white px-4 sm:-mx-6 sm:px-6'
                    : ''
                }`}
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
                  <div className="lg:col-span-4">
                    <div className="overflow-hidden rounded-sm bg-stone-200">
                      <ResilientImage
                        src={pkg.image}
                        alt={pkg.imageAlt}
                        aspectClassName="aspect-[4/3] sm:aspect-[5/4] lg:aspect-square"
                        className={`aspect-[4/3] w-full object-cover sm:aspect-[5/4] lg:aspect-square ${
                          pkg.imagePosition === 'top' ? 'object-top' : 'object-center'
                        }`}
                        fallbackTitle={pkg.name}
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.08em] text-stone-500">
                        <span className="font-semibold tabular-nums text-[#5B21B6]">
                          {pkg.index}
                        </span>
                        <span aria-hidden="true">/</span>
                        <span>{pkg.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{pkg.leadTime}</span>
                      </div>

                      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#9A3412]">
                        {pkg.pricingNote}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#141824] sm:text-[28px]">
                      {pkg.name}
                    </h3>

                    <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
                      {pkg.tagline}
                    </p>

                    <p className="mt-2.5 text-xs font-medium text-stone-500">
                      Scope: {pkg.suitability}
                    </p>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                      <button
                        type="button"
                        onClick={() => onSelectPackage(pkg)}
                        className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors duration-150 sm:w-auto whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#141824] text-white'
                            : 'bg-[#5B21B6] text-white hover:bg-[#4C1D95]'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            Selected — Customise Scope
                          </>
                        ) : (
                          <>
                            Select Package
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedId((prev) => (prev === pkg.id ? '' : pkg.id))
                        }
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 text-sm font-semibold text-[#141824] underline decoration-stone-300 underline-offset-4 transition-colors hover:text-[#5B21B6] hover:decoration-[#5B21B6] sm:justify-start whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isExpanded ? (
                          <>
                            Hide Inclusions
                            <ChevronUp className="h-4 w-4" aria-hidden="true" />
                          </>
                        ) : (
                          <>
                            View Inclusions ({pkg.inclusions.length})
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="mt-6 border-t border-stone-200 pt-5">
                        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-stone-500">
                          Recommended for: {pkg.recommendedFor}
                        </p>
                        <ul className="mt-3.5 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                          {pkg.inclusions.map((line) => (
                            <li
                              key={line}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-700"
                            >
                              <Check
                                className="mt-1 h-3.5 w-3.5 shrink-0 text-[#5B21B6]"
                                aria-hidden="true"
                              />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
