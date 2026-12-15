import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { resolveAssetPath } from '../utils/assetUrl';

interface NavbarProps {
  onOrderClick: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Our Services' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar({ onOrderClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollOffset = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_LINKS[i].id);
        if (section && section.offsetTop <= scrollOffset) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      data-anim="nav-bar"
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-[#078B45]/20 shadow-xs'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[74px] lg:gap-8 lg:px-8">
        {/* Zone 1: Official AmirMeds logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#078B45]"
          aria-label="AmirMeds Home"
        >
          <img
            src={resolveAssetPath('assets/aistudio/image_1a43a17a.png')}
            alt="AmirMeds official logo"
            className="h-11 w-11 rounded-full object-contain bg-white shadow-xs sm:h-12 sm:w-12"
            width={48}
            height={48}
          />
          <span className="font-display text-lg font-extrabold tracking-tight text-[#073763] sm:text-xl">
            Amir<span className="text-[#078B45]">Meds</span>
          </span>
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#078B45] ${
                  isActive
                    ? 'text-[#078B45] font-semibold'
                    : 'text-[#354052] hover:text-[#073763]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-[#078B45] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOrderClick();
            }}
            className="hidden sm:inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#078B45] px-5 py-2 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#046A38] hover:shadow-md active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Order Medicines
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#073763]/15 bg-white text-[#073763] transition-colors hover:bg-[#E8F5ED] lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#078B45]/15 bg-white/98 backdrop-blur-md shadow-lg lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E8F5ED] text-[#046A38] font-semibold'
                      : 'text-[#354052] hover:bg-[#F8FAF9] hover:text-[#073763]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#078B45]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
            <div className="mt-3 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOrderClick();
                }}
                className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#078B45] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#046A38] cursor-pointer"
              >
                Order Medicines
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
