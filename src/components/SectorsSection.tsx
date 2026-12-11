import { motion } from 'motion/react';
import {
  Building2,
  UtensilsCrossed,
  Truck,
  Car,
  ShoppingBag,
  Shield,
  HeartHandshake,
  ArrowRight,
  Check,
} from 'lucide-react';

interface SectorsSectionProps {
  onContactSector: (sectorName: string) => void;
}

export default function SectorsSection({ onContactSector }: SectorsSectionProps) {
  const sectors = [
    {
      id: 'industrie',
      title: 'Industrie & Automobile',
      clients: 'Renault · Sous-traitants aéronautiques',
      icon: <Car className="w-6 h-6 text-[#E30613]" />,
      desc: 'Délégation d’opérateurs de chaîne, techniciens de maintenance industrielle et conducteurs de lignes.',
      roles: ['Opérateurs de fabrication', 'Techniciens électromécaniques', 'Contrôleurs qualité ISO'],
      color: 'bg-red-50 text-[#E30613]',
    },
    {
      id: 'hotellerie',
      title: 'Hôtellerie & Restauration',
      clients: 'Mövenpick · McDonald’s · Chaînes internationales',
      icon: <UtensilsCrossed className="w-6 h-6 text-[#E30613]" />,
      desc: 'Personnel qualifié et soigné pour établissements hôteliers 5 étoiles et restauration de prestige.',
      roles: ['Serveurs & Chefs de rang', 'Commis de cuisine & Plongeurs', 'Personnel d’étage & Accueil'],
      color: 'bg-red-50 text-[#E30613]',
    },
    {
      id: 'ecommerce',
      title: 'E-commerce & Logistique',
      clients: 'Jumia · Plateformes de distribution',
      icon: <Truck className="w-6 h-6 text-[#E30613]" />,
      desc: 'Équipes opérationnelles flexibles pour absorber vos pics de commandes et garantir vos livraisons.',
      roles: ['Préparateurs de commandes', 'Caristes certifiés', 'Agents de tri & Manutentionnaires'],
      color: 'bg-red-50 text-[#E30613]',
    },
    {
      id: 'retail',
      title: 'Grande Distribution & Retail',
      clients: 'Decathlon · Enseignes spécialisées',
      icon: <ShoppingBag className="w-6 h-6 text-[#E30613]" />,
      desc: 'Renfort immédiat en surface de vente et entrepôt pour vos ouvertures et périodes de forte affluence.',
      roles: ['Conseillers de vente', 'Hôtes & Hôtesses de caisse', 'Merchandisers & Inventoriistes'],
      color: 'bg-red-50 text-[#E30613]',
    },
    {
      id: 'securite',
      title: 'Sécurité & Surveillance 24/7',
      clients: 'Bureaux tertiaires · Sites logistiques · Résidences',
      icon: <Shield className="w-6 h-6 text-[#E30613]" />,
      desc: 'Protection continue de vos biens et collaborateurs par des agents rigoureusement formés et encadrés.',
      roles: ['Agents de surveillance', 'Rondiers & Contrôleurs d’accès', 'Agents de sécurité incendie'],
      color: 'bg-red-50 text-[#E30613]',
    },
    {
      id: 'services',
      title: 'Services, Santé & Entretien',
      clients: 'Mon Auxiliaire · Établissements de santé',
      icon: <HeartHandshake className="w-6 h-6 text-[#E30613]" />,
      desc: 'Mise à disposition de personnel dévoué pour l’aide aux personnes, le ménage et l’hygiène certifiée.',
      roles: ['Auxiliaires de vie', 'Agents d’entretien spécialisés', 'Personnel de maison qualifié'],
      color: 'bg-red-50 text-[#E30613]',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-[#E30613] tracking-widest uppercase bg-red-50 px-3.5 py-1.5 rounded-full inline-block">
            Domaines d&apos;intervention
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-['Outfit',sans-serif]">
            Nos secteurs d&apos;<span className="text-[#E30613]">activité</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            DATA Interim accompagne les fleurons de l&apos;économie marocaine à travers des solutions
            de recrutement et de mise à disposition de personnel sur mesure.
          </p>
        </div>

        {/* 6 Sectors Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map((sec, idx) => (
            <motion.div
              key={sec.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="bg-[#FAFAFA] rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-red-200 transition-all flex flex-col justify-between group relative"
            >
              <div className="space-y-4">
                {/* Header row with icon + client tag */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0 border border-slate-100 group-hover:scale-105 transition-transform">
                    {sec.icon}
                  </div>
                  <span className="text-[11px] font-bold text-slate-500 bg-white px-2.5 py-1 rounded-md border border-slate-200/60 max-w-[190px] truncate">
                    {sec.clients}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 font-['Outfit',sans-serif] group-hover:text-[#E30613] transition-colors">
                  {sec.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed">{sec.desc}</p>

                {/* Roles list */}
                <div className="pt-2 border-t border-slate-200/60 space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                    Profils types délégués :
                  </span>
                  {sec.roles.map((r, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                      <Check className="w-3.5 h-3.5 text-[#E30613] shrink-0" />
                      <span>{r}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action */}
              <div className="pt-5 mt-4 border-t border-slate-200/60">
                <button
                  onClick={() => onContactSector(sec.title)}
                  className="w-full text-xs font-bold text-[#E30613] hover:text-red-700 flex items-center justify-between group/btn cursor-pointer"
                >
                  <span>Recruter dans ce secteur</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Enterprise Call to Action */}
        <div className="bg-gradient-to-r from-slate-900 to-[#1e232d] rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-red-400">
              Entreprises & DRH
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-['Outfit',sans-serif]">
              Vous avez un besoin urgent de renfort en personnel ?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Nos consultants dédiés vous soumettent des profils qualifiés et disponibles sous 24 à 48 heures.
            </p>
          </div>

          <button
            onClick={() => onContactSector('Entreprise - Devis rapide')}
            className="bg-[#E30613] hover:bg-red-700 active:scale-95 text-white font-bold text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-lg shadow-red-600/30 transition-all shrink-0 cursor-pointer whitespace-nowrap"
          >
            Demander un devis personnalisé →
          </button>
        </div>
      </div>
    </section>
  );
}
