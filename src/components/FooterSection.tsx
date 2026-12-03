import { ArrowUpRightIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/20/solid';
import { HOSPITAL_INFO, SERVICES } from '../data/hospital';
import { Link } from '../router';

export function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[var(--footer-bg)] text-[var(--footer-fg)]">
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-[var(--vh-teal-400)]"
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Identity */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <picture className="shrink-0 rounded-full bg-white p-0.5">
                <source srcSet="/images/hospital-logo-sm.avif" type="image/avif" />
                <source srcSet="/images/hospital-logo-sm.webp" type="image/webp" />
                <img
                  src="/images/hospital-logo-sm.png"
                  alt="Vaibhav Hospital logo"
                  width={52}
                  height={52}
                  decoding="async"
                  className="h-13 w-13 rounded-full object-contain"
                />
              </picture>
              <div>
                <p className="font-display text-lg font-semibold tracking-tight text-white">
                  {HOSPITAL_INFO.name}
                </p>
                <p className="text-xs font-medium text-[var(--vh-teal-400)]">
                  {HOSPITAL_INFO.tagline}
                </p>
              </div>
            </Link>

            <address className="mt-5 max-w-[36ch] text-sm leading-relaxed not-italic text-[var(--footer-fg-muted)]">
              {HOSPITAL_INFO.address}
            </address>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold text-[var(--vh-teal-400)]">Navigation</p>
            <ul className="mt-3 space-y-1 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Specialties', to: '/specialties' },
                { label: 'Our Doctors', to: '/doctors' },
                { label: 'Appointments', to: '/appointments' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-[36px] items-center text-[var(--footer-fg-muted)] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Published Specialties */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold text-[var(--vh-teal-400)]">
              Published Specialties
            </p>
            <ul className="mt-3 space-y-1 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/specialties/${service.slug}`}
                    className="inline-flex min-h-[36px] items-center text-[var(--footer-fg-muted)] transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold text-[var(--vh-teal-400)]">
              Hospital Desk
            </p>
            <div className="mt-3 flex flex-col items-start gap-2 text-sm">
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-white transition-colors hover:text-[var(--vh-teal-400)]"
              >
                <PhoneIcon className="size-4 text-[var(--vh-teal-400)]" aria-hidden="true" />
                <span className="tabular-nums">{HOSPITAL_INFO.phoneDisplay}</span>
              </a>

              <a
                href={HOSPITAL_INFO.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 text-[var(--footer-fg-muted)] hover:text-white"
              >
                <MapPinIcon className="size-4 text-[var(--vh-teal-400)]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={HOSPITAL_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 text-[var(--footer-fg-muted)] hover:text-white"
              >
                <span>Instagram</span>
                <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[var(--footer-fg-muted)] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {HOSPITAL_INFO.name}, Kalaburagi. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy" className="inline-flex min-h-[36px] items-center hover:text-white">
              Privacy Notice
            </Link>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <Link to="/dpdp-policy" className="inline-flex min-h-[36px] items-center hover:text-white">
              DPDP Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
