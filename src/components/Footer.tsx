import { PageViewMode } from '../types';

interface FooterProps {
  onNavigate: (view: PageViewMode, sectionId?: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#181B22] text-white pt-16 pb-12 relative overflow-hidden">
      {/* Decorative Red Arc Swoosh at bottom right as shown in mockup */}
      <div className="absolute -bottom-10 right-0 w-80 h-36 pointer-events-none opacity-90 overflow-hidden">
        <svg viewBox="0 0 320 140" fill="none" className="w-full h-full text-[#E30613]">
          <path
            d="M50 140 C140 140, 240 70, 320 0 L320 140 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: Brand & Description (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <button
              onClick={() => onNavigate('landing', 'hero')}
              className="focus:outline-none text-left cursor-pointer"
            >
              <img
                src="/assets/aistudio/DALA_Interim_Logo_Light.png"
                alt="DATA Interim"
                className="h-10 md:h-12 w-auto object-contain opacity-90"
              />
            </button>
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              DATA Interim, votre partenaire de confiance pour un avenir professionnel réussi au
              Maroc.
            </p>
            <div className="text-[11px] text-slate-500 pt-1">
              Casablanca (Siège) · Tanger · Présence nationale
            </div>
          </div>

          {/* Col 2: Liens utiles (2 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wide font-['Outfit',sans-serif]">
              Liens utiles
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onNavigate('landing', 'hero')}
                  className="hover:text-[#E30613] transition-colors cursor-pointer"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services', 'services')}
                  className="hover:text-[#E30613] transition-colors cursor-pointer"
                >
                  Nos services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about', 'apropos')}
                  className="hover:text-[#E30613] transition-colors cursor-pointer"
                >
                  Qui sommes-nous
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('jobs', 'offres')}
                  className="hover:text-[#E30613] transition-colors cursor-pointer"
                >
                  Offres d&apos;emploi
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact', 'contact')}
                  className="hover:text-[#E30613] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Nos services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wide font-['Outfit',sans-serif]">
              Nos services
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E30613]" />
                <button
                  onClick={() => onNavigate('services', 'surveillance')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Surveillance
                </button>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E30613]" />
                <button
                  onClick={() => onNavigate('services', 'mise-a-disposition')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Mise à disposition
                </button>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E30613]" />
                <button
                  onClick={() => onNavigate('services', 'menage')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Ménage à domicile
                </button>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E30613]" />
                <button
                  onClick={() => onNavigate('services', 'interim')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Intérim
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Suivez-nous (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wide font-['Outfit',sans-serif]">
              Suivez-nous
            </h4>
            <div className="flex items-center gap-3">
              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-[#E30613] text-white flex items-center justify-center transition-colors text-xs font-bold"
                aria-label="LinkedIn"
              >
                in
              </a>
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-[#E30613] text-white flex items-center justify-center transition-colors text-xs font-bold"
                aria-label="Facebook"
              >
                f
              </a>
              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-[#E30613] text-white flex items-center justify-center transition-colors text-xs font-bold"
                aria-label="YouTube"
              >
                yt
              </a>
            </div>
            <p className="text-[11px] text-slate-500 pt-2">
              Rejoignez notre communauté sur les réseaux sociaux.
            </p>
          </div>
        </div>

        {/* Bottom Bar matching mockup */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} DATA Interim. Tous droits réservés.</p>
          <div className="flex items-center gap-6 text-[11px]">
            <a href="#mentions" className="hover:text-slate-400 transition-colors">
              Mentions légales
            </a>
            <a href="#confidentialite" className="hover:text-slate-400 transition-colors">
              Politique de confidentialité
            </a>
            <a href="#cookies" className="hover:text-slate-400 transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
