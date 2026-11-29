import { useRef } from 'react';
import { ArrowRightIcon } from '@heroicons/react/20/solid';
import { HOSPITAL_INFO } from '../data/hospital';
import { Link } from '../router';
import { OrbitalHealthcareEcosystem } from './OrbitalHealthcareEcosystem';

export function AboutPreviewSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[var(--color-bg-canvas)] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Left: Interactive Orbital Healthcare Ecosystem */}
        <div className="lg:col-span-6">
          <OrbitalHealthcareEcosystem sectionRef={sectionRef} />
        </div>

        {/* Right: Concise Editorial Introduction */}
        <div className="lg:col-span-6">
          <p data-about-reveal className="text-sm font-medium text-[var(--color-ink-teal-text)]">
            About Vaibhav Hospital
          </p>
          <h2
            id="about-heading"
            data-about-reveal
            className="font-display mt-2 max-w-[22ch] text-3xl font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-[2.35rem]"
          >
            Grounded in attentive care across every stage of life
          </h2>
          <p
            data-about-reveal
            className="mt-5 max-w-[56ch] text-base leading-relaxed text-[var(--color-ink-muted)]"
          >
            Located on Old Jewargi Road beside Chincholi Eye Hospital in Kalaburagi,{' '}
            {HOSPITAL_INFO.name} brings together specialist obstetrics &amp; gynaecology and
            critical care &amp; geriatric medicine under one roof.
          </p>
          <p
            data-about-reveal
            className="mt-4 max-w-[56ch] text-base leading-relaxed text-[var(--color-ink-muted)]"
          >
            From safe and comfortable delivery care and minimally invasive laparoscopic procedures
            to dedicated elderly support and compassionate pain management, our care philosophy is
            built around clarity, calm guidance, and direct access to your consultant doctors.
          </p>

          <div data-about-reveal className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              to="/about"
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[var(--btn-secondary-border)] bg-white px-5 py-3 text-sm font-semibold text-[var(--color-ink-primary)] transition-colors duration-200 hover:bg-[var(--color-bg-mint)]"
            >
              <span>Read about Vaibhav Hospital</span>
              <ArrowRightIcon
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
