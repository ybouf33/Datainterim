import { motion } from 'motion/react';
import { Star, Quote, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/mockData';

export default function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold text-[#E30613] tracking-widest uppercase bg-red-50 px-3 py-1 rounded-full">
            Témoignages & Références
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-['Outfit',sans-serif] mt-3">
            Ils nous font <span className="text-[#E30613]">confiance</span>
          </h2>
          <p className="text-sm md:text-base text-slate-600 mt-2">
            La satisfaction de nos clients est notre plus grande réussite.
          </p>
        </div>

        {/* Official Partner Logo Strip from datainterim.com */}
        <div className="bg-[#FAFAFA] rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm text-center space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4 text-[#E30613]" />
            <span>Nos références clients & partenaires de confiance</span>
          </div>

          {/* Official Partner Logo banner from user attachment */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-100 max-w-5xl mx-auto overflow-hidden">
            <img
              src="/assets/aistudio/_13F075AF-55EF-4C28-9028-D5CC5EE2CB87__286cebb0.png"
              alt="Partenaires DATA Interim : Mövenpick, Mon Auxiliaire, Decathlon, Jumia, McDonald's, Renault"
              className="w-full h-auto max-h-16 sm:max-h-20 object-contain mx-auto"
            />
          </div>

          {/* Sector badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 pt-2 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-slate-200/60 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              Automobile & Industrie
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-slate-200/60 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              Hôtellerie 5* & Restauration
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-slate-200/60 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              E-commerce & Grande Distribution
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-slate-200/60 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              Services & Sûreté
            </span>
          </div>
        </div>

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
              className="bg-[#FAFAFA] rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-xl hover:border-red-100 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Quote icon & stars */}
                <div className="flex items-center justify-between mb-4">
                  <Quote className="w-8 h-8 text-[#E30613]/30" />
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Content */}
                <p className="text-slate-700 text-sm leading-relaxed italic mb-6">
                  &ldquo;{t.content}&rdquo;
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-200/60">
                <div className="w-10 h-10 rounded-full bg-red-100 text-[#E30613] font-bold text-sm flex items-center justify-center shrink-0 font-['Outfit',sans-serif]">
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
