import { useEffect, useState } from 'react';
import { Instagram, MapPin, X } from 'lucide-react';
import { SERVICES } from '../data/amirMedsContent';
import { resolveAssetPath } from '../utils/assetUrl';

type LegalModalType = 'privacy' | 'terms' | null;

export function Footer() {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  useEffect(() => {
    if (!legalModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLegalModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalModal]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative bg-[#073763] text-white">
      <div className="h-1 w-full bg-gradient-to-r from-[#078B45] via-[#C9A84C] to-[#078B45]" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('home');
              }}
              className="inline-flex items-center gap-3"
            >
              <img
                src={resolveAssetPath('assets/aistudio/image_1a43a17a.png')}
                alt="AmirMeds official logo"
                className="h-14 w-14 rounded-full bg-white object-contain shadow-sm"
                width={56}
                height={56}
                loading="lazy"
              />
              <div>
                <p className="font-display text-xl font-extrabold tracking-tight text-white">
                  AmirMeds
                </p>
                <p className="text-xs font-medium text-[#E8F5ED]">
                  Your Health, Our Priority
                </p>
              </div>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              Online pharmacy support, confidential prescription sharing, 21-compartment
              daily pill box organization, and convenient medicine delivery designed
              around everyday care.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-wide text-white uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'services', label: 'Our Services' },
                { id: 'how-it-works', label: 'How It Works' },
                { id: 'faq', label: 'FAQ' },
                { id: 'contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="transition-colors hover:text-[#E8F5ED]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wide text-white uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('services');
                    }}
                    className="transition-colors hover:text-[#E8F5ED]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Service Areas */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wide text-white uppercase">
              Contact &amp; Coverage
            </h3>
            <div className="mt-4 space-y-3 text-sm text-white/85">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#078B45]"
                  aria-hidden="true"
                />
                <span>Rawalpindi &amp; Islamabad, Pakistan</span>
              </div>

              <div>
                <a
                  href="https://www.instagram.com/amirmeds20/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/90 transition-colors hover:text-[#E8F5ED]"
                >
                  <Instagram className="h-4 w-4 text-[#C9A84C]" aria-hidden="true" />
                  <span>instagram.com/amirmeds20</span>
                </a>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#078B45] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#046A38] cursor-pointer"
                >
                  Submit Prescription Request
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/75 sm:flex-row sm:items-center">
          <p className="font-display font-semibold text-white">
            AmirMeds — Your Trusted Pharmacy Partner.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="underline-offset-4 transition-colors hover:text-white hover:underline cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="underline-offset-4 transition-colors hover:text-white hover:underline cursor-pointer"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Privacy & Terms Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2850]/65 p-4 backdrop-blur-xs"
          onClick={() => setLegalModal(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 text-[#354052] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3
                id="legal-modal-title"
                className="font-display text-xl font-extrabold text-[#073763]"
              >
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal notice"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#354052] hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {legalModal === 'privacy' ? (
              <div className="mt-4 space-y-3 text-sm leading-relaxed">
                <p>
                  AmirMeds treats your contact information and prescription uploads with
                  strict confidentiality. Submitted files and order notes are used solely
                  to review medication requirements, verify availability, and coordinate
                  delivery within Rawalpindi and Islamabad.
                </p>
                <p>
                  Prescription files are validated for format integrity and size before
                  processing and are never published or shared for marketing purposes.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm leading-relaxed">
                <p>
                  AmirMeds provides pharmacy coordination, prescription sharing, daily
                  pill box organization, and delivery strictly in accordance with the
                  customer’s supplied prescription and applicable professional guidance.
                </p>
                <p>
                  AmirMeds does not prescribe medications, alter prescribed dosages, or
                  substitute clinical medical advice. Delivery coverage is currently
                  confirmed only for supported areas within Rawalpindi and Islamabad.
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#073763] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0B2850] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
