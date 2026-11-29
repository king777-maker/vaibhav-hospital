import { Suspense, lazy, useCallback, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { FooterSection } from './components/FooterSection';
import { Header } from './components/Header';
import { OpeningIntro } from './components/OpeningIntro';
import { getServiceBySlug, HOSPITAL_INFO } from './data/hospital';
import { MOTION_TOKENS, prefersReducedMotion } from './motion/tokens';
import { HomePage } from './pages/HomePage';
import { RouterProvider, useRouter } from './router';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const SpecialtiesPage = lazy(() =>
  import('./pages/SpecialtiesPage').then((m) => ({ default: m.SpecialtiesPage }))
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const DoctorsPage = lazy(() =>
  import('./pages/DoctorsPage').then((m) => ({ default: m.DoctorsPage }))
);
const AppointmentsPage = lazy(() =>
  import('./pages/AppointmentsPage').then((m) => ({ default: m.AppointmentsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);

const INTRO_SESSION_KEY = 'vh_intro_seen';

function shouldPlayIntroOnMount(): boolean {
  if (typeof window === 'undefined') return false;
  if (prefersReducedMotion()) return false;
  if (window.location.pathname !== '/' && window.location.pathname !== '') return false;
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
  } catch {
    return true;
  }
}

function updateDocumentMeta(path: string) {
  let title = `${HOSPITAL_INFO.name} | ${HOSPITAL_INFO.tagline} | Kalaburagi`;
  let description =
    'Vaibhav Hospital, Kalaburagi. Caring for every stage of life. Painless normal delivery, laparoscopic surgery, geriatric care, critical care, and pain & palliative care. Call +91 8951806316.';

  if (path === '/about') {
    title = `About Us | ${HOSPITAL_INFO.name} | Kalaburagi`;
  } else if (path === '/specialties') {
    title = `Specialties & Services | ${HOSPITAL_INFO.name} | Kalaburagi`;
  } else if (path.startsWith('/specialties/')) {
    const svc = getServiceBySlug(path.replace('/specialties/', ''));
    if (svc) {
      title = `${svc.title} | ${HOSPITAL_INFO.name} | Kalaburagi`;
      description = `${svc.title} at ${HOSPITAL_INFO.name}, Kalaburagi — ${svc.shortDescription} Contact ${HOSPITAL_INFO.phoneRaw}.`;
    }
  } else if (path === '/doctors') {
    title = `Our Doctors | ${HOSPITAL_INFO.name} | Kalaburagi`;
  } else if (path === '/appointments') {
    title = `Book Appointment | ${HOSPITAL_INFO.name} | Kalaburagi`;
  } else if (path === '/contact') {
    title = `Contact Us | ${HOSPITAL_INFO.name} | Kalaburagi`;
  } else if (path === '/privacy') {
    title = `Privacy Notice | ${HOSPITAL_INFO.name}`;
  }

  document.title = title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', description);
}

function AppShell() {
  const { path } = useRouter();
  const appRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const showIntroRef = useRef<boolean>(shouldPlayIntroOnMount());
  const heroTlRef = useRef<gsap.core.Timeline | null>(null);
  const isFirstRouteRef = useRef(true);

  const handleRevealHero = useCallback(() => {
    heroTlRef.current?.play(0);
  }, []);

  const handleFinishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  useEffect(() => {
    updateDocumentMeta(path);
    if (isFirstRouteRef.current) {
      isFirstRouteRef.current = false;
      return;
    }
    const refreshTriggers = () => {
      void import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        ScrollTrigger.refresh();
      });
    };

    // Route focus to the main landmark after SPA navigation so keyboard/AT users stay oriented.
    window.requestAnimationFrame(() => {
      mainRef.current?.focus({ preventScroll: true });
    });

    if (!prefersReducedMotion() && mainRef.current) {
      gsap.fromTo(
        mainRef.current,
        { y: 8 },
        {
          y: 0,
          duration: MOTION_TOKENS.duration.fast,
          ease: MOTION_TOKENS.ease.out,
          clearProps: 'transform',
          onComplete: refreshTriggers,
        }
      );
    } else {
      refreshTriggers();
    }
  }, [path]);

  useGSAP(
    () => {
      if (path !== '/' || prefersReducedMotion()) return;

      const ribbons = gsap.utils.toArray<SVGPathElement>('[data-hero-ribbon]', appRef.current);
      const accents = [
        appRef.current?.querySelector('[data-hero-eyebrow]'),
        ...gsap.utils.toArray<HTMLElement>('[data-hero-doctor]', appRef.current),
        appRef.current?.querySelector('[data-hero-phone]'),
      ].filter(Boolean);

      const master = gsap.timeline({
        paused: showIntroRef.current,
        defaults: { ease: MOTION_TOKENS.ease.out },
      });

      if (ribbons.length) {
        master.fromTo(
          ribbons,
          { strokeDasharray: 1, strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: MOTION_TOKENS.duration.line,
            stagger: 0.08,
            ease: MOTION_TOKENS.ease.inOut,
          },
          0
        );
      }

      if (accents.length) {
        master.fromTo(
          accents,
          { y: 8 },
          {
            y: 0,
            duration: MOTION_TOKENS.duration.fast,
            stagger: MOTION_TOKENS.stagger.tight,
            clearProps: 'transform',
          },
          0.06
        );
      }

      heroTlRef.current = master;
      if (!showIntroRef.current) {
        master.play(0);
      }
    },
    { scope: appRef, dependencies: [path] }
  );

  const renderPage = () => {
    if (path === '/') return <HomePage />;
    if (path === '/about') return <AboutPage />;
    if (path === '/specialties') return <SpecialtiesPage />;
    if (path.startsWith('/specialties/')) {
      const slug = path.replace('/specialties/', '');
      const service = getServiceBySlug(slug);
      return service ? <ServiceDetailPage service={service} /> : <SpecialtiesPage />;
    }
    if (path === '/doctors') return <DoctorsPage />;
    if (path === '/appointments') return <AppointmentsPage />;
    if (path === '/contact') return <ContactPage />;
    if (path === '/privacy') return <PrivacyPage />;
    return <HomePage />;
  };

  return (
    <div ref={appRef} className="min-h-dvh bg-[var(--color-bg-canvas)] text-[var(--color-ink-primary)]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {showIntroRef.current && (
        <OpeningIntro onRevealHero={handleRevealHero} onFinish={handleFinishIntro} />
      )}

      <Header />

      <main ref={mainRef} id="main-content" tabIndex={-1}>
        <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
          {renderPage()}
        </Suspense>
      </main>

      <FooterSection />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
