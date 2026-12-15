import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/amirMedsContent';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div data-anim="section-head" className="text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[1px] w-7 bg-[#C9A84C]" aria-hidden="true" />
            <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#078B45] uppercase">
              Frequently Asked Questions
            </span>
            <span className="h-[1px] w-7 bg-[#C9A84C]" aria-hidden="true" />
          </div>
          <h2 className="headline-balance font-display text-3xl font-extrabold tracking-tight text-[#073763] sm:text-4xl">
            Clear Answers About Our Pharmacy Care.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#354052]">
            Everything you need to know about sharing prescriptions, daily pill box
            organization, and delivery across Rawalpindi and Islamabad.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#073763]/10 rounded-2xl border border-[#073763]/12 bg-[#F8FAF9]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id} className="px-5 py-2 sm:px-7">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-3 text-left font-display text-base font-bold text-[#073763] transition-colors hover:text-[#078B45] sm:text-lg cursor-pointer"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="tabular-nums text-xs font-semibold text-[#078B45]">
                        0{idx + 1}.
                      </span>
                      <span>{item.question}</span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#078B45] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-5 pl-8 text-sm leading-relaxed text-[#354052] sm:text-base"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
