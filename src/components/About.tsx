import { useState } from 'react';
import { Clock, HeartHandshake, Layers, MapPin, ShieldCheck } from 'lucide-react';
import { resolveAssetPath } from '../utils/assetUrl';

const ABOUT_FEATURES = [
  {
    title: 'Healthcare Convenience.',
    description:
      'Skip repeated trips and queues by sharing your prescription and coordinating your order online.',
    icon: Clock,
  },
  {
    title: 'Organized Medicine Support.',
    description:
      'Optional daily pill box sorting prepared strictly in line with your supplied prescription.',
    icon: Layers,
  },
  {
    title: 'Customer-Focused Service.',
    description:
      'Attentive, human communication to confirm every medicine requirement clearly before preparation.',
    icon: HeartHandshake,
  },
  {
    title: 'Convenient Delivery.',
    description:
      'Carefully sealed medicine parcels delivered within our supported Rawalpindi and Islamabad areas.',
    icon: MapPin,
  },
] as const;

export function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Pharmacy Imagery */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <div
              data-anim="media-reveal"
              className="relative overflow-hidden rounded-2xl border border-[#073763]/10 bg-[#F8FAF9] shadow-md"
            >
              {!imgError ? (
                <img
                  src={resolveAssetPath('src/assets/images/about_pharmacy_care_1797304629623.jpg')}
                  alt="Pharmacist carefully reviewing a printed prescription and organizing medicine boxes at AmirMeds"
                  className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-[490px]"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#E8F5ED] to-white p-8 text-center lg:h-[490px]">
                  <ShieldCheck className="mb-3 h-12 w-12 text-[#078B45]" />
                  <p className="font-display text-lg font-bold text-[#073763]">
                    Dedicated Pharmacy Support
                  </p>
                  <p className="mt-1 max-w-xs text-sm text-[#354052]">
                    Careful prescription coordination and organized medication delivery
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#073763]/60 to-transparent"
              />
              <div className="absolute right-5 bottom-4 left-5 flex items-center justify-between text-xs font-medium text-white">
                <span>AmirMeds Care Standard</span>
                <span className="text-[#E8F5ED]">Rawalpindi &amp; Islamabad</span>
              </div>
            </div>
          </div>

          {/* Right: Story + 4 Feature Cards */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div data-anim="section-head">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#C9A84C]" aria-hidden="true" />
                <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#078B45] uppercase">
                  About AmirMeds
                </span>
              </div>
              <h2 className="headline-balance font-display text-3xl font-extrabold tracking-tight text-[#073763] sm:text-4xl">
                A Better Way to Manage Your Medicines.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#354052]">
                At AmirMeds, we believe that accessing medicines should be simple and
                convenient. Our goal is to make pharmacy services easier through
                prescription sharing, organized medication support and convenient
                delivery.
              </p>
            </div>

            <div
              data-anim="stagger-group"
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {ABOUT_FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    data-anim="stagger-item"
                    className="group rounded-xl border border-[#073763]/10 bg-[#F8FAF9] p-5 transition-all duration-200 hover:-translate-y-1.5 hover:border-[#078B45]/45 hover:bg-white hover:shadow-[0_14px_30px_-12px_rgba(7,139,69,0.2)]"
                  >
                    <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F5ED] text-[#078B45] transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#073763]">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#354052]">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
