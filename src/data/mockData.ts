import { JobOffer, ServiceItem, Testimonial, ValueItem } from '../types';

export const VALUES_DATA: ValueItem[] = [
  {
    id: 'confiance',
    title: 'Confiance',
    desc: 'Une relation basée sur la transparence et la fiabilité.',
    icon: 'shield',
  },
  {
    id: 'professionnalisme',
    title: 'Professionnalisme',
    desc: 'Une équipe experte à votre service.',
    icon: 'users',
  },
  {
    id: 'reactivite',
    title: 'Réactivité',
    desc: 'Des solutions rapides et efficaces.',
    icon: 'zap',
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'surveillance',
    title: 'Surveillance',
    shortDesc: 'Une présence fiable pour votre sécurité',
    fullDesc: 'Nos agents de sécurité et de surveillance assurent la protection continue de vos sites industriels, bureaux, chantiers et résidences privées. Formés aux protocoles stricts de sûreté et aux interventions d’urgence.',
    iconName: 'shield',
    tag: 'Sécurité & Gardiennage',
    features: [
      'Gardiennage 24/7 et contrôle d’accès',
      'Rondes de surveillance et interventions d’urgence',
      'Agents certifiés en sécurité incendie (SSIAP)',
      'Sécurisation d’événements d’entreprise',
    ],
  },
  {
    id: 'mise-a-disposition',
    title: 'Mise à disposition',
    shortDesc: 'Du personnel qualifié à votre service',
    fullDesc: 'DATA Interim met à votre disposition des collaborateurs qualifiés dans un large éventail de corps de métier, immédiatement opérationnels pour vos projets temporaires ou de longue durée.',
    iconName: 'users',
    tag: 'Délégation de personnel',
    features: [
      'Personnel administratif et logistique',
      'Techniciens de maintenance et ouvriers qualifiés',
      'Remplacement rapide en cas d’absence',
      'Prise en charge administrative intégrale',
    ],
  },
  {
    id: 'menage',
    title: 'Ménage à domicile',
    shortDesc: 'Un intérieur propre et bien entretenu',
    fullDesc: 'Prestations complètes de nettoyage, d’entretien et d’hygiène pour les entreprises, locaux commerciaux et résidences privées. Nos équipes appliquent des standards d’hygiène stricts et des produits respectueux de l’environnement.',
    iconName: 'home',
    tag: 'Hygiène & Propreté',
    features: [
      'Nettoyage régulier de bureaux et locaux',
      'Entretien approfondi de fin de chantier',
      'Personnel de maison de confiance et vérifié',
      'Protocoles sanitaires certifiés',
    ],
  },
  {
    id: 'interim',
    title: 'Intérim',
    shortDesc: 'Des solutions flexibles pour vos besoins',
    fullDesc: 'Le travail temporaire adapté au rythme de votre entreprise : gestion des surcroîts d’activité saisonniers, gestion de la paie, conformité au droit du travail marocain et optimisation de vos coûts RH.',
    iconName: 'clock',
    tag: 'Flexibilité RH',
    features: [
      'Recrutement express sous 48h',
      'Gestion contractuelle et paie 100% conforme',
      'Accompagnement RH sur mesure',
      'Vivier de plus de 10 000 candidats qualifiés',
    ],
  },
];

export const JOB_OFFERS_DATA: JobOffer[] = [
  {
    id: 'job-1',
    title: 'Agent de Surveillance',
    city: 'Casablanca',
    contract: 'CDI',
    date: '25/11/2025',
    category: 'Surveillance',
    description: 'Pour le compte d’un complexe tertiaire à Casablanca, nous recrutons un Agent de Surveillance expérimenté. Vous assurerez le filtrage des entrées, la surveillance des installations et la tenue de la main-courante.',
    requirements: [
      'Expérience confirmée d’au moins 2 ans dans un poste similaire',
      'Bonne présentation et sens de la communication',
      'Maîtrise des consignes de sécurité incendie et secours',
      'Disponibilité pour travail en horaires décalés (jour/nuit)',
    ],
    experience: '2 à 5 ans',
    salary: 'Négociable selon profil',
  },
  {
    id: 'job-2',
    title: "Agent d'Entretien",
    city: 'Rabat',
    contract: 'CDD',
    date: '20/11/2025',
    category: 'Technique',
    description: 'Nous recherchons pour notre client basé à Rabat des Agents d’Entretien pour assurer le nettoyage et l’hygiène des locaux professionnels et espaces communs.',
    requirements: [
      'Rigueur, discrétion et ponctualité',
      'Connaissance des produits et matériels de nettoyage',
      'Capacité à travailler en équipe',
    ],
    experience: '1 an minimum',
    salary: 'Conforme SMIG + Primes',
  },
  {
    id: 'job-3',
    title: 'Technicien de Maintenance',
    city: 'Casablanca',
    contract: 'CDI',
    date: '18/11/2025',
    category: 'Technique',
    description: 'Rattaché au responsable technique, vous prendrez en charge la maintenance préventive et curative des équipements électriques et de climatisation sur un site industriel moderne.',
    requirements: [
      'Diplôme Bac+2 en Électromécanique ou Maintenance Industrielle',
      'Diagnostic rapide des pannes électriques et mécaniques',
      'Respect rigoureux des normes de sécurité',
    ],
    experience: '3 ans minimum',
    salary: 'Motivant selon compétences',
  },
  {
    id: 'job-4',
    title: 'Assistante Administrative',
    city: 'Rabat',
    contract: 'CDD',
    date: '15/11/2025',
    category: 'Administratif',
    description: 'Poste d’Assistante Administrative pour soutenir le département RH et comptabilité : accueil téléphonique, classement, saisie des contrats et gestion des plannings.',
    requirements: [
      'Bac+2/3 en Gestion des Entreprises ou Secrétariat de Direction',
      'Excellente maîtrise du français à l’écrit et à l’oral',
      'Bonne maîtrise de la suite bureautique (Excel, Word)',
      'Sens de l’organisation et réactivité',
    ],
    experience: '2 ans',
    salary: 'Selon profil',
  },
  {
    id: 'job-5',
    title: 'Responsable Ressources Humaines Junior',
    city: 'Tanger',
    contract: 'CDI',
    date: '10/12/2025',
    category: 'Administratif',
    description: 'Au sein de notre agence de Tanger (Zone Ibn Batouta), vous participerez activement au sourcing, aux entretiens de préqualification et au suivi des missions d’intérim de nos clients industriels.',
    requirements: [
      'Master en Management des RH ou équivalent',
      'Connaissance du Code du travail marocain',
      'Aisance relationnelle et esprit d’initiative',
    ],
    experience: '1 à 3 ans',
    salary: 'Rémunération attractive',
  },
  {
    id: 'job-6',
    title: 'Superviseur Sécurité & Gardiennage',
    city: 'Casablanca',
    contract: 'CDI',
    date: '02/12/2025',
    category: 'Surveillance',
    description: 'Encadrement d’une équipe de 20 agents de surveillance, contrôle du respect des consignes clients, rédaction des rapports d’activité et coordination avec la direction.',
    requirements: [
      'Expérience significative en encadrement dans la sécurité privée',
      'Permis de conduire obligatoire (B)',
      'Leadership et gestion des situations critiques',
    ],
    experience: '4 ans et plus',
    salary: 'Package avantageux',
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Mohamed El Amine',
    role: 'Directeur Général',
    company: 'Groupe Industriel Marocain',
    content: "Une équipe professionnelle et à l'écoute. DATA Interim a su répondre parfaitement à nos besoins urgents de renfort d'équipe en nous fournissant des profils qualifiés dès le lendemain.",
    rating: 5,
  },
  {
    id: 'test-2',
    name: 'Sanae Benkirane',
    role: 'Responsable RH',
    company: 'Société Logistique & Transport',
    content: "Un service rapide et efficace. Je recommande fortement DATA Interim pour la rigueur de leur sourcing et la gestion irréprochable des aspects administratifs et légaux.",
    rating: 5,
  },
  {
    id: 'test-3',
    name: 'Yassine El Idrissi',
    role: "Chef d'entreprise",
    company: 'Services & BTP',
    content: "Une collaboration de confiance et un accompagnement de qualité. Leur réactivité nous a permis de livrer nos chantiers dans les délais impartis avec un personnel dévoué.",
    rating: 5,
  },
];

export const PARTNERS_DATA = [
  {
    name: 'Mövenpick Hotels & Resorts',
    sector: 'Hôtellerie de Luxe & Restauration',
    description: 'Délégation de personnel d’accueil, de salle et de service hôtelier haut de gamme.',
  },
  {
    name: 'Mon Auxiliaire',
    sector: 'Services aux Personnes & Entreprises',
    description: 'Mise à disposition d’aides qualifiées, personnel d’entretien et services à domicile.',
  },
  {
    name: 'Decathlon',
    sector: 'Grande Distribution & Retail',
    description: 'Renfort logistique, conseillers de vente et manutentionnaires en période de forte affluence.',
  },
  {
    name: 'Jumia',
    sector: 'E-commerce & Supply Chain',
    description: 'Personnel logistique, préparateurs de commandes et gestionnaires d’inventaire.',
  },
  {
    name: "McDonald's",
    sector: 'Restauration Rapide & Service',
    description: 'Équipiers polyvalents, agents de service et maintenance pour les restaurants du Royaume.',
  },
  {
    name: 'Renault',
    sector: 'Industrie Automobile & Logistique',
    description: 'Opérateurs de production, techniciens spécialisés et caristes pour les sites industriels.',
  },
];

export const STATS_DATA = [
  { count: 19, suffix: '+', label: 'Contrats signés' },
  { count: 200, suffix: '+', label: 'Clients satisfaits' },
  { count: 250, suffix: '+', label: 'Missions accomplies' },
];
