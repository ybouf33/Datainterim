import { motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';

interface ConfirmationViewProps {
  onReturnHome: () => void;
  title?: string;
  message?: string;
}

export default function ConfirmationView({
  onReturnHome,
  title = 'Merci pour votre candidature !',
  message = 'Votre demande a bien été envoyée. Notre équipe vous contactera dans les plus brefs délais.',
}: ConfirmationViewProps) {
  return (
    <div className="min-h-[75vh] flex items-center justify-center py-20 px-4 sm:px-6 relative overflow-hidden bg-white">
      {/* Curved background swooshes in Red */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-red-50 blur-3xl pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-red-100/40 blur-3xl pointer-events-none" />

      {/* Decorative Red wave swoosh on bottom right */}
      <div className="absolute bottom-0 right-0 w-80 h-40 pointer-events-none opacity-80">
        <svg viewBox="0 0 320 160" fill="none" className="w-full h-full text-[#E30613]/10">
          <path
            d="M0 160 C120 160, 200 80, 320 0 L320 160 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-12 text-center shadow-2xl border border-slate-100 relative z-10"
      >
        {/* Large checkmark circle matching mockup */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.2 }}
          className="w-24 h-24 rounded-full border-4 border-slate-900 mx-auto flex items-center justify-center mb-8 shadow-sm"
        >
          <Check className="w-12 h-12 text-slate-900 stroke-[3]" />
        </motion.div>

        {/* Heading matching mockup exact */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4 font-['Outfit',sans-serif]">
          {title}
        </h2>

        {/* Subtitle matching mockup */}
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
          {message}
        </p>

        {/* Red Button matching mockup exact */}
        <button
          onClick={onReturnHome}
          className="w-full bg-[#E30613] hover:bg-red-700 active:scale-95 text-white font-bold text-sm sm:text-base py-3.5 px-6 rounded-full shadow-lg shadow-red-600/25 transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Retour à l&apos;accueil</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
}
