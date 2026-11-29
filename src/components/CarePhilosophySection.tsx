import { useRef } from 'react';
import { gsap } from 'gsap';
import { PHILOSOPHY_STAGES } from '../data/hospital';
import { MOTION_TOKENS } from '../motion/tokens';
import { useDeferredScrollMotion } from '../motion/useDeferredAnimation';

export function CarePhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useDeferredScrollMotion(
    sectionRef,
    () => {
      const line = sectionRef.current?.querySelector('[data-philosophy-line]');
      const stages = gsap.utils.toArray<HTMLElement>('[data-philosophy-stage]', sectionRef.current);

      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );
      }

      if (stages.length) {
        gsap.fromTo(
          stages,
          { y: MOTION_TOKENS.distance.md, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: MOTION_TOKENS.duration.base,
            stagger: MOTION_TOKENS.stagger.base,
            ease: MOTION_TOKENS.ease.out,
            clearProps: 'transform,opacity',
          }
        );
      }
    },
    { loadScrollTrigger: true }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="philosophy-heading"
      className="bg-[var(--vh-navy-950)] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[var(--vh-teal-400)]">
            Care Philosophy
          </p>
          <h2
            id="philosophy-heading"
            className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-[2.65rem] sm:leading-[1.12]"
          >
            Caring for every stage of life
          </h2>
          <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[var(--footer-fg-muted)]">
            Every chapter of health calls for patience, clear explanations, and steady clinical
            attention—from welcoming new life to supporting recovery and senior comfort.
          </p>
        </div>

        {/* Scroll-driven horizontal progress hairline on desktop */}
        <div className="relative mt-12">
          <div className="hidden h-[1px] w-full bg-white/15 lg:block" aria-hidden="true">
            <div
              data-philosophy-line
              className="h-[2px] w-full bg-[var(--vh-teal-400)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 pt-4 sm:grid-cols-2 lg:grid-cols-4 lg:pt-8">
            {PHILOSOPHY_STAGES.map((item) => (
              <div
                key={item.stage}
                data-philosophy-stage
                className="relative border-t border-white/15 pt-5 lg:border-t-0 lg:pt-0"
              >
                <span
                  aria-hidden="true"
                  className="hidden h-2.5 w-2.5 rounded-full border-2 border-[var(--vh-teal-400)] bg-[var(--vh-navy-950)] lg:absolute lg:-top-[36px] lg:left-0 lg:block"
                />
                <p className="text-xs font-semibold text-[var(--vh-gold-400)]">
                  {item.stage}
                </p>
                <h3 className="font-display mt-2 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--footer-fg-muted)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
