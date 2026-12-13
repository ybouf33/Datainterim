import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Shield, Users, Home, Clock, Check, X } from 'lucide-react';
import { SERVICES_DATA } from '../data/mockData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onLearnMoreClick: () => void;
  onContactClick: (serviceTitle?: string) => void;
}

export default function ServicesSection({ onLearnMoreClick, onContactClick }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Modal UX: close on Escape and lock background scrolling while open
  useEffect(() => {
    if (!selectedService) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedService(null);
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedService]);

  const getServiceIcon = (name: string) => {
    switch (name) {
      case 'shield':
        return <Shield className="w-9 h-9 text-[#E30613]" />;
      case 'users':
        return <Users className="w-9 h-9 text-[#E30613]" />;
      case 'home':
        return <Home className="w-9 h-9 text-[#E30613]" />;
      case 'clock':
        return <Clock className="w-9 h-9 text-[#E30613]" />;
      default:
        return <Shield className="w-9 h-9 text-[#E30613]" />;
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Title and subtitle ON TOP */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-[#E30613] tracking-widest uppercase bg-red-50 px-3.5 py-1.5 rounded-full inline-block">
            Solutions RH & Sûreté
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-['Outfit',sans-serif]">
            Nos <span className="text-[#E30613]">Services</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Une gamme complète de services pour répondre à tous vos besoins en personnel, avec
            rigueur, flexibilité et réactivité sur l&apos;ensemble du territoire marocain.
          </p>

          <div className="pt-2">
            <button
              onClick={onLearnMoreClick}
              className="inline-flex items-center gap-2 bg-[#E30613] hover:bg-red-700 active:scale-95 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer group"
            >
              <span>En savoir plus</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* ALL CARDS IN BOTTOM IN ONE LINE (4 columns in a single row on desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((srv, idx) => (
            <motion.div
              key={srv.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelectedService(srv)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelectedService(srv);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Voir les détails du service : ${srv.title}`}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-red-200 focus-visible:shadow-xl transition-all duration-300 flex flex-col items-center text-center cursor-pointer group relative overflow-hidden"
            >
              {/* Subtle red hover line on top */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#E30613] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              {/* Icon Container */}
              <div className="w-18 h-18 rounded-2xl bg-red-50 group-hover:bg-red-100 transition-colors duration-200 flex items-center justify-center mb-5 shrink-0">
                {getServiceIcon(srv.iconName)}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-slate-900 mb-2 font-['Outfit',sans-serif] group-hover:text-[#E30613] transition-colors">
                {srv.title}
              </h3>

              {/* Short Description */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5 min-h-[2.75rem] flex-1">
                {srv.shortDesc}
              </p>

              {/* Action Link */}
              <span className="text-xs font-semibold text-[#E30613] inline-flex items-center gap-1 group-hover:underline mt-auto">
                Voir les détails
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setSelectedService(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-2xl relative border border-slate-100"
            >
              <button
                onClick={() => setSelectedService(null)}
                aria-label="Fermer la fenêtre"
                className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center shrink-0">
                  {getServiceIcon(selectedService.iconName)}
                </div>
                <div>
                  <span className="text-xs font-bold text-[#E30613] uppercase tracking-wide">
                    {selectedService.tag}
                  </span>
                  <h3 id="service-modal-title" className="text-2xl font-bold text-slate-900 font-['Outfit',sans-serif]">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                {selectedService.fullDesc}
              </p>

              <div className="space-y-2.5 mb-8">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Nos engagements inclus :
                </h4>
                {selectedService.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <Check className="w-4 h-4 text-[#E30613] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    const title = selectedService.title;
                    setSelectedService(null);
                    onContactClick(title);
                  }}
                  className="flex-1 bg-[#E30613] hover:bg-red-700 active:scale-95 text-white font-bold text-sm py-3 px-5 rounded-full text-center transition-all cursor-pointer shadow-md"
                >
                  Demander un devis
                </button>
                <button
                  onClick={() => setSelectedService(null)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm py-3 px-5 rounded-full transition-colors cursor-pointer"
                >
                  Fermer
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
