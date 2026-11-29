import { AboutPreviewSection } from '../components/AboutPreviewSection';
import { AppointmentBand } from '../components/AppointmentBand';
import { CarePhilosophySection } from '../components/CarePhilosophySection';
import { ContactLocationSection } from '../components/ContactLocationSection';
import { DoctorsShowcaseSection } from '../components/DoctorsShowcaseSection';
import { HeroSection } from '../components/HeroSection';
import { SpecialtyDiscoverySection } from '../components/SpecialtyDiscoverySection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <SpecialtyDiscoverySection />
      <AboutPreviewSection />
      <DoctorsShowcaseSection />
      <CarePhilosophySection />
      <AppointmentBand />
      <ContactLocationSection />
    </>
  );
}
