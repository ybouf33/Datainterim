import { motion } from 'motion/react';
import {
  ArrowRight,
  Building2,
  MapPin,
  Award,
  Users2,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Scale,
  Sparkles,
} from 'lucide-react';

interface AboutSectionProps {
  onDiscoverMission: () => void;
  onContactClick: () => void;
}

export default function AboutSection({ onDiscoverMission, onContactClick }: AboutSectionProps) {
  const pillars = [
    {
      icon: <Award className="w-5 h-5 text-[#E30613]" />,
      title: 'Professionnalisme & Rigueur',
      desc: 'Sourcing ciblé, vérification systématique des antécédents et tests techniques d’aptitude pour garantir l’excellence de chaque profil.',
      badge: 'Sélection certifiée',
    },
    {
      icon: <Zap className="w-5 h-5 text-[#E30613]" />,
      title: 'Réactivité sous 24h à 48h',
      desc: 'Agences de proximité à Casablanca et Tanger avec une astreinte opérationnelle pour combler vos urgences et surcroîts d’activité.',
      badge: 'Délégation express',
    },
    {
      icon: <Scale className="w-5 h-5 text-[#E30613]" />,
      title: 'Sécurité Juridique 100%',
      desc: 'Conformité intégrale au Code du Travail marocain, prise en charge des déclarations CNSS/AMO et gestion de la paie sans aucun risque.',
      badge: 'Zéro litige',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#E30613]" />,
      title: 'Solutions Sur-Mesure',
      desc: 'Du travail temporaire ponctuel à l’externalisation globale de vos équipes, nous concevons des formules adaptées à votre budget.',
      badge: 'Flexibilité totale',
    },
  ];

  return (
    <section id="apropos" className="py-16 md:py-24 bg-[#FAFAFA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 md:space-y-28">
        {/* Full Redesign: Pourquoi choisir DATA Interim ? */}
        <div className="space-y-12">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#E30613] tracking-widest uppercase bg-red-50 px-3.5 py-1.5 rounded-full inline-block">
              Pourquoi choisir DATA Interim ?
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-['Outfit',sans-serif]">
              Un partenaire de confiance pour votre <span className="text-[#E30613]">réussite</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Acteur de référence du recrutement et du travail temporaire au Maroc, DATA Interim
              combine réactivité opérationnelle, rigueur déontologique et conformité juridique absolue.
            </p>
          </div>

          {/* Bento-style Layout: Visual Showcase on Left (5 cols) + 4 Pillars Grid on Right (7 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Visual Trust Card with Partnership Photo & Live Badges (5 cols) */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 flex flex-col justify-between bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-md relative overflow-hidden"
            >
              {/* Photo Container */}
              <div className="rounded-2xl overflow-hidden relative shadow-md h-64 sm:h-72 bg-slate-900">
                <img
                  src="/src/assets/images/business_partnership_handshake_1796935874510.jpg"
                  alt="Partenariat de confiance DATA Interim"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

                {/* Overlaid Pill Badge */}
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/60 shadow-sm flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#E30613]" />
                  <span className="text-[11px] font-bold text-slate-900">Partenariat durable</span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-xs font-bold">Engagement & Confiance Mutuelle</p>
                  <p className="text-[11px] text-slate-300">Plus de 200 entreprises accompagnées au Maroc</p>
                </div>
              </div>

              {/* Trust Metric Strip */}
              <div className="grid grid-cols-3 divide-x divide-slate-100 pt-5 mt-5 border-t border-slate-100 text-center">
                <div className="px-2">
                  <span className="block text-xl sm:text-2xl font-extrabold text-[#E30613] font-['Outfit',sans-serif] tabular-nums">
                    98%
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">Fidélité client</span>
                </div>
                <div className="px-2">
                  <span className="block text-xl sm:text-2xl font-extrabold text-[#E30613] font-['Outfit',sans-serif] tabular-nums">
                    &lt;48h
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">Délai moyen</span>
                </div>
                <div className="px-2">
                  <span className="block text-xl sm:text-2xl font-extrabold text-[#E30613] font-['Outfit',sans-serif] tabular-nums">
                    100%
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">Légal & CNSS</span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: 4 Pillar Cards in a 2x2 Grid (7 cols) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {pillars.map((pil, idx) => (
                <motion.div
                  key={pil.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-red-200 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-red-50 group-hover:bg-red-100 transition-colors flex items-center justify-center shrink-0">
                        {pil.icon}
                      </div>
                      <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                        {pil.badge}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-slate-900 group-hover:text-[#E30613] transition-colors font-['Outfit',sans-serif]">
                      {pil.title}
                    </h4>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {pil.desc}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Garanti par contrat</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="text-center pt-2">
            <button
              onClick={onContactClick}
              className="bg-[#E30613] hover:bg-red-700 active:scale-95 text-white font-bold text-xs sm:text-sm px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200 inline-flex items-center gap-2 group cursor-pointer"
            >
              <span>Découvrir nos solutions de recrutement</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Block 2: À propos de DATA Interim */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-10 border-t border-slate-200">
          {/* Text Info (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <span className="text-xs font-bold text-slate-500 tracking-widest uppercase">
                À propos
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Outfit',sans-serif] mt-1">
                À propos de <span className="text-[#E30613]">DATA Interim</span>
              </h3>
            </div>

            <p className="text-base text-slate-700 leading-relaxed">
              Spécialiste du <strong className="font-semibold text-slate-900">recrutement et du placement de personnel</strong>,
              DATA Interim vous accompagne dans la recherche de talents et la gestion de vos ressources humaines,
              avec un engagement constant pour la qualité et la performance.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm text-center">
                <Building2 className="w-6 h-6 text-[#E30613] mx-auto mb-1.5" />
                <span className="block text-lg font-bold text-slate-900 font-['Outfit',sans-serif]">2</span>
                <span className="text-xs text-slate-500">Agences régionales</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm text-center">
                <Users2 className="w-6 h-6 text-[#E30613] mx-auto mb-1.5" />
                <span className="block text-lg font-bold text-slate-900 font-['Outfit',sans-serif]">10k+</span>
                <span className="text-xs text-slate-500">Vivier candidats</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm text-center col-span-2 sm:col-span-1">
                <Award className="w-6 h-6 text-[#E30613] mx-auto mb-1.5" />
                <span className="block text-lg font-bold text-slate-900 font-['Outfit',sans-serif]">98%</span>
                <span className="text-xs text-slate-500">Satisfaction client</span>
              </div>
            </div>

            <div>
              <button
                onClick={onDiscoverMission}
                className="bg-[#E30613] hover:bg-red-700 active:scale-95 text-white font-bold text-sm px-6 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200 inline-flex items-center gap-2 group cursor-pointer"
              >
                <span>Découvrir notre mission</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>

          {/* Headquarters Image (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-slate-900 relative group">
              <img
                src="/src/assets/images/corporate_headquarters_building_1796935874925.jpg"
                alt="Siège DATA Interim Casablanca"
                referrerPolicy="no-referrer"
                className="w-full h-[320px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="flex items-center gap-1.5 text-xs text-red-300 font-medium mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Casablanca & Tanger</span>
                </div>
                <h4 className="text-base font-bold">DATA Interim Maroc</h4>
                <p className="text-xs text-slate-300">Des infrastructures modernes pour accueillir candidats et partenaires.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
