import { motion } from 'motion/react';
import { Star, Quote, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/mockData';

/**
 * Partner logos are pre-cropped, transparent PNGs (no background plate),
 * so they can sit directly on the page. `ratio` keeps the visual scale of
 * the original logo strip consistent from one logo to the next.
 */
interface PartnerLogo {
  name: string;
  file: string;
  ratio: number;
  tone?: string;
}

const PARTNERS: PartnerLogo[] = [
  { name: 'Mövenpick Hotels & Resorts', file: 'movenpick', ratio: 1 },
  { name: 'Mon Auxiliaire', file: 'auxiliaire', ratio: 0.88 },
  { name: 'Decathlon', file: 'decathlon', ratio: 0.96 },
  { name: 'Jumia', file: 'jumia', ratio: 0.72 },
  { name: "McDonald's", file: 'mcdonalds', ratio: 1.02, tone: 'brightness-[0.72] contrast-[1.35]' },
  { name: 'Renault', file: 'renault', ratio: 0.93 },
];

const SECTOR_TAGS = [
  'Automobile & Industrie',
  'Hôtellerie 5* & Restauration',
  'E-commerce & Grande Distribution',
  'Services & Sûreté',
];

export default function TestimonialsSection() {
  return (
    <section id="references" className="py-16 md:py-24 bg-white relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold text-[#E30613] tracking-widest uppercase bg-red-50 px-3 py-1 rounded-full">
            Témoignages &amp; Références
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-['Outfit',sans-serif] mt-3">
            Ils nous font <span className="text-[#E30613]">confiance</span>
          </h2>
          <p className="text-sm md:text-base text-slate-600 mt-2">
            La satisfaction de nos clients est notre plus grande réussite.
          </p>
        </div>

        {/* ── Trusted-by band: logos directly on the page, no cards, no plates ── */}
        <div className="mt-14 md:mt-16">
          {/* Divider label */}
          <div className="flex items-center gap-4 sm:gap-6 max-w-4xl mx-auto">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-200" />
            <div className="flex items-center gap-2 text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-[0.16em] sm:tracking-[0.2em] text-center">
              <ShieldCheck className="w-4 h-4 text-[#E30613] shrink-0" aria-hidden="true" />
              <span>Nos références clients &amp; partenaires de confiance</span>
            </div>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-200" />
          </div>

          {/* Logos */}
          <ul
            className="mt-10 sm:mt-12 grid grid-cols-3 md:grid-cols-6 items-center gap-x-4 sm:gap-x-8 gap-y-10 sm:gap-y-12 mx-auto"
            aria-label="Clients et partenaires de DATA Interim"
          >
            {PARTNERS.map((partner, idx) => (
              <motion.li
                key={partner.file}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="flex items-center justify-center"
              >
                <img
                  src={`/assets/partners/${partner.file}.png`}
                  alt={partner.name}
                  loading="lazy"
                  decoding="async"
                  style={{ height: `calc(${partner.ratio} * clamp(36px, 5.4vw, 70px))` }}
                  className={`w-auto max-w-full object-contain transition-transform duration-300 ease-out hover:scale-105 select-none ${
                    partner.tone ?? ''
                  }`}
                  draggable={false}
                />
              </motion.li>
            ))}
          </ul>

          {/* Sector tags — icon + label inline, no pill backgrounds */}
          <div className="mt-12 sm:mt-14 flex flex-wrap items-center justify-center gap-x-7 sm:gap-x-10 gap-y-3.5 text-[11px] sm:text-sm font-medium text-slate-600">
            {SECTOR_TAGS.map((tag) => (
              <span key={tag} className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" aria-hidden="true" />
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Divider before testimonials */}
        <div className="mt-16 md:mt-20 mb-12 md:mb-14 h-px bg-slate-100" />

        {/* Testimonials 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS_DATA.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-sm hover:shadow-xl hover:shadow-slate-200/60 hover:border-red-100 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Quote icon & stars */}
                <div className="flex items-center justify-between mb-4">
                  <Quote className="w-8 h-8 text-[#E30613]/30" aria-hidden="true" />
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                    ))}
                  </div>
                </div>

                {/* Content */}
                <p className="text-slate-700 text-sm leading-relaxed italic mb-6">
                  &ldquo;{t.content}&rdquo;
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-full bg-red-50 text-[#E30613] font-bold text-sm flex items-center justify-center shrink-0 font-['Outfit',sans-serif]">
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{t.name}</h4>
                  <p className="text-xs text-slate-500">
                    {t.role} · <span className="text-[#E30613] font-medium">{t.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
