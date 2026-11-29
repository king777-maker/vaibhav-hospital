import { HOSPITAL_INFO } from '../data/hospital';
import { Link } from '../router';

export function PrivacyPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-10">
        <p className="text-sm font-medium text-[var(--color-ink-teal-text)]">
          Privacy Notice
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-4xl">
          Patient privacy &amp; website data handling
        </h1>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-[var(--color-ink-muted)]">
          <p>
            {HOSPITAL_INFO.name} respects patient confidentiality. This informational website does
            not collect, store, or transmit personal medical information, patient records, or form
            submissions through third-party tracking servers.
          </p>
          <p>
            Appointment inquiries are handled directly via the hospital telephone line (
            <a href={HOSPITAL_INFO.phoneHref} className="font-semibold text-[var(--color-ink-primary)] underline">
              {HOSPITAL_INFO.phoneDisplay}
            </a>
            ). Selections made in the pre-call appointment helper stay strictly inside your browser
            and are never sent over the network.
          </p>
          <p>
            This site uses only a temporary browser <code className="text-sm">sessionStorage</code>{' '}
            flag (<code className="text-sm">vh_intro_seen</code>) so the short opening logo sequence
            plays only once per browser session. No advertising trackers or analytics cookies are
            installed.
          </p>
          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--btn-secondary-border)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-mint)]"
            >
              Contact Hospital Desk
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
