import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Handshake, Users, Briefcase } from 'lucide-react';
import { STATS_DATA } from '../data/mockData';

export default function StatsCounter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-50px' });

  const [counts, setCounts] = useState<number[]>([0, 0, 0]);

  useEffect(() => {
    if (!isInView) return;

    const targets = STATS_DATA.map((s) => s.count);
    const duration = 1600; // ms
    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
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

  const icons = [
    <Handshake key="hs" className="w-8 h-8 md:w-9 md:h-9 text-[#E30613]" />,
    <Users key="usr" className="w-8 h-8 md:w-9 md:h-9 text-[#E30613]" />,
    <Briefcase key="bc" className="w-8 h-8 md:w-9 md:h-9 text-[#E30613]" />,
  ];

  return (
    <section className="relative z-20 -mt-8 sm:-mt-12 mb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl md:rounded-3xl shadow-xl shadow-slate-200/70 border border-slate-100 p-6 md:p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            {STATS_DATA.map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex items-center justify-center gap-4 py-4 md:py-2 px-4 ${
                  idx === 0 ? 'pt-0 md:pt-2' : ''
                }`}
              >
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-red-50 flex items-center justify-center shrink-0">
                  {icons[idx]}
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-extrabold text-[#E30613] tracking-tight font-['Outfit',sans-serif] tabular-nums">
                    +{counts[idx]}
                  </div>
                  <div className="text-sm md:text-base font-semibold text-slate-700">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
