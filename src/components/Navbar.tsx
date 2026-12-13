import { useState, useEffect } from 'react';
import { Phone, ArrowRight, Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import { PageViewMode } from '../types';

interface NavbarProps {
  currentView: PageViewMode;
  onNavigate: (view: PageViewMode, sectionId?: string) => void;
  onReplayOverture: () => void;
}

export default function Navbar({ currentView, onNavigate, onReplayOverture }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Accueil', view: 'landing' as PageViewMode, sectionId: 'hero' },
    {
      label: 'Nos services',
      view: 'services' as PageViewMode,
      sectionId: 'services',
      hasDropdown: true,
      dropdownItems: [
        { label: 'Surveillance & Sécurité', id: 'surveillance' },
        { label: 'Mise à disposition de personnel', id: 'mise-a-disposition' },
        { label: 'Ménage & Hygiène', id: 'menage' },
        { label: 'Intérim & Flexibilité RH', id: 'interim' },
      ],
    },
    { label: 'Qui sommes-nous', view: 'about' as PageViewMode, sectionId: 'apropos' },
    { label: "Offres d'emploi", view: 'jobs' as PageViewMode, sectionId: 'offres' },
    { label: 'Contact', view: 'contact' as PageViewMode, sectionId: 'contact' },
  ];

  const handleLinkClick = (view: PageViewMode, sectionId?: string) => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-3'
          : 'bg-white border-b border-slate-100 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Brand Wordmark / Logo */}
          <button
            onClick={() => handleLinkClick('landing', 'hero')}
            className="flex items-center gap-3 shrink-0 focus:outline-none group text-left cursor-pointer"
          >
            <img
              src="/assets/aistudio/Dala_Interim_Digital_Globe_Logo_aebbf765.png"
              alt="DATA Interim Logo"
              className="h-10 md:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </button>

          {/* Zone 2: 4-5 Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-slate-700">
            {navLinks.map((link) => {
              const isActive = currentView === link.view || (currentView === 'landing' && link.view === 'landing');

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <button
                      onClick={() => handleLinkClick(link.view, link.sectionId)}
                      className={`flex items-center gap-1.5 py-1 transition-colors whitespace-nowrap cursor-pointer ${
                        currentView === 'services'
                          ? 'text-[#E30613] font-semibold border-b-2 border-[#E30613]'
                          : 'hover:text-[#E30613]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          servicesDropdownOpen ? 'rotate-180 text-[#E30613]' : 'text-slate-400'
                        }`}
                      />
                    </button>

                    {/* Dropdown Menu */}
                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-100 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                        {link.dropdownItems?.map((subItem) => (
                          <button
                            key={subItem.id}
                            onClick={() => handleLinkClick('services', subItem.id)}
                            className="w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-medium text-slate-700 hover:bg-red-50 hover:text-[#E30613] transition-colors flex items-center justify-between group cursor-pointer"
                          >
                            <span>{subItem.label}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all text-[#E30613]" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={link.label}
                  onClick={() => handleLinkClick(link.view, link.sectionId)}
                  className={`py-1 transition-colors whitespace-nowrap cursor-pointer ${
                    isActive && currentView === link.view
                      ? 'text-[#E30613] font-semibold border-b-2 border-[#E30613]'
                      : 'hover:text-[#E30613]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Contact info + Overture replay button */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Phone link (desktop only) */}
            <a
              href="tel:+212522123456"
              className="hidden xl:flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-[#E30613] transition-colors py-2 px-3 rounded-lg hover:bg-slate-50"
            >
              <Phone className="w-3.5 h-3.5 text-[#E30613]" />
              <span>+212 5 22 12 34 56</span>
            </a>

            {/* Quick Overture Replay Icon */}
            <button
              onClick={onReplayOverture}
              title="Rejouer l'animation d'ouverture"
              className="hidden sm:flex items-center justify-center p-2 text-slate-400 hover:text-[#E30613] hover:bg-red-50 rounded-full transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
            </button>

            {/* Primary CTA Button */}
            <button
              onClick={() => handleLinkClick('contact', 'contact')}
              className="bg-[#E30613] hover:bg-red-700 active:scale-95 text-white font-semibold text-xs md:text-sm px-4 md:px-5 py-2.5 rounded-full shadow-sm hover:shadow transition-all duration-200 flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>Nous contacter</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:text-[#E30613] rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 shadow-xl animate-in fade-in duration-200">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleLinkClick(link.view, link.sectionId)}
                className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentView === link.view
                    ? 'bg-red-50 text-[#E30613] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-[#E30613]'
                }`}
              >
                {link.label}
              </button>
            ))}

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <a
                href="tel:+212522123456"
                className="flex items-center gap-2 text-sm font-semibold text-slate-700 px-3 py-2"
              >
                <Phone className="w-4 h-4 text-[#E30613]" />
                <span>+212 5 22 12 34 56</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onReplayOverture();
                }}
                className="flex items-center gap-2 text-sm text-slate-500 hover:text-[#E30613] px-3 py-1.5"
              >
                <Sparkles className="w-4 h-4 text-[#E30613]" />
                <span>Rejouer l&apos;ouverture</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
