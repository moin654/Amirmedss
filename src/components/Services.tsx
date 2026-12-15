import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  FileText,
  LayoutGrid,
  Store,
  Truck,
  X,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/amirMedsContent';
import type { ServiceType } from '../lib/validation';

interface ServicesProps {
  onSelectService: (serviceType: ServiceType) => void;
}

const SERVICE_ICONS = {
  store: Store,
  fileText: FileText,
  layoutGrid: LayoutGrid,
  truck: Truck,
} as const;

export function Services({ onSelectService }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedService(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedService]);

  return (
    <section
      id="services"
      className="relative bg-gradient-to-b from-[#F8FAF9] via-[#E8F5ED]/45 to-[#F8FAF9] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-anim="section-head" className="mx-auto max-w-2xl text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[1px] w-7 bg-[#C9A84C]" aria-hidden="true" />
            <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#078B45] uppercase">
              Our Services
            </span>
            <span className="h-[1px] w-7 bg-[#C9A84C]" aria-hidden="true" />
          </div>
          <h2 className="headline-balance font-display text-3xl font-extrabold tracking-tight text-[#073763] sm:text-4xl">
            Healthcare Services Designed Around You.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#354052]">
            Practical, attentive support for ordering medicines, sharing prescriptions,
            organizing daily doses, and arranging dependable local delivery.
          </p>
        </div>

        <div
          data-anim="stagger-group"
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <article
                key={service.id}
                data-anim="stagger-item"
                className="group flex flex-col justify-between rounded-2xl border border-[#073763]/10 bg-white p-6 transition-all duration-200 hover:-translate-y-1.5 hover:border-[#078B45]/50 hover:shadow-[0_18px_36px_-14px_rgba(7,139,69,0.22)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F5ED] text-[#078B45] transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="tabular-nums font-display text-xs font-bold tracking-wider text-[#073763]/45">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-[#073763]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#354052]">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    aria-label={`Learn more about ${service.title}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#078B45] transition-colors hover:text-[#046A38] cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Service Details Dialog */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#073763]/45 p-4 backdrop-blur-xs"
          onClick={() => setSelectedService(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            className="w-full max-w-lg rounded-2xl border border-[#073763]/15 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="tabular-nums font-display text-xs font-semibold tracking-wider text-[#078B45] uppercase">
                  Service {selectedService.number}
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-1 font-display text-2xl font-extrabold text-[#073763]"
                >
                  {selectedService.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#354052] transition-colors hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#354052] sm:text-base">
              {selectedService.details}
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
              {selectedService.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#354052]">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#078B45]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-[#354052] transition-colors hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = selectedService.requestServiceType;
                  setSelectedService(null);
                  onSelectService(target);
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#078B45] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#046A38] cursor-pointer"
              >
                <span>Request This Service</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
