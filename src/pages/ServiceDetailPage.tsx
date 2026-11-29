import { ArrowLeftIcon, ArrowRightIcon, PhoneIcon } from '@heroicons/react/20/solid';
import { ServiceIcon } from '../components/ServiceIcon';
import {
  getDoctorById,
  HOSPITAL_INFO,
  SERVICES,
  type ServiceDetail,
} from '../data/hospital';
import { Link } from '../router';

export function ServiceDetailPage({ service }: { service: ServiceDetail }) {
  const lead = getDoctorById(service.leadDoctorId);
  const related = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Link
          to="/specialties"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)]"
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          <span>Back to Specialties</span>
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-10 border-b border-[var(--color-border-subtle)] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--color-ink-teal-text)]">
              <ServiceIcon slug={service.slug} className="size-5 text-[var(--color-ink-teal-text)]" />
              <span>{service.stageLabel}</span>
            </div>

            <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-[2.85rem]">
              {service.title}
            </h1>

            <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-muted)]">
              {service.shortDescription}
            </p>

            {/* Patient Consultation Guidance */}
            <div className="mt-8 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6">
              <h2 className="font-display text-xl font-semibold text-[var(--color-ink-primary)]">
                What to discuss during consultation
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-ink-muted)]">
                {service.consultationPrompts.map((prompt) => (
                  <li key={prompt} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--vh-teal-400)]"
                      aria-hidden="true"
                    />
                    <span>{prompt}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-[var(--color-border-subtle)] pt-4 text-xs text-[var(--color-ink-muted)]">
                Individual medical advice and treatment suitability are determined solely through
                in-person evaluation with your consultant doctor at Vaibhav Hospital.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--btn-primary-bg-hover)]"
              >
                <PhoneIcon className="size-4 text-[var(--vh-teal-400)]" aria-hidden="true" />
                <span className="tabular-nums">Call {HOSPITAL_INFO.phoneDisplay}</span>
              </a>
              <Link
                to="/appointments"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[var(--btn-secondary-border)] bg-white px-6 py-3 text-sm font-semibold text-[var(--color-ink-primary)] transition-colors duration-200 hover:bg-[var(--color-bg-mint)]"
              >
                <span>Appointment Guide</span>
              </Link>
            </div>
          </div>

          {/* Lead Consultant Panel */}
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--vh-shadow-card)]">
              <p className="text-xs font-semibold text-[var(--color-ink-teal-text)]">
                Consultant Specialist
              </p>
              <div className="doctor-arch-frame mt-4 overflow-hidden pt-2">
                <picture className="block w-full">
                  <source srcSet={lead.imageAvif} type="image/avif" />
                  <source srcSet={lead.imageWebp} type="image/webp" />
                  <img
                    src={lead.imagePng}
                    alt={lead.name}
                    width={lead.imageWidth}
                    height={lead.imageHeight}
                    className="block h-auto w-full object-cover object-top"
                  />
                </picture>
              </div>
              <h2 className="font-display mt-5 text-2xl font-semibold text-[var(--color-ink-primary)]">
                {lead.name}
              </h2>
              <p className="mt-1 text-xs font-semibold text-[var(--color-ink-teal-text)]">
                {lead.qualifications}
              </p>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">{lead.role}</p>

              <Link
                to="/doctors"
                className="editorial-link mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[var(--color-ink-secondary)]"
              >
                <span>View full doctor profile</span>
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>

        {/* Other Published Specialties */}
        <section aria-labelledby="other-specialties" className="pt-10">
          <h2
            id="other-specialties"
            className="font-display text-xl font-semibold text-[var(--color-ink-primary)]"
          >
            Other published services
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/specialties/${item.slug}`}
                className="group flex items-start gap-3 rounded-xl border border-[var(--color-border-subtle)] bg-white p-5 transition-colors duration-200 hover:bg-[var(--color-bg-mint)]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--service-icon-bg)]">
                  <ServiceIcon slug={item.slug} />
                </span>
                <div>
                  <p className="font-display text-base font-semibold text-[var(--color-ink-primary)]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
                    {item.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
