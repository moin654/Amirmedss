import { useEffect, useState } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { MedicationOrganization } from './components/MedicationOrganization';
import { HowItWorks } from './components/HowItWorks';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ServiceAreas } from './components/ServiceAreas';
import { FAQ } from './components/FAQ';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { initAmirMedsAnimations } from './utils/animations';
import type { ServiceType } from './lib/validation';

export default function App() {
  const [selectedServiceType, setSelectedServiceType] = useState<ServiceType>(
    'Online Pharmacy Order'
  );
  const [prefilledArea, setPrefilledArea] = useState('');

  useEffect(() => {
    const cleanup = initAmirMedsAnimations();
    return cleanup;
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestWithService = (serviceType: ServiceType) => {
    setSelectedServiceType(serviceType);
    scrollToSection('contact');
  };

  const handleAreaSelectedForOrder = (area: string) => {
    setPrefilledArea(area);
    scrollToSection('contact');
  };

  return (
    <div className="relative min-h-screen bg-[#F8FAF9] text-[#354052]">
      <AmbientBackground />

      <div className="relative z-10">
        <Navbar onOrderClick={() => handleRequestWithService('Online Pharmacy Order')} />

        <main>
          <Hero
            onOrderClick={() => handleRequestWithService('Online Pharmacy Order')}
            onExploreServices={() => scrollToSection('services')}
          />

          <About />

          <Services onSelectService={handleRequestWithService} />

          <MedicationOrganization
            onGetStarted={() =>
              handleRequestWithService('Daily Pill Box Organization')
            }
          />

          <HowItWorks
            onStartOrder={() => handleRequestWithService('Prescription Sharing')}
          />

          <WhyChooseUs />

          <ServiceAreas onAreaSelectedForOrder={handleAreaSelectedForOrder} />

          <FAQ />

          <ContactForm
            selectedServiceType={selectedServiceType}
            prefilledArea={prefilledArea}
          />
        </main>

        <Footer />
      </div>
    </div>
  );
}
