import { HOSPITAL_INFO } from '../data/hospital';
import { Link } from '../router';

export function DpdpPolicyPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-10">
        <p className="text-sm font-medium text-[var(--color-ink-teal-text)]">
          DPDP Act, 2023 Compliance
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-4xl">
          Digital Personal Data Protection (DPDP) Policy
        </h1>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-[var(--color-ink-muted)]">
          <section aria-labelledby="dpdp-scope">
            <h2
              id="dpdp-scope"
              className="font-display text-xl font-semibold text-[var(--color-ink-primary)]"
            >
              1. Purpose &amp; Scope
            </h2>
            <p className="mt-2">
              {HOSPITAL_INFO.name} is committed to safeguarding personal and clinical privacy in
              alignment with India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act).
              This policy explains how this informational website handles visitor interactions.
            </p>
          </section>

          <section aria-labelledby="dpdp-collection">
            <h2
              id="dpdp-collection"
              className="font-display text-xl font-semibold text-[var(--color-ink-primary)]"
            >
              2. No Digital Personal Data Collection on This Website
            </h2>
            <p className="mt-2">
              This website provides verified hospital, doctor, and clinical specialty information
              only. It does not host registration forms, collect names, phone numbers, symptoms, or
              diagnostic records online, nor does it run advertising trackers, behavioural profiling,
              or third-party analytics cookies.
            </p>
            <p className="mt-2">
              Pre-call consultant and specialty selections in the appointment guide remain strictly
              within your local browser memory and are not transmitted over the network. Only a
              temporary session flag (<code className="text-sm">vh_intro_seen</code>) is stored in{' '}
              <code className="text-sm">sessionStorage</code> so the opening logo sequence plays once
              per browser session.
            </p>
          </section>

          <section aria-labelledby="dpdp-direct-care">
            <h2
              id="dpdp-direct-care"
              className="font-display text-xl font-semibold text-[var(--color-ink-primary)]"
            >
              3. Direct Consultation &amp; Hospital Desk Inquiries
            </h2>
            <p className="mt-2">
              All appointment scheduling and patient consultations take place directly through our
              hospital desk telephone line (
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="font-semibold text-[var(--color-ink-primary)] underline"
              >
                {HOSPITAL_INFO.phoneDisplay}
              </a>
              ) or in person at {HOSPITAL_INFO.address}. Any information shared during clinical care
              or desk registration is handled confidentially for healthcare delivery in accordance
              with applicable medical and statutory standards.
            </p>
          </section>

          <section aria-labelledby="dpdp-rights">
            <h2
              id="dpdp-rights"
              className="font-display text-xl font-semibold text-[var(--color-ink-primary)]"
            >
              4. Rights &amp; Inquiries
            </h2>
            <p className="mt-2">
              For questions regarding patient privacy, correction, or assistance relating to your
              information under the DPDP Act, please contact our hospital desk directly on{' '}
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="font-semibold text-[var(--color-ink-primary)] underline"
              >
                {HOSPITAL_INFO.phoneDisplay}
              </a>{' '}
              or visit the hospital reception desk.
            </p>
          </section>

          <div className="flex flex-wrap gap-3 pt-4">
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--btn-secondary-border)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-mint)]"
            >
              Contact Hospital Desk
            </Link>
            <Link
              to="/privacy"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--btn-secondary-border)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-mint)]"
            >
              View Privacy Notice
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
