import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  PackageCheck,
  Upload,
} from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/amirMedsContent';

interface HowItWorksProps {
  onStartOrder: () => void;
}

const STEP_ICONS = {
  upload: Upload,
  checkCircle: CheckCircle2,
  packageCheck: PackageCheck,
  mapPin: MapPin,
} as const;

export function HowItWorks({ onStartOrder }: HowItWorksProps) {
  return (
    <section
      id="how-it-works"
      className="relative bg-gradient-to-b from-[#F8FAF9] to-[#E8F5ED]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-anim="section-head" className="mx-auto max-w-2xl text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[1px] w-7 bg-[#C9A84C]" aria-hidden="true" />
            <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#078B45] uppercase">
              How It Works
            </span>
            <span className="h-[1px] w-7 bg-[#C9A84C]" aria-hidden="true" />
          </div>
          <h2 className="headline-balance font-display text-3xl font-extrabold tracking-tight text-[#073763] sm:text-4xl">
            Getting Your Medicines Is Simple.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#354052]">
            Four clear steps from sharing your prescription to receiving your prepared
            order at your doorstep.
          </p>
        </div>

        <div className="relative mt-14">
          {/* Connecting emerald line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 right-[12%] left-[12%] hidden h-0.5 bg-gradient-to-r from-[#078B45]/25 via-[#078B45] to-[#078B45]/25 lg:block"
          />

          <div
            data-anim="stagger-group"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {HOW_IT_WORKS_STEPS.map((step) => {
              const Icon = STEP_ICONS[step.iconName];
              return (
                <div
                  key={step.number}
                  data-anim="stagger-item"
                  className="group relative flex flex-col items-start rounded-2xl border border-[#073763]/10 bg-white p-6 transition-all duration-200 hover:-translate-y-1.5 hover:border-[#078B45]/45 hover:shadow-[0_16px_34px_-14px_rgba(7,139,69,0.2)] lg:items-center lg:text-center"
                >
                  <div className="relative z-10 flex items-center gap-3 lg:flex-col">
                    <div className="tabular-nums flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#078B45] bg-white font-display text-base font-extrabold text-[#073763] shadow-xs transition-colors duration-200 group-hover:bg-[#078B45] group-hover:text-white">
                      {step.number}
                    </div>
                  </div>

                  <div className="mt-5 flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F5ED] text-[#078B45]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[#073763]">
                    {step.number}. {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#354052]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={onStartOrder}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#078B45] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#046A38] hover:shadow-md active:scale-[0.99] whitespace-nowrap cursor-pointer"
          >
            <span>Start Your Order</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
