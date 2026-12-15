import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

declare global {
  interface Window {
    __amirMedsAnimationsInitialized?: boolean;
  }
}

let gsapRegistered = false;

export function registerGsapPlugins() {
  if (typeof window === 'undefined' || gsapRegistered) return;
  gsap.registerPlugin(ScrollTrigger);
  gsapRegistered = true;
}

export function initAmirMedsAnimations(): () => void {
  if (typeof window === 'undefined') return () => {};

  registerGsapPlugins();

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    return () => {};
  }

  let ctx: gsap.Context | null = null;
  let loadListenerAttached = false;

  const handleLoadAndFonts = () => {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    } else {
      ScrollTrigger.refresh();
    }
  };

  function initializeAnimations() {
    if (window.__amirMedsAnimationsInitialized) return;
    window.__amirMedsAnimationsInitialized = true;

    ctx = gsap.context(() => {
      // Hero entrance timeline (subtle transform & opacity settling, never leaving content invisible)
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.65 } });
      heroTl
        .from('[data-anim="nav-bar"]', { y: -16, opacity: 0, duration: 0.45, clearProps: 'transform,opacity' })
        .from('[data-anim="hero-kicker"]', { y: 14, opacity: 0, clearProps: 'transform,opacity' }, '-=0.25')
        .from('[data-anim="hero-title"]', { y: 18, opacity: 0, clearProps: 'transform,opacity' }, '-=0.45')
        .from('[data-anim="hero-desc"]', { y: 14, opacity: 0, clearProps: 'transform,opacity' }, '-=0.45')
        .from('[data-anim="hero-cta"]', { y: 12, opacity: 0, stagger: 0.08, clearProps: 'transform,opacity' }, '-=0.4')
        .from('[data-anim="hero-media"]', { scale: 0.98, opacity: 0, duration: 0.7, clearProps: 'transform,opacity' }, '-=0.55')
        .from(
          '[data-anim="hero-card"]',
          { y: 14, opacity: 0, stagger: 0.1, duration: 0.45, clearProps: 'transform,opacity' },
          '-=0.35'
        );

      // Section heading reveals
      gsap.utils.toArray<HTMLElement>('[data-anim="section-head"]').forEach((el) => {
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // Staggered card grids
      gsap.utils.toArray<HTMLElement>('[data-anim="stagger-group"]').forEach((group) => {
        const items = group.querySelectorAll('[data-anim="stagger-item"]');
        if (!items.length) return;
        gsap.from(items, {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Media frame clip/scale reveals
      gsap.utils.toArray<HTMLElement>('[data-anim="media-reveal"]').forEach((el) => {
        gsap.from(el, {
          y: 18,
          scale: 0.985,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      ScrollTrigger.refresh();
    });

    handleLoadAndFonts();
  }

  const onLoad = () => {
    initializeAnimations();
  };

  if (document.readyState === 'complete') {
    initializeAnimations();
  } else {
    loadListenerAttached = true;
    window.addEventListener('load', onLoad, { once: true });
  }

  return () => {
    if (loadListenerAttached) {
      window.removeEventListener('load', onLoad);
    }
    if (ctx) {
      ctx.revert();
    }
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    window.__amirMedsAnimationsInitialized = false;
  };
}
