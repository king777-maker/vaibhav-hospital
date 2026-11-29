import { useState } from 'react';
import { ArrowRightIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/20/solid';
import { DOCTORS, HOSPITAL_INFO, SERVICES } from '../data/hospital';
import { Link } from '../router';

export function AppointmentBand() {
  const [selectedDoctor, setSelectedDoctor] = useState<string>(DOCTORS[0].id);
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].slug);

  const activeDoc = DOCTORS.find((d) => d.id === selectedDoctor) ?? DOCTORS[0];
  const activeService = SERVICES.find((s) => s.slug === selectedService) ?? SERVICES[0];

  return (
    <section
      aria-labelledby="appointment-band-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-mint)] py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-6">
          <p className="text-sm font-medium text-[var(--color-ink-teal-text)]">
            Direct Telephone Booking
          </p>
          <h2
            id="appointment-band-heading"
            className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-[2.25rem]"
          >
            Schedule your consultation with our desk
          </h2>
          <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-[var(--color-ink-muted)]">
            To protect patient privacy and confirm doctor availability accurately, appointments at{' '}
            {HOSPITAL_INFO.name} are scheduled directly by telephone.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--vh-shadow-btn)] transition-colors duration-200 hover:bg-[var(--btn-primary-bg-hover)]"
            >
              <PhoneIcon className="size-4 text-[var(--vh-teal-400)]" aria-hidden="true" />
              <span className="tabular-nums">Call {HOSPITAL_INFO.phoneDisplay}</span>
            </a>

            <Link
              to="/appointments"
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[var(--btn-secondary-border)] bg-white px-5 py-3 text-sm font-semibold text-[var(--color-ink-primary)] transition-colors duration-200 hover:bg-[var(--color-bg-canvas)]"
            >
              <span>Appointment guide</span>
              <ArrowRightIcon
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Interactive Pre-Call Consultation Selector (no fake booking, zero medical data stored) */}
        <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--vh-shadow-card)] sm:p-8 lg:col-span-6">
          <p className="text-sm font-semibold text-[var(--color-ink-primary)]">
            Prepare your call
          </p>
          <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
            Select who you wish to consult before dialing the hospital desk.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="home-doctor-select"
                className="block text-xs font-semibold text-[var(--color-ink-secondary)]"
              >
                Preferred Consultant
              </label>
              <select
                id="home-doctor-select"
                value={selectedDoctor}
                onChange={(e) => setSelectedDoctor(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-canvas)] px-3 py-2 text-sm text-[var(--color-ink-primary)]"
              >
                {DOCTORS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="home-service-select"
                className="block text-xs font-semibold text-[var(--color-ink-secondary)]"
              >
                Service Inquiry
              </label>
              <select
                id="home-service-select"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-canvas)] px-3 py-2 text-sm text-[var(--color-ink-primary)]"
              >
                {SERVICES.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-4">
            <p className="text-xs font-medium text-[var(--color-ink-teal-text)]">
              Ready for your call
            </p>
            <p className="mt-1 text-sm text-[var(--color-ink-primary)]">
              Ask the desk for <span className="font-semibold">{activeDoc.name}</span> regarding{' '}
              <span className="font-semibold">{activeService.title}</span>.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-medium text-[var(--color-ink-muted)]">
              <span>No sensitive details are submitted online</span>
              <a
                href={HOSPITAL_INFO.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[var(--color-ink-teal-text)] hover:underline"
              >
                <MapPinIcon className="size-3.5" aria-hidden="true" />
                <span>View clinic directions</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
