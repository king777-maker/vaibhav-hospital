import { useEffect, useRef, useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { PhoneIcon } from '@heroicons/react/20/solid';
import { gsap } from 'gsap';
import { HOSPITAL_INFO } from '../data/hospital';
import { MOTION_TOKENS, prefersReducedMotion } from '../motion/tokens';
import { Link, useRouter } from '../router';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Specialties', to: '/specialties' },
  { label: 'Our Doctors', to: '/doctors' },
  { label: 'Contact Us', to: '/contact' },
] as const;

export function Header() {
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const flipStateRef = useRef<unknown>(null);
  const flipModuleRef = useRef<typeof import('gsap/Flip').Flip | null>(null);
  const prevActiveKeyRef = useRef<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeNavKey = NAV_ITEMS.find((item) =>
    item.to === '/' ? path === '/' : path === item.to || path.startsWith(`${item.to}/`)
  )?.to ?? null;

  // Capture active indicator Flip state cleanly when navigating between top-level links
  useEffect(() => {
    setMobileOpen(false);

    if (
      prevActiveKeyRef.current !== null &&
      prevActiveKeyRef.current !== activeNavKey &&
      activeNavKey &&
      !prefersReducedMotion() &&
      navRef.current
    ) {
      const indicator = navRef.current.querySelector('[data-nav-indicator]');
      if (indicator && flipStateRef.current && flipModuleRef.current) {
        flipModuleRef.current.from(
          flipStateRef.current as Parameters<typeof flipModuleRef.current.from>[0],
          {
            duration: 0.36,
            ease: MOTION_TOKENS.ease.out,
            scale: false,
          }
        );
        flipStateRef.current = null;
      }
    }
    prevActiveKeyRef.current = activeNavKey;
  }, [path, activeNavKey]);

  // Animate mobile drawer entrance gently when opened
  useEffect(() => {
    if (!mobileOpen) return;
    if (!prefersReducedMotion() && drawerRef.current) {
      const items = drawerRef.current.querySelectorAll('[data-drawer-item]');
      gsap.fromTo(
        items,
        { y: 8, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: MOTION_TOKENS.duration.fast,
          stagger: 0.04,
          ease: MOTION_TOKENS.ease.out,
          clearProps: 'transform,opacity',
        }
      );
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleDesktopNavClick = async (to: string) => {
    if (to === activeNavKey || prefersReducedMotion() || !navRef.current) return;
    if (!flipModuleRef.current) {
      const { Flip } = await import('gsap/Flip');
      gsap.registerPlugin(Flip);
      flipModuleRef.current = Flip;
    }
    const indicator = navRef.current.querySelector('[data-nav-indicator]');
    if (indicator && flipModuleRef.current) {
      flipStateRef.current = flipModuleRef.current.getState(indicator);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-all duration-200 ${
        scrolled
          ? 'border-[var(--color-border-subtle)] bg-white/95 py-2 shadow-xs'
          : 'border-[var(--header-border)] bg-[var(--header-bg-transparent)] py-3'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Crisp Hospital Emblem & Refined Brand Wordmark */}
        <Link
          to="/"
          className="group flex min-h-[44px] shrink-0 items-center gap-3 rounded-lg pr-2 focus-visible:outline-offset-4"
        >
          <picture className="shrink-0 rounded-full bg-white p-0.5 ring-1 ring-[var(--vh-gold-400)]/40">
            <source
              srcSet="/images/hospital-logo-sm.avif 360w, /images/hospital-logo.avif 1024w"
              sizes="48px"
              type="image/avif"
            />
            <source
              srcSet="/images/hospital-logo-sm.webp 360w, /images/hospital-logo.webp 1024w"
              sizes="48px"
              type="image/webp"
            />
            <img
              src="/images/hospital-logo-sm.png"
              alt="Vaibhav Hospital logo"
              width={48}
              height={48}
              className="h-10 w-10 rounded-full object-contain sm:h-11 sm:w-11"
            />
          </picture>
          <div className="flex flex-col border-l border-[var(--color-border-subtle)] pl-3 leading-tight">
            <span className="font-display whitespace-nowrap text-base font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-lg">
              {HOSPITAL_INFO.name}
            </span>
            <span className="text-xs font-medium tracking-wide text-[var(--color-ink-teal-text)]">
              {HOSPITAL_INFO.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation with GSAP Flip Active Indicator */}
        <nav ref={navRef} aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeNavKey === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => void handleDesktopNavClick(item.to)}
                aria-current={active ? 'page' : undefined}
                className={`relative inline-flex min-h-[40px] items-center px-0.5 text-sm font-medium transition-colors duration-200 ${
                  active
                    ? 'font-semibold text-[var(--color-ink-primary)]'
                    : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-teal-text)]'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span
                    data-flip-id="header-nav-indicator"
                    data-nav-indicator
                    aria-hidden="true"
                    className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[var(--vh-teal-400)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Primary Action & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/appointments"
            className="cta-primary-motion hidden min-h-[44px] items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--btn-primary-fg)] shadow-[var(--vh-shadow-btn)] transition-colors duration-200 hover:bg-[var(--btn-primary-bg-hover)] sm:inline-flex"
          >
            <PhoneIcon className="size-4 text-[var(--vh-teal-400)]" aria-hidden="true" />
            <span>Book Appointment</span>
          </Link>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--color-border-strong)] bg-white text-[var(--color-ink-primary)] transition-colors duration-200 hover:bg-[var(--color-bg-mint)] lg:hidden"
          >
            {mobileOpen ? (
              <XMarkIcon className="size-5" aria-hidden="true" />
            ) : (
              <Bars3Icon className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          ref={drawerRef}
          id="mobile-navigation-drawer"
          aria-label="Mobile"
          className="border-t border-[var(--color-border-subtle)] bg-white px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = activeNavKey === item.to;
              return (
                <li key={item.to} data-drawer-item>
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-base font-medium transition-colors duration-150 ${
                      active
                        ? 'bg-[var(--color-bg-mint)] text-[var(--color-ink-teal-text)]'
                        : 'text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-canvas)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        className="h-2 w-2 rounded-full bg-[var(--vh-teal-500)]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            data-drawer-item
            className="mt-4 flex flex-col gap-2 border-t border-[var(--color-border-subtle)] pt-4"
          >
            <Link
              to="/appointments"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-3 text-sm font-semibold text-[var(--btn-primary-fg)] transition-colors duration-200 hover:bg-[var(--btn-primary-bg-hover)]"
            >
              <span>Book Appointment</span>
            </Link>
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="tabular-nums inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--btn-secondary-border)] bg-white px-5 py-3 text-sm font-semibold text-[var(--btn-secondary-fg)] transition-colors duration-200 hover:bg-[var(--color-bg-mint)]"
            >
              <PhoneIcon className="size-4 text-[var(--color-ink-teal-text)]" aria-hidden="true" />
              <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
