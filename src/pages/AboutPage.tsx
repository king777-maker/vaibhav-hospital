import { ArrowRightIcon, PhoneIcon } from '@heroicons/react/20/solid';
import { DOCTORS, HOSPITAL_INFO, PHILOSOPHY_STAGES } from '../data/hospital';
import { Link } from '../router';

export function AboutPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Page Header */}
        <div className="grid grid-cols-1 items-center gap-10 border-b border-[var(--color-border-subtle)] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[var(--color-ink-teal-text)]">
              About {HOSPITAL_INFO.name}
            </p>
            <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-[2.85rem] sm:leading-[1.1]">
              {HOSPITAL_INFO.tagline}
            </h1>
            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
              Located at {HOSPITAL_INFO.address} {HOSPITAL_INFO.name} focuses on patient-first
              clinical consultation across women’s &amp; maternal health, minimally invasive
              surgery, critical care, elderly support, and pain &amp; palliative care.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                to="/appointments"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--btn-primary-bg-hover)]"
              >
                <PhoneIcon className="size-4 text-[var(--vh-teal-400)]" aria-hidden="true" />
                <span>Book Appointment</span>
              </Link>
              <Link
                to="/doctors"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[var(--btn-secondary-border)] bg-white px-6 py-3 text-sm font-semibold text-[var(--color-ink-primary)] transition-colors duration-200 hover:bg-[var(--color-bg-mint)]"
              >
                <span>Meet Our Doctors</span>
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <div className="flex h-56 w-56 items-center justify-center rounded-full bg-white p-1.5 shadow-[var(--vh-shadow-soft)] sm:h-72 sm:w-72">
              <picture className="block h-full w-full">
                <source
                  srcSet="/images/hospital-logo.avif 1024w, /images/hospital-logo-2k.avif 2048w"
                  sizes="(max-width: 639px) 224px, 288px"
                  type="image/avif"
                />
                <source
                  srcSet="/images/hospital-logo.webp 1024w, /images/hospital-logo-2k.webp 2048w"
                  sizes="(max-width: 639px) 224px, 288px"
                  type="image/webp"
                />
                <img
                  src="/images/hospital-logo.png"
                  alt="Vaibhav Hospital circular tree emblem"
                  width={1024}
                  height={1024}
                  decoding="sync"
                  className="h-full w-full rounded-full object-contain"
                />
              </picture>
            </div>
          </div>
        </div>

        {/* Care Philosophy Grid */}
        <section aria-labelledby="about-philosophy" className="py-12">
          <h2
            id="about-philosophy"
            className="font-display text-2xl font-semibold text-[var(--color-ink-primary)] sm:text-3xl"
          >
            Our care philosophy
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--color-border-subtle)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY_STAGES.map((item) => (
              <div key={item.stage}>
                <p className="text-xs font-semibold text-[var(--color-ink-teal-text)]">
                  {item.stage}
                </p>
                <h3 className="font-display mt-1.5 text-lg font-semibold text-[var(--color-ink-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Consultant Doctors Summary */}
        <section
          aria-labelledby="about-doctors"
          className="border-t border-[var(--color-border-subtle)] pt-12"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2
              id="about-doctors"
              className="font-display text-2xl font-semibold text-[var(--color-ink-primary)] sm:text-3xl"
            >
              Our consultant specialists
            </h2>
            <Link
              to="/doctors"
              className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--color-ink-secondary)]"
            >
              <span>Full doctor profiles</span>
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {DOCTORS.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col items-start gap-6 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 sm:flex-row sm:items-center"
              >
                <picture
                  className="w-28 shrink-0 overflow-hidden rounded-xl bg-[var(--portrait-frame-bg)]"
                  style={{ aspectRatio: `${doc.imageWidth} / ${doc.imageHeight}` }}
                >
                  <source
                    srcSet={`${doc.imageAvif480} 600w, ${doc.imageAvif} 1100w`}
                    sizes="112px"
                    type="image/avif"
                  />
                  <source
                    srcSet={`${doc.imageWebp480} 600w, ${doc.imageWebp} 1100w`}
                    sizes="112px"
                    type="image/webp"
                  />
                  <img
                    src={doc.imagePng}
                    alt={doc.name}
                    width={doc.imageWidth}
                    height={doc.imageHeight}
                    className="block h-auto w-full object-cover object-top"
                  />
                </picture>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[var(--color-ink-primary)]">
                    {doc.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[var(--color-ink-teal-text)]">
                    {doc.qualifications}
                  </p>
                  <p className="mt-1 text-sm text-[var(--color-ink-muted)]">{doc.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
