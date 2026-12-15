import { useState } from 'react';
import { ArrowRight, CheckCircle2, FileText, PackageCheck, Truck } from 'lucide-react';
import { resolveAssetPath } from '../utils/assetUrl';

interface HeroProps {
  onOrderClick: () => void;
  onExploreServices: () => void;
}

const ILLUSTRATIVE_CARDS = [
  {
    id: 'rx-received',
    title: 'Prescription Received',
    subtitle: 'Confidential review & item check',
    icon: FileText,
  },
  {
    id: 'med-order',
    title: 'Medicine Order',
    subtitle: 'Prepared per supplied prescription',
    icon: PackageCheck,
  },
  {
    id: 'delivery-updates',
    title: 'Delivery Updates',
    subtitle: 'Rawalpindi & Islamabad dispatch',
    icon: Truck,
  },
] as const;

export function Hero({ onOrderClick, onExploreServices }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Proposition */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div data-anim="hero-kicker" className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C9A84C]" aria-hidden="true" />
              <p className="font-display text-xs font-semibold tracking-[0.18em] text-[#078B45] uppercase">
                YOUR HEALTH, OUR PRIORITY
              </p>
            </div>

            <h1
              data-anim="hero-title"
              className="headline-balance font-display text-[clamp(2.15rem,4vw,3.55rem)] leading-[1.12] font-extrabold tracking-tight text-[#073763]"
            >
              Healthcare Made Simpler.{' '}
              <span className="font-editorial font-semibold italic text-[#078B45]">
                Medicines Delivered
              </span>{' '}
              With Care.
            </h1>

            <p
              data-anim="hero-desc"
              className="mt-5 max-w-xl text-base leading-relaxed text-[#354052] sm:text-lg"
            >
              Your health deserves attention, convenience and care. AmirMeds makes
              accessing your medicines easier with prescription sharing and
              convenient medicine delivery.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                data-anim="hero-cta"
                onClick={onOrderClick}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#078B45] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#046A38] hover:shadow-md active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Order Your Medicines</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                data-anim="hero-cta"
                onClick={onExploreServices}
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#073763]/20 bg-white px-6 py-3 text-sm font-semibold text-[#073763] transition-all duration-200 hover:border-[#078B45] hover:bg-[#E8F5ED]/60 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Our Services
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[#073763]/10 pt-5 text-xs text-[#354052]/85 sm:text-sm">
              <span className="whitespace-nowrap">Online Pharmacy</span>
              <span className="text-[#C9A84C]" aria-hidden="true">
                ·
              </span>
              <span className="whitespace-nowrap">Prescription Sharing</span>
              <span className="text-[#C9A84C]" aria-hidden="true">
                ·
              </span>
              <span className="whitespace-nowrap">Rawalpindi &amp; Islamabad</span>
            </div>
          </div>

          {/* Right Column: Healthcare Lifestyle Imagery + Illustrative Cards */}
          <div className="relative flex flex-col justify-center lg:col-span-6">
            <div
              data-anim="hero-media"
              className="relative overflow-hidden rounded-2xl border border-[#073763]/10 bg-white shadow-lg"
            >
              {!imgError ? (
                <img
                  src={resolveAssetPath('src/assets/images/hero_pharmacy_delivery_1797304630375.jpg')}
                  alt="Pharmacist carefully preparing an insulated emerald and white medicine delivery package"
                  className="aspect-[4/3] w-full object-cover object-center lg:min-h-[440px]"
                  loading="eager"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#E8F5ED] via-white to-[#073763]/10 p-8 text-center lg:min-h-[440px]">
                  <PackageCheck className="mb-3 h-12 w-12 text-[#078B45]" />
                  <p className="font-display text-lg font-bold text-[#073763]">
                    AmirMeds Pharmacy Care
                  </p>
                  <p className="mt-1 text-sm text-[#354052]">
                    Prescription review, daily pill organization, and home delivery
                  </p>
                </div>
              )}

              {/* Subtle bottom gradient scrim for legible illustrative bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#073763]/65 via-[#073763]/20 to-transparent"
              />
              <div className="absolute right-4 bottom-3.5 left-4 flex items-center justify-between text-xs text-white/95">
                <span className="font-medium">Pharmacy Care &amp; Sealed Delivery</span>
                <span className="text-white/80">Illustrative Workflow Preview</span>
              </div>
            </div>

            {/* Clearly marked Illustrative Interface Cards */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {ILLUSTRATIVE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.id}
                    data-anim="hero-card"
                    className="flex items-start gap-2.5 rounded-xl border border-[#073763]/10 bg-white/95 p-3.5 shadow-xs backdrop-blur-sm transition-transform duration-200 hover:-translate-y-1 hover:border-[#078B45]/40"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8F5ED] text-[#078B45]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-1">
                        <p className="font-display text-xs leading-tight font-bold text-[#073763]">
                          {card.title}
                        </p>
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#078B45]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-[#354052]/80">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-2 text-right text-[11px] text-[#354052]/70">
              * Illustrative workflow cards shown to demonstrate order stages.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
