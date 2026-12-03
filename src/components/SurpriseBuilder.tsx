import {Check, MessageCircle, ArrowDown} from 'lucide-react';
import {
  EVENT_PACKAGES,
  SURPRISE_ADDONS,
  buildWhatsAppUrl,
  type EventPackage,
} from '../data/enchantedData';

interface SurpriseBuilderProps {
  selectedPackage: EventPackage;
  selectedAddonIds: string[];
  onChangePackage: (pkg: EventPackage) => void;
  onToggleAddon: (addonId: string) => void;
  onApplyToBooking: () => void;
}

export function SurpriseBuilder({
  selectedPackage,
  selectedAddonIds,
  onChangePackage,
  onToggleAddon,
  onApplyToBooking,
}: SurpriseBuilderProps) {
  const activeAddons = SURPRISE_ADDONS.filter((addon) =>
    selectedAddonIds.includes(addon.id)
  );

  const whatsappSummary = [
    'Hello EnchantedSurprises! I built a custom surprise scope on your website and would love a quote:',
    `Base Package: ${selectedPackage.name}`,
    `Selected Add-ons (${activeAddons.length}): ${
      activeAddons.length > 0
        ? activeAddons.map((item) => item.name).join(', ')
        : 'Base setup only'
    }`,
    'Location: Osogbo / Osun State',
  ].join('\n');

  return (
    <section id="builder" className="bg-[#141824] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#FBBF24]">
              Interactive Surprise Scope Builder
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Customise your surprise elements before you enquire
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-300">
              Pair your base package with live Nigerian celebration touches — from a
              saxophonist or talking drummer to fresh rose-and-money bouquets.
            </p>

            <div className="mt-8">
              <p className="text-sm font-semibold text-stone-200">
                01. Choose Base Package
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {EVENT_PACKAGES.map((pkg) => {
                  const isActive = pkg.id === selectedPackage.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => onChangePackage(pkg)}
                      className={`flex min-h-[56px] items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'border-[#FBBF24] bg-white/10 text-white'
                          : 'border-white/15 bg-white/[0.03] text-stone-300 hover:border-white/30 hover:bg-white/[0.06]'
                      }`}
                    >
                      <span className="text-sm font-semibold">
                        <span className="mr-2 font-mono text-xs tabular-nums text-[#FBBF24]">
                          {pkg.index}
                        </span>
                        {pkg.name}
                      </span>
                      {isActive && (
                        <Check
                          className="h-4 w-4 shrink-0 text-[#FBBF24]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8">
              <p className="text-sm font-semibold text-stone-200">
                02. Toggle Celebration Add-ons
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SURPRISE_ADDONS.map((addon) => {
                  const isChecked = selectedAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      aria-pressed={isChecked}
                      onClick={() => onToggleAddon(addon.id)}
                      className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer ${
                        isChecked
                          ? 'border-[#FBBF24] bg-[#5B21B6]/30 text-white'
                          : 'border-white/15 bg-white/[0.03] text-stone-200 hover:border-white/30 hover:bg-white/[0.06]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs text-stone-400">
                          <span>{addon.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {addon.recommendedLeadTime} lead
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-white">
                          {addon.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-stone-300">
                          {addon.detail}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                          isChecked
                            ? 'border-[#FBBF24] bg-[#FBBF24] text-[#141824]'
                            : 'border-white/30 text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="rounded-2xl border border-white/15 bg-white/[0.05] p-6 sm:p-8 lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs font-semibold text-[#FBBF24]">
              Your Custom Scope Summary
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              {selectedPackage.name}
            </h3>
            <p className="mt-1 text-xs text-stone-300">
              {selectedPackage.suitability} · {selectedPackage.leadTime}
            </p>

            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="flex items-center justify-between text-xs font-medium text-stone-300">
                <span>Selected Add-ons</span>
                <span className="font-mono tabular-nums text-white">
                  {activeAddons.length} selected
                </span>
              </div>

              {activeAddons.length === 0 ? (
                <p className="mt-3 text-sm text-stone-400">
                  No add-ons selected yet. Choose any options on the left, or proceed with
                  the base package setup.
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {activeAddons.map((addon) => (
                    <li
                      key={addon.id}
                      className="flex items-center justify-between gap-2 text-sm text-stone-100"
                    >
                      <span>{addon.name}</span>
                      <button
                        type="button"
                        onClick={() => onToggleAddon(addon.id)}
                        className="text-xs text-stone-400 underline hover:text-white cursor-pointer"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-6 rounded-xl border border-white/10 bg-black/20 p-4 text-xs leading-relaxed text-stone-300">
              To prevent misleading estimates, exact Naira (`₦`) totals are confirmed
              after reviewing your Osogbo location, date, and cake or gift preferences.
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={onApplyToBooking}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-5 py-3 text-sm font-bold text-[#141824] transition-colors duration-150 hover:bg-[#FBBF24] whitespace-nowrap cursor-pointer"
              >
                Carry Scope to Booking Form
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={buildWhatsAppUrl(whatsappSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-transparent px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/10 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send Scope on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
