import { useState } from 'react';
import { ArrowRight, CalendarDays, Info, Pill } from 'lucide-react';
import { TIME_WINDOWS, WEEK_DAYS, type TimeWindow } from '../data/amirMedsContent';
import { resolveAssetPath } from '../utils/assetUrl';

interface MedicationOrganizationProps {
  onGetStarted: () => void;
}

const ORG_STEPS = [
  {
    number: '01',
    title: 'Share Your Prescription.',
    description:
      'Provide a clear copy of the prescribed medication schedule for yourself or an elderly family member.',
  },
  {
    number: '02',
    title: 'Organized With Care.',
    description:
      'Medicines are sorted into 21 labeled weekly compartments strictly following the supplied prescription.',
  },
  {
    number: '03',
    title: 'Convenient Delivery.',
    description:
      'Delivered securely to your home in Rawalpindi or Islamabad, ready for simple day-by-day use.',
  },
] as const;

export function MedicationOrganization({ onGetStarted }: MedicationOrganizationProps) {
  const [imgError, setImgError] = useState(false);
  const [activeTimeId, setActiveTimeId] = useState<TimeWindow['id']>('morning');
  const [selectedDay, setSelectedDay] = useState<string>('Mon');

  const activeWindow =
    TIME_WINDOWS.find((item) => item.id === activeTimeId) ?? TIME_WINDOWS[0];

  return (
    <section
      id="medication-organization"
      className="relative bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Explanation + 3 Steps + CTA */}
          <div className="lg:col-span-6">
            <div data-anim="section-head">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#C9A84C]" aria-hidden="true" />
                <p className="font-display text-xs font-semibold tracking-[0.16em] text-[#078B45] uppercase">
                  A LITTLE EXTRA CARE
                </p>
              </div>
              <h2 className="headline-balance font-display text-3xl font-extrabold tracking-tight text-[#073763] sm:text-4xl">
                Never Feel Overwhelmed Managing Your Medicines.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#354052]">
                Keeping track of multiple daily tablets can be exhausting—especially for
                elderly parents and loved ones managing chronic routines. AmirMeds
                organizes your weekly supply into clear daily compartments so every
                dose is easy to identify at a glance.
              </p>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#073763]/12 bg-[#E8F5ED]/60 p-4 text-xs leading-relaxed text-[#073763] sm:text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#078B45]" aria-hidden="true" />
              <p>
                All daily pill box organization strictly follows the customer’s supplied
                prescription and appropriate professional guidance. AmirMeds never
                independently determines dosages or alters a prescription.
              </p>
            </div>

            <div data-anim="stagger-group" className="mt-8 space-y-5">
              {ORG_STEPS.map((step) => (
                <div
                  key={step.number}
                  data-anim="stagger-item"
                  className="flex items-start gap-4 rounded-xl border border-[#073763]/10 bg-[#F8FAF9] p-4 transition-all duration-200 hover:border-[#078B45]/40 hover:bg-white"
                >
                  <span className="tabular-nums flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#073763] font-display text-sm font-bold text-white">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#073763]">
                      {step.number} — {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#354052]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onGetStarted}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#078B45] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#046A38] hover:shadow-md active:scale-[0.99] whitespace-nowrap cursor-pointer"
              >
                <span>Get Started Today</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right: Realistic 21-Compartment Pill Organizer Visual + Interactive Planner */}
          <div className="space-y-6 lg:col-span-6">
            <div
              data-anim="media-reveal"
              className="overflow-hidden rounded-2xl border border-[#073763]/10 bg-[#F8FAF9] shadow-md"
            >
              {!imgError ? (
                <img
                  src={resolveAssetPath('src/assets/images/weekly_pill_organizer_1797304629482.jpg')}
                  alt="21-compartment weekly pill organizer arranged across seven days and three daily dose rows"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#E8F5ED] to-white p-8 text-center">
                  <CalendarDays className="mb-3 h-12 w-12 text-[#078B45]" />
                  <p className="font-display text-lg font-bold text-[#073763]">
                    21-Compartment Weekly Pill Organizer
                  </p>
                  <p className="mt-1 text-sm text-[#354052]">
                    7 Days × 3 Daily Compartments (Morning, Afternoon, Evening)
                  </p>
                </div>
              )}
            </div>

            {/* Interactive 21-Compartment Weekly Matrix Preview */}
            <div className="rounded-2xl border border-[#073763]/12 bg-[#F8FAF9] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-bold text-[#073763]">
                    21-Compartment Weekly Organizer Layout
                  </h3>
                  <p className="text-xs text-[#354052]">
                    Inspect any day or daily slot to see how weekly doses are separated
                  </p>
                </div>
                <div
                  role="tablist"
                  aria-label="Daily medication time slots"
                  className="inline-flex rounded-lg border border-[#073763]/10 bg-white p-1"
                >
                  {TIME_WINDOWS.map((win) => {
                    const active = win.id === activeTimeId;
                    return (
                      <button
                        key={win.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTimeId(win.id)}
                        className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-[#078B45] text-white'
                            : 'text-[#354052] hover:text-[#073763]'
                        }`}
                      >
                        {win.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 7-day x 3-time visual grid (21 compartments) */}
              <div className="mt-4 overflow-x-auto pb-1">
                <div className="grid min-w-[420px] grid-cols-7 gap-2">
                  {WEEK_DAYS.map((d) => {
                    const isDaySelected = selectedDay === d.short;
                    return (
                      <button
                        key={d.short}
                        type="button"
                        onClick={() => setSelectedDay(d.short)}
                        aria-pressed={isDaySelected}
                        className={`flex flex-col items-center rounded-xl border p-2.5 text-center transition-all cursor-pointer ${
                          isDaySelected
                            ? 'border-[#078B45] bg-white shadow-xs'
                            : 'border-[#073763]/10 bg-white/75 hover:border-[#078B45]/40'
                        }`}
                      >
                        <span className="font-display text-xs font-bold text-[#073763]">
                          {d.short}
                        </span>
                        <div className="mt-2 flex w-full flex-col gap-1.5">
                          {TIME_WINDOWS.map((slot) => {
                            const highlighted =
                              slot.id === activeTimeId && isDaySelected;
                            const rowActive = slot.id === activeTimeId;
                            return (
                              <span
                                key={slot.id}
                                className={`flex h-7 items-center justify-center rounded-md border text-[10px] font-semibold transition-colors ${
                                  highlighted
                                    ? 'border-[#078B45] bg-[#078B45] text-white'
                                    : rowActive
                                      ? 'border-[#078B45]/40 bg-[#E8F5ED] text-[#046A38]'
                                      : 'border-slate-200 bg-slate-50 text-slate-500'
                                }`}
                              >
                                {slot.label.slice(0, 3)}
                              </span>
                            );
                          })}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#078B45]/20 bg-white p-3.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8F5ED] text-[#078B45]">
                  <Pill className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="text-xs leading-relaxed text-[#354052]">
                  <p className="font-display font-bold text-[#073763]">
                    {WEEK_DAYS.find((d) => d.short === selectedDay)?.day} ·{' '}
                    {activeWindow.label} Compartment ({activeWindow.exampleTiming})
                  </p>
                  <p className="mt-0.5">{activeWindow.guidanceNote}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
