import { useState, useEffect } from 'react';
import { PageViewMode } from './types';
import OvertureAnimation from './components/OvertureAnimation';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ValuesSection from './components/ValuesSection';
import ServicesSection from './components/ServicesSection';
import SectorsSection from './components/SectorsSection';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import JobsSection from './components/JobsSection';
import ContactSection from './components/ContactSection';
import ConfirmationView from './components/ConfirmationView';
import DedicatedPagesView from './components/DedicatedPagesView';
import Footer from './components/Footer';
import { ArrowUp } from 'lucide-react';

export default function App() {
  const [showOverture, setShowOverture] = useState<boolean>(true);
  const [currentView, setCurrentView] = useState<PageViewMode>('landing');
  const [confirmationInfo, setConfirmationInfo] = useState<{ title: string; message: string }>({
    title: 'Merci pour votre candidature !',
    message: 'Votre demande a bien été envoyée. Notre équipe vous contactera dans les plus brefs délais.',
  });
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Monitor scroll for back to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (view: PageViewMode, sectionId?: string) => {
    setCurrentView(view);

    // If staying on or switching to landing page with an anchor
    if (view === 'landing' || view === currentView) {
      if (sectionId) {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleApplicationSuccess = (jobOrServiceName?: string) => {
    setConfirmationInfo({
      title: jobOrServiceName
        ? `Merci pour votre candidature : ${jobOrServiceName} !`
        : 'Merci pour votre demande !',
      message:
        'Votre dossier a bien été transmis à nos chargés de recrutement. Notre équipe prendra contact avec vous sous 24 à 48 heures.',
    });
    setCurrentView('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactSuccess = (formData: { name: string; email: string; demandType: string }) => {
    setConfirmationInfo({
      title: `Merci ${formData.name} !`,
      message: `Votre demande concernant "${formData.demandType}" a bien été enregistrée. Nous vous contacterons à l'adresse ${formData.email} dans les plus brefs délais.`,
    });
    setCurrentView('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#E30613] selection:text-white">
      {/* Overture Animation on initial load or replayed on demand */}
      {showOverture && (
        <OvertureAnimation onComplete={() => setShowOverture(false)} />
      )}

      {/* Navigation Bar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        onReplayOverture={() => setShowOverture(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentView === 'confirmation' ? (
          <ConfirmationView
            title={confirmationInfo.title}
            message={confirmationInfo.message}
            onReturnHome={() => handleNavigate('landing', 'hero')}
          />
        ) : currentView !== 'landing' ? (
          <DedicatedPagesView
            view={currentView}
            onNavigate={handleNavigate}
            onApplicationSuccess={handleApplicationSuccess}
          />
        ) : (
          /* COMPLETE MASTER LANDING PAGE */
          <>
            <HeroSection
              onDiscoverServices={() => handleNavigate('landing', 'services')}
              onContactClick={() => handleNavigate('landing', 'contact')}
            />

            <ValuesSection />

            <ServicesSection
              onLearnMoreClick={() => handleNavigate('services')}
              onContactClick={() => {
                handleNavigate('landing', 'contact');
              }}
            />

            <SectorsSection
              onContactSector={(sector) => {
                handleNavigate('landing', 'contact');
              }}
            />

            <AboutSection
              onDiscoverMission={() => handleNavigate('about')}
              onContactClick={() => handleNavigate('landing', 'contact')}
            />

            <TestimonialsSection />

            <JobsSection
              onApplicationSuccess={handleApplicationSuccess}
              onSpontaneousApply={() => handleNavigate('landing', 'contact')}
            />

            <ContactSection onSuccessSubmit={handleContactSuccess} />
          </>
        )}
      </main>

      {/* Back to top button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          title="Haut de page"
          className="fixed bottom-4 right-4 z-40 p-3 rounded-full bg-[#E30613] text-white shadow-lg hover:bg-red-700 transition-all duration-200 cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
