import { useState } from 'react';
import { ArrowUpRightIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/20/solid';
import { DOCTORS, HOSPITAL_INFO, SERVICES } from '../data/hospital';

export function AppointmentsPage() {
  const [doctorId, setDoctorId] = useState<string>(DOCTORS[0].id);
  const [serviceSlug, setServiceSlug] = useState<string>(SERVICES[0].slug);

  const chosenDoc = DOCTORS.find((d) => d.id === doctorId) ?? DOCTORS[0];
  const chosenService = SERVICES.find((s) => s.slug === serviceSlug) ?? SERVICES[0];

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <p className="text-sm font-medium text-[var(--color-ink-teal-text)]">
          Appointments
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-[2.85rem]">
          Book an appointment by phone
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
          All consultations at Vaibhav Hospital are scheduled directly through our hospital desk
          so we can confirm doctor availability without collecting sensitive health details online.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Pre-Call Selector */}
          <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--vh-shadow-card)] sm:p-8 lg:col-span-7">
            <h2 className="font-display text-xl font-semibold text-[var(--color-ink-primary)]">
              Step 1 — Choose your consultant &amp; specialty
            </h2>

            <div className="mt-5 space-y-5">
              <div>
                <label
                  htmlFor="appt-doctor"
                  className="block text-sm font-semibold text-[var(--color-ink-secondary)]"
                >
                  Doctor
                </label>
                <select
                  id="appt-doctor"
                  value={doctorId}
                  onChange={(e) => setDoctorId(e.target.value)}
                  className="mt-1.5 min-h-[48px] w-full rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--color-ink-primary)]"
                >
                  {DOCTORS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.role})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="appt-service"
                  className="block text-sm font-semibold text-[var(--color-ink-secondary)]"
                >
                  Specialty / Care Need
                </label>
                <select
                  id="appt-service"
                  value={serviceSlug}
                  onChange={(e) => setServiceSlug(e.target.value)}
                  className="mt-1.5 min-h-[48px] w-full rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--color-ink-primary)]"
                >
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-mint)]/55 p-4">
                <p className="text-xs font-semibold text-[var(--color-ink-teal-text)]">
                  Summary for your call
                </p>
                <p className="mt-1 text-sm text-[var(--color-ink-primary)]">
                  Requesting consultation with{' '}
                  <span className="font-semibold">{chosenDoc.name}</span> for{' '}
                  <span className="font-semibold">{chosenService.title}</span>.
                </p>
              </div>

              <a
                href={HOSPITAL_INFO.phoneHref}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[var(--btn-primary-bg)] px-6 py-3.5 text-base font-semibold text-white shadow-[var(--vh-shadow-btn)] transition-colors duration-200 hover:bg-[var(--btn-primary-bg-hover)]"
              >
                <PhoneIcon className="size-5 text-[var(--vh-teal-400)]" aria-hidden="true" />
                <span className="tabular-nums">Call Desk: {HOSPITAL_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Visit & Preparation Info */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6">
              <h2 className="font-display text-lg font-semibold text-[var(--color-ink-primary)]">
                What to keep ready
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--color-ink-muted)]">
                <li>Patient name and preferred visit day</li>
                <li>Relevant prior prescriptions or scan reports (if any)</li>
                <li>The specialty or consultant you are inquiring about</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6">
              <h2 className="font-display text-lg font-semibold text-[var(--color-ink-primary)]">
                Hospital Address
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {HOSPITAL_INFO.address}
              </p>
              <a
                href={HOSPITAL_INFO.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--btn-secondary-border)] bg-[var(--color-bg-canvas)] px-4 py-2.5 text-sm font-semibold text-[var(--color-ink-primary)] transition-colors duration-200 hover:bg-[var(--color-bg-mint)]"
              >
                <MapPinIcon className="size-4 text-[var(--color-ink-teal-text)]" aria-hidden="true" />
                <span>Get Directions</span>
                <ArrowUpRightIcon className="size-4" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
