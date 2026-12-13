import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin,
  Calendar,
  Briefcase,
  ArrowRight,
  X,
  Upload,
  CheckCircle,
  Search,
  Send,
  ShieldCheck,
  Clock,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
import { JOB_OFFERS_DATA } from '../data/mockData';
import { JobOffer } from '../types';

interface JobsSectionProps {
  onApplicationSuccess: (jobTitle?: string) => void;
  onSpontaneousApply: () => void;
}

export default function JobsSection({ onApplicationSuccess, onSpontaneousApply }: JobsSectionProps) {
  const [contractFilter, setContractFilter] = useState<string>('Tous');
  const [categoryFilter, setCategoryFilter] = useState<string>('Tous');
  const [cityFilter, setCityFilter] = useState<string>('Toutes');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedJob, setSelectedJob] = useState<JobOffer | null>(null);

  // Application form state inside modal
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantMessage, setApplicantMessage] = useState('');
  const [cvFileName, setCvFileName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contractOptions = ['Tous', 'CDI', 'CDD', 'Stage'];
  const categoryOptions = ['Tous', 'Surveillance', 'Technique', 'Administratif'];
  const cityOptions = ['Toutes', 'Casablanca', 'Rabat', 'Tanger'];

  const filteredJobs = JOB_OFFERS_DATA.filter((job) => {
    const matchesContract = contractFilter === 'Tous' || job.contract === contractFilter;
    const matchesCategory = categoryFilter === 'Tous' || job.category === categoryFilter;
    const matchesCity = cityFilter === 'Toutes' || job.city.toLowerCase() === cityFilter.toLowerCase();
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesContract && matchesCategory && matchesCity && matchesSearch;
  });

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const appliedTitle = selectedJob?.title;
      setSelectedJob(null);
      // Reset form
      setApplicantName('');
      setApplicantEmail('');
      setApplicantPhone('');
      setApplicantMessage('');
      setCvFileName('');
      onApplicationSuccess(appliedTitle);
    }, 800);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCvFileName(e.target.files[0].name);
    }
  };

  const handleResetFilters = () => {
    setContractFilter('Tous');
    setCategoryFilter('Tous');
    setCityFilter('Toutes');
    setSearchQuery('');
  };

  return (
    <section id="offres" className="py-16 md:py-24 bg-[#FAFAFA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-[#E30613] tracking-widest uppercase bg-red-50 px-3.5 py-1.5 rounded-full inline-block">
            Opportunités de carrière
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-['Outfit',sans-serif]">
            Offres d&apos;<span className="text-[#E30613]">emploi</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Rejoignez une équipe engagée et donnez un nouvel élan à votre parcours professionnel.
            Postulez directement à nos postes ouverts à Casablanca, Rabat, Tanger et dans tout le Royaume.
          </p>
        </div>

        {/* Unified Search & Filter Control Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-md space-y-4">
          {/* Top row: Search input + City filter */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            <div className="sm:col-span-8 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher par mot-clé (ex: Agent de surveillance, Maintenance, RH)..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="sm:col-span-4 flex items-center gap-2">
              <div className="relative w-full">
                <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="w-full pl-8 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613] cursor-pointer"
                >
                  {cityOptions.map((c) => (
                    <option key={c} value={c}>
                      {c === 'Toutes' ? 'Toutes les villes' : c}
                    </option>
                  ))}
                </select>
              </div>

              {(contractFilter !== 'Tous' || categoryFilter !== 'Tous' || cityFilter !== 'Toutes' || searchQuery) && (
                <button
                  onClick={handleResetFilters}
                  className="text-xs text-[#E30613] hover:underline whitespace-nowrap font-semibold px-2 cursor-pointer"
                >
                  Effacer
                </button>
              )}
            </div>
          </div>

          {/* Bottom row: Filter Chips for Contract and Category */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
            {/* Contract type segmented control */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold text-slate-500 mr-1.5">Contrat :</span>
              {contractOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setContractFilter(opt)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    contractFilter === opt
                      ? 'bg-[#E30613] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {opt === 'Tous' ? 'Tous les postes' : opt}
                </button>
              ))}
            </div>

            {/* Category tags */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold text-slate-500 mr-1.5">Métier :</span>
              {categoryOptions.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-[#E30613] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content: Balanced Grid without Empty Space */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (4 cols): Informational Cards & Spontaneous Application */}
          <div className="lg:col-span-4 space-y-6">
            {/* Card 1: Spontaneous Application Callout */}
            <div className="bg-gradient-to-br from-white via-white to-red-50/50 rounded-2xl p-6 border border-red-100 shadow-sm relative overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-red-100 text-[#E30613] flex items-center justify-center mb-4">
                <Send className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-['Outfit',sans-serif] mb-2">
                Candidature spontanée
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-5">
                Vous ne trouvez pas d&apos;offre correspondant à votre profil ? Déposez votre CV dans
                notre CVthèque. Nos recruteurs étudient chaque candidature avec attention.
              </p>
              <button
                onClick={onSpontaneousApply}
                className="w-full bg-[#E30613] hover:bg-red-700 active:scale-95 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Déposer mon CV</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 2: Recruitment Process (4 steps) */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#E30613]" />
                <h4 className="text-sm font-bold text-slate-900">
                  Processus de recrutement DATA
                </h4>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-100 text-[#E30613] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-800">Dépôt de candidature</p>
                    <p className="text-[11px] text-slate-500">Envoi de CV en ligne en moins de 2 minutes.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-100 text-[#E30613] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-800">Entretien RH & Sourcing</p>
                    <p className="text-[11px] text-slate-500">Évaluation des compétences et attentes.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-100 text-[#E30613] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-800">Contrôle & Validation</p>
                    <p className="text-[11px] text-slate-500">Vérification des antécédents et qualifications.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-100 text-[#E30613] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    4
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-800">Intégration rapide</p>
                    <p className="text-[11px] text-slate-500">Mise à disposition sous 24h à 48h.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Candidate Guarantees & Hotline */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                  Garanties Candidats
                </h4>
              </div>

              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E30613]" />
                  <span>100% Gratuit pour tous les candidats</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E30613]" />
                  <span>Déclaration CNSS & Couverture AMO garantie</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E30613]" />
                  <span>Respect strict du Code du Travail marocain</span>
                </li>
              </ul>

              <div className="pt-2 border-t border-slate-800">
                <a
                  href="tel:+212522123456"
                  className="flex items-center justify-between text-xs text-slate-300 hover:text-white transition-colors"
                >
                  <span className="flex items-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5 text-[#E30613]" />
                    <span>Hotline recrutement</span>
                  </span>
                  <span className="font-bold text-white">+212 5 22 12 34 56</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (8 cols): 2-Column Balanced Grid of Job Cards */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500 px-1">
              <span className="font-medium">
                {filteredJobs.length} offre{filteredJobs.length > 1 ? 's' : ''} disponible{filteredJobs.length > 1 ? 's' : ''}
              </span>
              <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Recrutements en cours
              </span>
            </div>

            {filteredJobs.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm">
                <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-slate-800">Aucune offre trouvée</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  Aucun poste ne correspond exactement à vos critères actuels. Essayez de réinitialiser vos filtres.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="mt-4 text-xs font-bold text-[#E30613] hover:underline cursor-pointer"
                >
                  Afficher toutes les offres
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredJobs.map((job) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -3 }}
                    className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-red-200 transition-all flex flex-col justify-between group"
                  >
                    <div className="space-y-3">
                      {/* Top tags row */}
                      <div className="flex items-center justify-between text-xs">
                        <span className="px-2.5 py-0.5 rounded-md font-bold text-[11px] bg-red-100 text-[#E30613]">
                          {job.contract}
                        </span>
                        <span className="text-[11px] text-slate-400 font-medium">{job.category}</span>
                      </div>

                      {/* Job Title */}
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-[#E30613] transition-colors font-['Outfit',sans-serif] line-clamp-1">
                        {job.title}
                      </h3>

                      {/* Metadata row */}
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#E30613] shrink-0" />
                          <span>{job.city}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{job.experience}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{job.date}</span>
                        </div>
                      </div>

                      {/* Snippet */}
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {job.description}
                      </p>
                    </div>

                    {/* Bottom action row */}
                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-slate-500">
                        {job.salary || 'Rémunération motivante'}
                      </span>
                      <button
                        onClick={() => setSelectedJob(job)}
                        className="bg-[#E30613] hover:bg-red-700 active:scale-95 text-white font-bold text-xs px-4 py-2 rounded-full shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>Voir l&apos;offre</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Job Details & Apply Modal */}
      <AnimatePresence>
        {selectedJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-100 my-8 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedJob(null)}
                className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-[#E30613]">
                    {selectedJob.contract}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {selectedJob.category} · {selectedJob.city}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
                  {selectedJob.title}
                </h3>

                <p className="text-sm text-slate-700 leading-relaxed">{selectedJob.description}</p>
              </div>

              {/* Requirements */}
              <div className="space-y-3 mb-8 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Profil recherché & compétences :
                </h4>
                <ul className="space-y-2">
                  {selectedJob.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle className="w-4 h-4 text-[#E30613] shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Application Form */}
              <form onSubmit={handleApplySubmit} className="space-y-4 pt-4 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-900">
                  Postuler directement à cette offre
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-slate-700 block mb-1">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Ex: Karim Benali"
                      className="w-full px-3.5 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-[#E30613]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-700 block mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="Ex: k.benali@email.com"
                      className="w-full px-3.5 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-[#E30613]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-slate-700 block mb-1">
                      Numéro de téléphone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="Ex: +212 6 00 00 00 00"
                      className="w-full px-3.5 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-[#E30613]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-700 block mb-1">
                      Joindre votre CV (PDF, DOC) *
                    </label>
                    <label className="w-full flex items-center justify-center gap-2 px-3 py-2 border border-dashed border-slate-300 rounded-lg bg-slate-50 hover:bg-slate-100 text-xs text-slate-600 cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-[#E30613]" />
                      <span className="truncate max-w-[180px]">
                        {cvFileName ? cvFileName : 'Choisir un fichier'}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">
                    Message ou lettre de motivation (facultatif)
                  </label>
                  <textarea
                    rows={2}
                    value={applicantMessage}
                    onChange={(e) => setApplicantMessage(e.target.value)}
                    placeholder="Précisez vos disponibilités et motivations..."
                    className="w-full px-3.5 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-[#E30613]"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-[#E30613] hover:bg-red-700 active:scale-95 text-white font-bold text-xs sm:text-sm py-3 px-6 rounded-full text-center transition-all cursor-pointer shadow-md"
                  >
                    {isSubmitting ? 'Envoi en cours...' : 'Envoyer ma candidature →'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedJob(null)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs sm:text-sm py-3 px-5 rounded-full transition-colors cursor-pointer"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
