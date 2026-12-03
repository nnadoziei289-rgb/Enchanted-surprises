import {useState} from 'react';
import {ArrowRight, Check, ChevronDown, ChevronUp} from 'lucide-react';
import {
  EVENT_PACKAGES,
  type EventPackage,
  type OccasionCategory,
} from '../data/enchantedData';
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
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#5B21B6]">
              Curated Event Packages
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141824] sm:text-4xl">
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
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-stone-200 bg-white p-1.5"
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
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#5B21B6] text-white'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-[#141824]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">
          {visiblePackages.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;
            const isExpanded = expandedId === pkg.id;

            return (
              <article
                key={pkg.id}
                className={`p-6 sm:p-8 transition-colors duration-150 ${
                  isSelected ? 'bg-[#5B21B6]/[0.03]' : ''
                }`}
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-4">
                    <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
                      <ResilientImage
                        src={pkg.image}
                        alt={pkg.imageAlt}
                        aspectClassName="aspect-[4/3]"
                        className="aspect-[4/3] w-full object-cover"
                        fallbackTitle={pkg.name}
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-stone-500">
                      <span className="font-mono font-semibold tabular-nums text-[#5B21B6]">
                        {pkg.index}.
                      </span>
                      <span>{pkg.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pkg.suitability}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pkg.leadTime}</span>
                    </div>

                    <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-[#141824]">
                          {pkg.index}. {pkg.name}
                        </h3>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
                          {pkg.tagline}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#B45309] sm:text-right whitespace-nowrap shrink-0">
                        {pkg.pricingNote}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectPackage(pkg)}
                        className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#141824] text-white'
                            : 'bg-[#5B21B6] text-white hover:bg-[#4C1D95]'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            Selected — Enquire Now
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
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-[#141824] transition-colors duration-150 hover:bg-stone-50 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isExpanded ? (
                          <>
                            Hide Inclusions
                            <ChevronUp className="h-4 w-4" aria-hidden="true" />
                          </>
                        ) : (
                          <>
                            View Inclusions
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="mt-5 border-t border-stone-200 pt-5">
                        <p className="text-xs font-semibold text-stone-500">
                          Recommended for: {pkg.recommendedFor}
                        </p>
                        <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {pkg.inclusions.map((line) => (
                            <li
                              key={line}
                              className="flex items-start gap-2.5 text-sm text-stone-700"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#5B21B6]"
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
