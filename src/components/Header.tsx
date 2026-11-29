import { useEffect, useRef, useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { PhoneIcon } from '@heroicons/react/20/solid';
import { HOSPITAL_INFO } from '../data/hospital';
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [path]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isActive = (to: string) => {
    if (to === '/') return path === '/';
    return path === to || path.startsWith(`${to}/`);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[var(--color-border-subtle)] bg-[var(--header-bg-solid)] shadow-xs'
          : 'border-[var(--header-border)] bg-[var(--header-bg-transparent)]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
        {/* Original Hospital Emblem & Wordmark */}
        <Link
          to="/"
          className="group flex min-h-[44px] shrink-0 items-center gap-3 rounded-lg pr-2 focus-visible:outline-offset-4"
        >
          <picture className="shrink-0">
            <source srcSet="/images/hospital-logo-sm.avif" type="image/avif" />
            <source srcSet="/images/hospital-logo-sm.webp" type="image/webp" />
            <img
              src="/images/hospital-logo-sm.png"
              alt="Vaibhav Hospital logo"
              width={48}
              height={48}
              className="h-11 w-11 rounded-full object-contain transition-transform duration-200 group-hover:scale-[1.03] sm:h-12 sm:w-12"
            />
          </picture>
          <div className="flex flex-col leading-tight">
            <span className="font-display whitespace-nowrap text-base font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-lg">
              {HOSPITAL_INFO.name}
            </span>
            <span className="text-xs font-medium text-[var(--color-ink-teal-text)]">
              {HOSPITAL_INFO.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`relative inline-flex min-h-[40px] items-center text-sm font-medium transition-colors duration-200 ${
                  active
                    ? 'text-[var(--color-ink-teal-text)]'
                    : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)]'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span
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
            className="hidden min-h-[44px] items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--btn-primary-fg)] shadow-[var(--vh-shadow-btn)] transition-colors duration-200 hover:bg-[var(--btn-primary-bg-hover)] sm:inline-flex"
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
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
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
          id="mobile-navigation-drawer"
          aria-label="Mobile"
          className="border-t border-[var(--color-border-subtle)] bg-white px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              return (
                <li key={item.to}>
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

          <div className="mt-4 flex flex-col gap-2 border-t border-[var(--color-border-subtle)] pt-4">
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
