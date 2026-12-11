import { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Upload, ArrowRight, CheckCircle2 } from 'lucide-react';

interface ContactSectionProps {
  initialDemandType?: string;
  onSuccessSubmit: (formData: { name: string; email: string; demandType: string }) => void;
}

export default function ContactSection({
  initialDemandType = 'Recrutement',
  onSuccessSubmit,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [demandType, setDemandType] = useState(initialDemandType);
  const [message, setMessage] = useState('');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onSuccessSubmit({
        name: fullName,
        email,
        demandType,
      });
      // reset
      setFullName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setCvFile(null);
    }, 600);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCvFile(e.target.files[0]);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white relative overflow-hidden">
      {/* Subtle Moroccan Architectural Minaret Silhouette Background Vector */}
      <div className="absolute right-0 bottom-0 pointer-events-none opacity-10 hidden lg:block w-[400px]">
        <svg viewBox="0 0 300 450" fill="currentColor" className="text-slate-900 w-full h-auto">
          {/* Minaret tower silhouette */}
          <path d="M120 450 L120 180 L115 180 L115 150 L125 150 L125 80 L145 40 L155 40 L175 80 L175 150 L185 150 L185 180 L180 180 L180 450 Z" />
          <circle cx="150" cy="30" r="8" />
          <rect x="135" y="100" width="30" height="20" rx="4" />
          <rect x="135" y="210" width="30" height="40" rx="4" />
          <rect x="135" y="280" width="30" height="40" rx="4" />
          <rect x="135" y="350" width="30" height="40" rx="4" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact details exact from mockup (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-bold text-[#E30613] tracking-widest uppercase bg-red-50 px-3 py-1 rounded-full">
                À votre écoute
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-['Outfit',sans-serif] mt-3">
                Contactez-<span className="text-[#E30613]">nous</span>
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                Une question ? Un besoin spécifique ? Notre équipe commerciale et RH est à votre
                écoute pour concevoir la solution idéale.
              </p>
            </div>

            {/* Contact cards info matching mockup */}
            <div className="space-y-4">
              <a
                href="tel:+212522123456"
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-red-200 hover:bg-red-50/40 transition-all group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0 text-[#E30613] group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400">Téléphone Fixe</div>
                  <div className="text-base font-bold text-slate-900 group-hover:text-[#E30613] transition-colors">
                    +212 5 22 12 34 56
                  </div>
                  <div className="text-[11px] text-slate-500">Tanger : +212 5 31 400 500</div>
                </div>
              </a>

              <a
                href="mailto:contact@datainterim.com"
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-red-200 hover:bg-red-50/40 transition-all group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0 text-[#E30613] group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400">Adresse Email</div>
                  <div className="text-base font-bold text-slate-900 group-hover:text-[#E30613] transition-colors">
                    contact@datainterim.com
                  </div>
                  <div className="text-[11px] text-slate-500">Réponse garantie sous 24h</div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0 text-[#E30613]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400">Siège Social & Agences</div>
                  <div className="text-base font-bold text-slate-900">
                    123 Avenue Hassan II, Casablanca
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Agence Tanger : Mall Ibn Batouta, 25 Av. Youssef Ibn Tachfine
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0 text-[#E30613]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400">Horaires d&apos;ouverture</div>
                  <div className="text-base font-bold text-slate-900">Lundi - Vendredi : 9h00 - 18h00</div>
                  <div className="text-[11px] text-slate-500">Permanence astreinte sécurité 24/7</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form Card (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-[#FAFAFA] border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-lg relative"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6 font-['Outfit',sans-serif]">
              Envoyez-nous un message
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Votre nom et prénom"
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613] transition-all"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="adresse@domaine.com"
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Numéro de téléphone
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 6..."
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613] transition-all"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Type de demande *
                  </label>
                  <select
                    value={demandType}
                    onChange={(e) => setDemandType(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613] transition-all cursor-pointer"
                  >
                    <option value="Recrutement">Recrutement d&apos;entreprise</option>
                    <option value="Intérim">Mise à disposition / Intérim</option>
                    <option value="Surveillance">Surveillance & Gardiennage</option>
                    <option value="Ménage">Ménage & Hygiène de locaux</option>
                    <option value="Candidature">Candidature spontanée</option>
                    <option value="Autre">Autre demande</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  Votre message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Décrivez votre besoin (profils recherchés, nombre de personnes, date d'intervention)..."
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613] transition-all"
                />
              </div>

              {/* Joindre votre CV (PDF, DOC) as seen in mockup */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  Joindre votre CV (PDF, DOC)
                </label>
                <label className="flex items-center justify-between px-4 py-3 bg-white border border-dashed border-slate-300 hover:border-[#E30613] rounded-xl text-xs text-slate-600 cursor-pointer transition-colors">
                  <div className="flex items-center gap-2 truncate max-w-[260px]">
                    <Upload className="w-4 h-4 text-[#E30613] shrink-0" />
                    <span className="truncate">{cvFile ? cvFile.name : 'Choisir un fichier'}</span>
                  </div>
                  <span className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors shrink-0">
                    Parcourir
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Submit button exact copy: "Envoyer →" */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#E30613] hover:bg-red-700 active:scale-95 text-white font-bold text-sm sm:text-base py-3.5 px-6 rounded-full shadow-lg shadow-red-600/20 hover:shadow-red-600/35 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{isSubmitting ? 'Envoi en cours...' : 'Envoyer'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-slate-400 text-[11px] pt-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Données confidentielles protégées selon la loi marocaine CNDP 09-08.</span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
