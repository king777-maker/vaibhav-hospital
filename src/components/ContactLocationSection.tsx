import { ArrowUpRightIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/20/solid';
import { HOSPITAL_INFO } from '../data/hospital';

interface ContactLocationSectionProps {
  compactHeading?: boolean;
}

export function ContactLocationSection({ compactHeading = false }: ContactLocationSectionProps) {
  return (
    <section
      aria-labelledby={compactHeading ? undefined : 'location-heading'}
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          {!compactHeading && (
            <>
              <p className="text-sm font-medium text-[var(--color-ink-teal-text)]">
                Visit &amp; Contact
              </p>
              <h2
                id="location-heading"
                className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-[2.2rem]"
              >
                Find Vaibhav Hospital in Kalaburagi
              </h2>
            </>
          )}

          <dl className={`${compactHeading ? '' : 'mt-7 border-t border-[var(--color-border-subtle)] pt-6 '}space-y-5`}>
            <div>
              <dt className="text-xs font-semibold text-[var(--color-ink-muted)]">Address</dt>
              <dd className="mt-1 text-base leading-relaxed text-[var(--color-ink-primary)]">
                {HOSPITAL_INFO.address}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold text-[var(--color-ink-muted)]">
                Telephone Desk
              </dt>
              <dd className="mt-1">
                <a
                  href={HOSPITAL_INFO.phoneHref}
                  className="editorial-link tabular-nums inline-flex min-h-[44px] items-center gap-2 text-lg font-semibold text-[var(--color-ink-primary)]"
                >
                  <PhoneIcon className="size-4 text-[var(--color-ink-teal-text)]" aria-hidden="true" />
                  <span>{HOSPITAL_INFO.phoneDisplay}</span>
                </a>
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold text-[var(--color-ink-muted)]">
                Official Updates
              </dt>
              <dd className="mt-1">
                <a
                  href={HOSPITAL_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)]"
                >
                  <span>Vaibhav Hospital on Instagram</span>
                  <ArrowUpRightIcon className="size-4" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {/* Landmark & Google Maps Verification Panel (no invented coordinates) */}
        <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-6 sm:p-8 lg:col-span-7">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border-subtle)] pb-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold text-[var(--color-ink-teal-text)]">
                Verified Landmark
              </p>
              <h3 className="font-display mt-1 text-xl font-semibold text-[var(--color-ink-primary)]">
                {HOSPITAL_INFO.landmark}
              </h3>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                {HOSPITAL_INFO.cityRegion}
              </p>
            </div>

            <a
              href={HOSPITAL_INFO.directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--btn-primary-bg-hover)]"
            >
              <MapPinIcon className="size-4 text-[var(--vh-teal-400)]" aria-hidden="true" />
              <span>Get Directions</span>
              <ArrowUpRightIcon className="size-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--color-border-subtle)] bg-white p-4">
              <p className="text-xs font-semibold text-[var(--color-ink-muted)]">Floor &amp; Road</p>
              <p className="mt-1 text-sm font-medium text-[var(--color-ink-primary)]">
                1st Floor, Old Jewargi Road
              </p>
            </div>
            <div className="rounded-xl border border-[var(--color-border-subtle)] bg-white p-4">
              <p className="text-xs font-semibold text-[var(--color-ink-muted)]">Nearby Landmark</p>
              <p className="mt-1 text-sm font-medium text-[var(--color-ink-primary)]">
                Beside Chincholi Eye Hospital
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
