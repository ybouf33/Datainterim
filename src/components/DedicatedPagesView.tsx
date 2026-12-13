import { motion } from 'motion/react';
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Star,
  Check,
  ChevronRight,
  MapPin,
  Clock,
  Phone,
  Mail,
  Award,
} from 'lucide-react';
import { PageViewMode } from '../types';
import { SERVICES_DATA, VALUES_DATA } from '../data/mockData';
import JobsSection from './JobsSection';
import ContactSection from './ContactSection';

interface DedicatedPagesViewProps {
  view: PageViewMode;
  onNavigate: (view: PageViewMode, sectionId?: string) => void;
  onApplicationSuccess: (jobTitle?: string) => void;
}

export default function DedicatedPagesView({
  view,
  onNavigate,
  onApplicationSuccess,
}: DedicatedPagesViewProps) {
  // Breadcrumb helper
  const getBreadcrumbName = () => {
    switch (view) {
      case 'services':
        return 'Nos services';
      case 'about':
        return 'À propos';
      case 'jobs':
        return "Offres d'emploi";
      case 'contact':
        return 'Contact';
      default:
        return '';
    }
  };

  return (
    <div className="pt-24 pb-16 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb matching mockup: "Accueil > Nos services" */}
        <div className="flex items-center gap-2 text-xs text-slate-500 py-4 mb-4">
          <button
            onClick={() => onNavigate('landing')}
            className="hover:text-[#E30613] transition-colors cursor-pointer"
          >
            Accueil
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#E30613] font-semibold">{getBreadcrumbName()}</span>
        </div>

        {/* -------------------- PAGE SERVICES -------------------- */}
        {view === 'services' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-16"
          >
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
                Nos <span className="text-[#E30613]">Services</span>
              </h1>
              <p className="text-slate-600 text-sm sm:text-base mt-3">
                Des solutions sur mesure pour répondre à tous vos besoins en personnel.
              </p>
            </div>

            {/* 4 Service Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES_DATA.map((s) => (
                <div
                  key={s.id}
                  className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-lg transition-all text-center flex flex-col items-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center mb-4">
                    <ShieldCheck className="w-8 h-8 text-[#E30613]" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 font-['Outfit',sans-serif]">
                    {s.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{s.shortDesc}</p>
                  <button
                    onClick={() => onNavigate('contact')}
                    className="text-xs font-bold text-[#E30613] hover:underline mt-auto cursor-pointer"
                  >
                    Demander un devis →
                  </button>
                </div>
              ))}
            </div>

            {/* Une expertise reconnue with Security Guard Photo */}
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-md">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 rounded-2xl overflow-hidden shadow-lg h-80 relative">
                  <img
                    src="/src/assets/images/security_professional_officer_1796935875820.jpg"
                    alt="Agent de sécurité DATA Interim"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-xs font-bold uppercase tracking-wider text-red-300">
                      Surveillance & Sûreté
                    </span>
                    <h4 className="text-base font-bold">Agents qualifiés et assermentés</h4>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <span className="text-xs font-bold text-[#E30613] uppercase tracking-wider bg-red-50 px-3 py-1 rounded-full">
                    Savoir-faire RH
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
                    Une expertise reconnue
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Avec DATA Interim, bénéficiez d&apos;un accompagnement professionnel et d&apos;une
                    équipe expérimentée pour répondre à tous vos besoins en personnel.
                  </p>

                  <div className="space-y-2.5 pt-2">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700">
                      <Check className="w-4 h-4 text-[#E30613]" />
                      <span>Qualité et sérieux</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700">
                      <Check className="w-4 h-4 text-[#E30613]" />
                      <span>Flexibilité et réactivité</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700">
                      <Check className="w-4 h-4 text-[#E30613]" />
                      <span>Proximité avec nos clients</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => onNavigate('contact')}
                      className="bg-[#E30613] hover:bg-red-700 active:scale-95 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-all inline-flex items-center gap-2 cursor-pointer shadow-sm"
                    >
                      <span>Nous contacter</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Section: Nos engagements */}
            <div className="pt-8 text-center">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit',sans-serif] mb-2">
                Nos <span className="text-[#E30613]">engagements</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-8">Votre satisfaction, notre priorité.</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mb-3">
                    <ShieldCheck className="w-7 h-7 text-[#E30613]" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900">Fiabilité</h4>
                  <p className="text-xs text-slate-500 mt-1">Processus stricts et personnel contrôlé</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mb-3">
                    <Zap className="w-7 h-7 text-[#E30613]" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900">Réactivité</h4>
                  <p className="text-xs text-slate-500 mt-1">Délégation sous 24h à 48h</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mb-3">
                    <Star className="w-7 h-7 text-[#E30613]" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900">Qualité</h4>
                  <p className="text-xs text-slate-500 mt-1">Suivi continu et satisfaction garantie</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* -------------------- PAGE A PROPOS -------------------- */}
        {view === 'about' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-16"
          >
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
                À propos de <span className="text-[#E30613]">DATA Interim</span>
              </h1>
              <p className="text-slate-600 text-sm sm:text-base mt-3">
                Une agence engagée à vos côtés pour le développement de vos équipes.
              </p>
            </div>

            {/* Corporate Building Showcase Banner */}
            <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-slate-900 relative h-72 sm:h-96">
              <img
                src="/src/assets/images/corporate_headquarters_building_1796935874925.jpg"
                alt="Siège DATA Interim"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white max-w-xl">
                <span className="text-xs font-bold text-red-400 uppercase tracking-widest">
                  Casablanca · Tanger
                </span>
                <h3 className="text-xl sm:text-2xl font-bold mt-1">Présence nationale au Maroc</h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Deux agences stratégiques au cœur des bassins industriels et tertiaires du Royaume.
                </p>
              </div>
            </div>

            {/* Notre mission block */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white p-8 sm:p-10 rounded-3xl border border-slate-200">
              <div className="space-y-4">
                <span className="text-xs font-bold text-[#E30613] uppercase tracking-wider bg-red-50 px-3 py-1 rounded-full">
                  Notre Vision
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
                  Notre mission
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Accompagner nos clients dans la recherche de talents et la gestion de leurs
                  ressources humaines, en leur offrant des solutions de recrutement et d&apos;intérim
                  fiables, réactives et adaptées à leurs réalités opérationnelles.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-[#E30613]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Excellence opérationnelle</h4>
                    <p className="text-xs text-slate-500">
                      Audit préalable de chaque besoin client
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5 text-[#E30613]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Sécurité juridique</h4>
                    <p className="text-xs text-slate-500">
                      Conformité intégrale au Code du Travail
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Nos valeurs 3 cards */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 text-center mb-8 font-['Outfit',sans-serif]">
                Nos <span className="text-[#E30613]">valeurs</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {VALUES_DATA.map((v) => (
                  <div
                    key={v.id}
                    className="bg-white p-6 rounded-2xl border border-slate-100 text-center shadow-sm"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4">
                      <ShieldCheck className="w-7 h-7 text-[#E30613]" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">{v.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{v.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Banner matching mockup */}
            <div className="bg-gradient-to-r from-slate-900 to-[#1f242d] rounded-3xl p-8 sm:p-12 text-white text-center space-y-4 shadow-xl">
              <h3 className="text-2xl sm:text-3xl font-extrabold font-['Outfit',sans-serif]">
                Ensemble, construisons votre réussite
              </h3>
              <p className="text-sm text-slate-300 max-w-lg mx-auto">
                Faites confiance à DATA Interim pour vos besoins en personnel et recrutement.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('landing')}
                  className="bg-[#E30613] hover:bg-red-600 active:scale-95 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-all inline-flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Retour à l&apos;accueil</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* -------------------- PAGE OFFRES D'EMPLOI -------------------- */}
        {view === 'jobs' && (
          <JobsSection
            onApplicationSuccess={onApplicationSuccess}
            onSpontaneousApply={() => onNavigate('contact')}
          />
        )}

        {/* -------------------- PAGE CONTACT -------------------- */}
        {view === 'contact' && (
          <div className="space-y-12">
            <ContactSection onSuccessSubmit={() => onApplicationSuccess()} />

            {/* Office details and Maps preview */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md">
              <h3 className="text-xl font-bold text-slate-900 mb-6 font-['Outfit',sans-serif]">
                Nos implantations géographiques
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-2">
                    <MapPin className="w-4 h-4 text-[#E30613]" />
                    <span>Agence Casablanca (Siège)</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-2">123 Avenue Hassan II, Casablanca, Maroc</p>
                  <p className="text-xs text-slate-500">Tél : +212 5 22 12 34 56</p>
                  <p className="text-xs text-slate-500">Email : contact@datainterim.com</p>
                </div>

                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-2">
                    <MapPin className="w-4 h-4 text-[#E30613]" />
                    <span>Agence Tanger</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-2">
                    Mall Ibn Batouta Bureaux, 25 Av. Youssef Ibn Tachfine, Tanger
                  </p>
                  <p className="text-xs text-slate-500">Fixe : +212 5 31 400 500</p>
                  <p className="text-xs text-slate-500">GSM : +212 6 49 49 11 99</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
