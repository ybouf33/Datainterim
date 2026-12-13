import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface OvertureAnimationProps {
  onComplete: () => void;
}

export default function OvertureAnimation({ onComplete }: OvertureAnimationProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Smooth progress counter
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => handleFinish(), 250);
          return 100;
        }
        return prev + 4;
      });
    }, 45);

    return () => clearInterval(interval);
  }, []);

  const handleFinish = () => {
    setIsVisible(false);
    setTimeout(() => {
      onComplete();
    }, 600);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="overture-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40, filter: 'blur(8px)' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0d1017] text-white overflow-hidden select-none"
        >
          {/* Subtle digital circuit grid pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#e3061320_1px,transparent_1px)] [background-size:28px_28px] opacity-40 pointer-events-none" />

          {/* Glowing Ambient Light in Red & Slate */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.25, 0.45, 0.25],
            }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#E30613]/30 via-red-600/10 to-transparent blur-[110px] pointer-events-none"
          />

          <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg mx-auto">
            {/* Globe Logo with glowing circular portal */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0, rotate: -15 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-6"
            >
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 flex items-center justify-center">
                {/* Glowing ring */}
                <motion.div
                  animate={{
                    boxShadow: [
                      '0 0 0px 0px rgba(227, 6, 19, 0)',
                      '0 0 40px 10px rgba(227, 6, 19, 0.35)',
                      '0 0 15px 3px rgba(227, 6, 19, 0.2)',
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-full"
                />

                {/* Main Digital Red & Gray Globe Logo */}
                <img
                  src="/assets/aistudio/Digital_Red-and-Gray_Globe_Logo_f14a9f7d.png"
                  alt="DATA Interim Globe"
                  className="w-full h-full object-contain filter drop-shadow-[0_12px_24px_rgba(227,6,19,0.35)]"
                />
              </div>

              {/* Digital Pixel floaters */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 0.85, 0],
                    x: [0, (i % 2 === 0 ? 1 : -1) * (25 + i * 14)],
                    y: [0, -25 - i * 12],
                    scale: [0.6, 1, 0],
                  }}
                  transition={{
                    duration: 1.6,
                    delay: 0.3 + i * 0.15,
                    repeat: Infinity,
                    repeatDelay: 0.4,
                  }}
                  className={`absolute w-3 h-3 ${
                    i % 2 === 0 ? 'bg-[#E30613]' : 'bg-slate-400'
                  } rounded-sm shadow-sm`}
                  style={{ top: '25%', left: '46%' }}
                />
              ))}
            </motion.div>

            {/* Typography and Slogan */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-3"
            >
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-['Outfit',sans-serif]">
                DATA <span className="text-[#E30613]">Interim</span>
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 tracking-wide font-medium">
                Partenaire de confiance pour le recrutement et l&apos;intérim au Maroc
              </p>

              {/* Progress bar loader with percentage */}
              <div className="pt-5 max-w-xs mx-auto">
                <div className="w-48 sm:w-56 h-1.5 bg-slate-800 rounded-full mx-auto overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#E30613] via-red-500 to-rose-400"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-[11px] text-slate-400 font-mono mt-2 block tabular-nums">
                  {progress}%
                </span>
              </div>
            </motion.div>
          </div>

          {/* Quick Skip Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            onClick={handleFinish}
            className="absolute bottom-8 right-8 z-20 flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full transition-all duration-200 cursor-pointer"
          >
            <span>Passer</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
