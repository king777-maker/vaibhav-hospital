import { ContactLocationSection } from '../components/ContactLocationSection';
import { HOSPITAL_INFO } from '../data/hospital';

export function ContactPage() {
  return (
    <div className="pt-12 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-10">
        <p className="text-sm font-medium text-[var(--color-ink-teal-text)]">
          Contact Us
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink-primary)] sm:text-[2.85rem]">
          Reach {HOSPITAL_INFO.name}
        </h1>
        <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
          Call our hospital desk directly for appointments and location guidance in Kalaburagi.
        </p>
      </div>
      <ContactLocationSection compactHeading />
    </div>
  );
}
