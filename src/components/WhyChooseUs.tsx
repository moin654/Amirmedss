import { CalendarCheck2, FileCheck2, ShieldCheck, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/amirMedsContent';

const WHY_ICONS = {
  fileCheck: FileCheck2,
  calendarCheck: CalendarCheck2,
  sparkles: Sparkles,
  shieldCheck: ShieldCheck,
} as const;

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-anim="section-head" className="mx-auto max-w-2xl text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[1px] w-7 bg-[#C9A84C]" aria-hidden="true" />
            <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#078B45] uppercase">
              Why Choose AmirMeds
            </span>
            <span className="h-[1px] w-7 bg-[#C9A84C]" aria-hidden="true" />
          </div>
          <h2 className="headline-balance font-display text-3xl font-extrabold tracking-tight text-[#073763] sm:text-4xl">
            Care That Makes a Difference.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#354052]">
            Built around clear communication, thoughtful medication organization, and
            dependable pharmacy coordination.
          </p>
        </div>

        <div
          data-anim="stagger-group"
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = WHY_ICONS[item.iconName];
            return (
              <div
                key={item.title}
                data-anim="stagger-item"
                className="group rounded-2xl border border-[#073763]/10 bg-[#F8FAF9] p-6 transition-all duration-200 hover:-translate-y-1.5 hover:border-[#078B45]/45 hover:bg-white hover:shadow-[0_16px_34px_-14px_rgba(7,139,69,0.2)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#073763] text-white transition-colors duration-200 group-hover:bg-[#078B45]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-[#073763]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#354052]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
