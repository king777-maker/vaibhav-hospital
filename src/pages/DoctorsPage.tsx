import { ArrowRightIcon, PhoneIcon } from '@heroicons/react/20/solid';
import { DOCTORS, getServiceBySlug, HOSPITAL_INFO } from '../data/hospital';
import { Link } from '../router';

export function DoctorsPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[var(--color-ink-teal-text)]">
            Medical Leadership
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-[2.85rem]">
            Our doctors
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
            Meet the consultant specialists at Vaibhav Hospital, Kalaburagi. Contact our desk
            directly to confirm consultation timings.
          </p>
        </div>

        <div className="mt-12 space-y-12">
          {DOCTORS.map((doc) => (
            <article
              key={doc.id}
              className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--vh-shadow-card)] sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <div className="doctor-arch-frame mx-auto max-w-[320px] overflow-hidden pt-2">
                  <picture className="block w-full">
                    <source
                      srcSet={`${doc.imageAvif480} 600w, ${doc.imageAvif} 1100w`}
                      sizes="(max-width: 1023px) 90vw, 320px"
                      type="image/avif"
                    />
                    <source
                      srcSet={`${doc.imageWebp480} 600w, ${doc.imageWebp} 1100w`}
                      sizes="(max-width: 1023px) 90vw, 320px"
                      type="image/webp"
                    />
                    <img
                      src={doc.imagePng}
                      alt={`${doc.name}, ${doc.role}`}
                      width={doc.imageWidth}
                      height={doc.imageHeight}
                      className="block h-auto w-full object-cover object-top"
                    />
                  </picture>
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="text-sm font-semibold text-[var(--color-ink-teal-text)]">
                  {doc.qualifications}
                </p>
                <h2 className="font-display mt-1.5 text-2xl font-semibold text-[var(--color-ink-primary)] sm:text-3xl">
                  {doc.name}
                </h2>
                <p className="mt-1.5 text-base font-medium text-[var(--color-ink-secondary)]">
                  {doc.role}
                </p>

                <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-5">
                  <p className="text-xs font-semibold text-[var(--color-ink-muted)]">
                    Published Care Focus
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--color-ink-primary)]">
                    {doc.approvedFocus.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--vh-teal-400)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={HOSPITAL_INFO.phoneHref}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--btn-primary-bg-hover)]"
                  >
                    <PhoneIcon className="size-4 text-[var(--vh-teal-400)]" aria-hidden="true" />
                    <span>Call for Consultation</span>
                  </a>

                  {doc.relatedServiceSlugs.map((slug) => {
                    const svc = getServiceBySlug(slug);
                    if (!svc) return null;
                    return (
                      <Link
                        key={slug}
                        to={`/specialties/${slug}`}
                        className="inline-flex min-h-[48px] items-center gap-1.5 rounded-lg border border-[var(--btn-secondary-border)] bg-[var(--color-bg-canvas)] px-4 py-2.5 text-sm font-semibold text-[var(--color-ink-primary)] transition-colors duration-200 hover:bg-[var(--color-bg-mint)]"
                      >
                        <span>{svc.title}</span>
                        <ArrowRightIcon className="size-3.5" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
