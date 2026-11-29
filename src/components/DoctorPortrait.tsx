import type { DoctorInfo } from '../data/hospital';

interface DoctorPortraitProps {
  doctor: DoctorInfo;
  sizes: string;
  lazy?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Architectural portrait pedestal without boxy rounded card borders.
 * Pairs responsive AVIF/WebP 600w/1100w sources with thin top-accent & baseline rules.
 */
export function DoctorPortrait({
  doctor,
  sizes,
  lazy = false,
  compact = false,
  className = '',
}: DoctorPortraitProps) {
  const accentColor =
    doctor.id === 'shreyanka' ? 'bg-[var(--vh-teal-400)]' : 'bg-[var(--vh-gold-400)]';

  return (
    <div className={`relative mx-auto ${className}`}>
      {!compact && (
        <div
          aria-hidden="true"
          className="mb-2 flex items-center justify-between gap-3 px-1"
        >
          <span className={`h-[2px] w-16 rounded-full ${accentColor}`} />
          <span className="h-[1px] flex-1 bg-[var(--color-border-subtle)]" />
        </div>
      )}

      <div
        className="relative overflow-hidden border-b border-[var(--color-border-strong)]"
        style={{
          background:
            'radial-gradient(85% 78% at 50% 34%, rgba(232,248,246,0.92) 0%, rgba(244,247,250,0.68) 60%, rgba(255,255,255,0) 100%)',
        }}
      >
        {/* Subtle vertical architectural hairline frame on sides */}
        {!compact && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 h-8 w-[1px] bg-[var(--color-border-strong)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 h-8 w-[1px] bg-[var(--color-border-strong)]"
            />
          </>
        )}

        <picture
          className="block w-full"
          style={{ aspectRatio: `${doctor.imageWidth} / ${doctor.imageHeight}` }}
        >
          <source
            srcSet={`${doctor.imageAvif480} 600w, ${doctor.imageAvif} 1100w`}
            sizes={sizes}
            type="image/avif"
          />
          <source
            srcSet={`${doctor.imageWebp480} 600w, ${doctor.imageWebp} 1100w`}
            sizes={sizes}
            type="image/webp"
          />
          <img
            src={doctor.imagePng}
            alt={`${doctor.name}, ${doctor.role}`}
            width={doctor.imageWidth}
            height={doctor.imageHeight}
            loading={lazy ? 'lazy' : undefined}
            decoding={lazy ? 'async' : 'sync'}
            className="block h-auto w-full object-cover object-top"
          />
        </picture>
      </div>
    </div>
  );
}
