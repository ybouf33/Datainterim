import { motion } from 'motion/react';
import { ShieldCheck, Users, Zap } from 'lucide-react';
import { VALUES_DATA } from '../data/mockData';

export default function ValuesSection() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'shield':
        return <ShieldCheck className="w-8 h-8 text-[#E30613]" />;
      case 'users':
        return <Users className="w-8 h-8 text-[#E30613]" />;
      case 'zap':
        return <Zap className="w-8 h-8 text-[#E30613]" />;
      default:
        return <ShieldCheck className="w-8 h-8 text-[#E30613]" />;
    }
  };

  return (
    <section id="valeurs" className="pt-20 sm:pt-24 pb-14 md:pb-20 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-['Outfit',sans-serif]">
            Nos <span className="text-[#E30613]">Valeurs</span>
          </h2>
          <div className="w-12 h-1 bg-[#E30613] rounded-full mx-auto mt-3" />
        </div>

        {/* 3 Values Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {VALUES_DATA.map((val, idx) => (
            <motion.div
              key={val.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-8 text-center border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-red-500/5 transition-all duration-300 flex flex-col items-center group cursor-default"
            >
              {/* Icon Container */}
              <div className="w-16 h-16 rounded-2xl bg-red-50 group-hover:bg-red-100 transition-colors duration-200 flex items-center justify-center mb-6">
                {getIcon(val.icon)}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-slate-900 mb-3 font-['Outfit',sans-serif]">
                {val.title}
              </h3>

              {/* Description */}
              <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-xs">
                {val.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
