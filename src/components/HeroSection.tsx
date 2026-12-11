import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowRight, Handshake, Users, Briefcase } from 'lucide-react';
import { STATS_DATA } from '../data/mockData';

interface HeroSectionProps {
  onDiscoverServices: () => void;
  onContactClick: () => void;
}

export default function HeroSection({
  onDiscoverServices,
  onContactClick,
}: HeroSectionProps) {
  // Stats counter animated logic
  const statsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(statsRef, { once: true, margin: '-40px' });
  const [counts, setCounts] = useState<number[]>([0, 0, 0]);

  useEffect(() => {
    if (!isInView) return;

    const targets = STATS_DATA.map((s) => s.count);
    const duration = 1500;
    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      setCounts(targets.map((target) => Math.floor(easeProgress * target)));

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCounts(targets);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [isInView]);

  return (
    <section id="hero" className="relative pt-24 sm:pt-28 md:pt-32 pb-0 bg-white overflow-hidden">
      {/* Background container: Full continuous hero banner */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Subtle geometric polygon / facet shapes on bottom-left as in mockup */}
        <div className="absolute bottom-0 left-0 w-96 h-80 opacity-40">
          <svg viewBox="0 0 350 300" fill="none" className="w-full h-full text-slate-100">
            <polygon points="0,300 120,220 220,300" fill="#f1f5f9" />
            <polygon points="0,300 0,180 120,220" fill="#e2e8f0" opacity="0.6" />
            <polygon points="120,220 220,300 320,260" fill="#f8fafc" />
            <polygon points="120,220 320,260 260,170" fill="#f1f5f9" opacity="0.5" />
          </svg>
        </div>

        {/* Center-left exact watermark logo: DATA Interim with globe & typography */}
        <div className="absolute top-[44%] left-[36%] -translate-y-1/2 -translate-x-1/2 opacity-[0.06] pointer-events-none hidden md:block">
          <img
            src="/assets/aistudio/Gray_Pixel_Globe_DALA_Interim_Logo_af0b9245.png"
            alt="DATA Interim Logo Watermark"
            className="w-[420px] lg:w-[480px] h-auto object-contain"
          />
        </div>

        {/* Full Team Image positioned on the right half, seamlessly blended into the background */}
        <div className="absolute right-0 top-0 bottom-0 w-full sm:w-4/5 lg:w-[58%] h-full flex justify-end">
          <div className="relative w-full h-full">
            <img
              src="/assets/aistudio/hero_team_no_stats.png"
              alt="Équipe de recrutement DATA Interim"
              className="w-full h-full object-cover sm:object-contain object-right-top"
              style={{
                // Smooth mask on the left so image blends seamlessly into the white text area
                maskImage: 'linear-gradient(to right, transparent 0%, black 18%, black 100%)',
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 18%, black 100%)',
              }}
            />
          </div>
        </div>

        {/* Subtle white-to-transparent scrim on left for mobile legibility */}
        <div className="absolute inset-y-0 left-0 w-full lg:w-1/2 bg-gradient-to-r from-white via-white/95 to-transparent pointer-events-none lg:hidden" />
      </div>

      {/* Hero Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[380px] sm:min-h-[440px] lg:min-h-[480px]">
          {/* Left Column: Headlines & Actions (7 cols) */}
          <div className="lg:col-span-7 py-6 sm:py-10 space-y-5 md:space-y-6">
            {/* Main Headline exact from mockup */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-900 leading-[1.12] font-['Outfit',sans-serif]"
              style={{ textWrap: 'balance' }}
            >
              CONFIEZ-NOUS <br />
              VOS RECRUTEMENTS, <br />
              <span className="text-[#E30613]">ON SE CHARGE DE TOUT !</span>
            </motion.h1>

            {/* Subtitle exact copy from mockup */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-sm sm:text-base md:text-lg text-slate-600 max-w-lg leading-relaxed font-normal"
            >
              DATA Interim, votre partenaire de confiance <br className="hidden sm:inline" />
              pour le recrutement et la mise à disposition de personnel.
            </motion.p>

            {/* The 2 CTA Buttons exact from mockup */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              {/* Button 1: Découvrir nos services → */}
              <button
                onClick={onDiscoverServices}
                className="bg-[#E30613] hover:bg-red-700 active:scale-95 text-white font-bold text-xs sm:text-sm px-6 sm:px-7 py-3 rounded-full shadow-md shadow-red-600/20 hover:shadow-red-600/35 transition-all duration-200 flex items-center gap-2 group cursor-pointer"
              >
                <span>Découvrir nos services</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              {/* Button 2: Nous contacter */}
              <button
                onClick={onContactClick}
                className="bg-white hover:bg-slate-50 active:scale-95 text-slate-800 font-semibold text-xs sm:text-sm px-6 sm:px-7 py-3 rounded-full border border-slate-300 hover:border-slate-400 shadow-sm transition-all duration-200 cursor-pointer"
              >
                Nous contacter
              </button>
            </motion.div>
          </div>

          {/* Right column placeholder for layout spacing on large screens */}
          <div className="hidden lg:block lg:col-span-5 h-full pointer-events-none" />
        </div>

        {/* Floating Bottom Actions / Stats Strip: directly in front at bottom of hero section */}
        <div ref={statsRef} className="relative z-30 pt-6 pb-4 sm:pt-8 -mb-10 sm:-mb-14">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="bg-white rounded-2xl md:rounded-3xl shadow-xl shadow-slate-200/80 border border-slate-100 p-4 sm:p-6 md:p-7 max-w-5xl mx-auto"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
              {/* Stat 1: +19 Contrats signés */}
              <div className="flex items-center justify-center gap-4 py-3 sm:py-1 px-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-red-50 flex items-center justify-center shrink-0">
                  <Handshake className="w-7 h-7 text-[#E30613]" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#E30613] tracking-tight font-['Outfit',sans-serif] tabular-nums">
                    +{counts[0]}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-700">
                    Contrats signés
                  </div>
                </div>
              </div>

              {/* Stat 2: +200 Clients satisfaits */}
              <div className="flex items-center justify-center gap-4 py-3 sm:py-1 px-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-slate-100 flex items-center justify-center shrink-0">
                  <Users className="w-7 h-7 text-slate-700" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#E30613] tracking-tight font-['Outfit',sans-serif] tabular-nums">
                    +{counts[1]}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-700">
                    Clients satisfaits
                  </div>
                </div>
              </div>

              {/* Stat 3: +250 Missions accomplies */}
              <div className="flex items-center justify-center gap-4 py-3 sm:py-1 px-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-red-50 flex items-center justify-center shrink-0">
                  <Briefcase className="w-7 h-7 text-[#E30613]" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#E30613] tracking-tight font-['Outfit',sans-serif] tabular-nums">
                    +{counts[2]}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-700">
                    Missions accomplies
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
