export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: 'shield' | 'users' | 'home' | 'clock' | 'briefcase' | 'award';
  features: string[];
  tag: string;
}

export interface JobOffer {
  id: string;
  title: string;
  city: string;
  contract: 'CDI' | 'CDD' | 'Stage' | 'Intérim';
  date: string;
  category: 'Administratif' | 'Technique' | 'Surveillance' | 'Autre';
  description: string;
  requirements: string[];
  experience: string;
  salary?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

export interface ValueItem {
  id: string;
  title: string;
  desc: string;
  icon: 'shield' | 'users' | 'zap';
}

export type PageViewMode = 'landing' | 'services' | 'about' | 'jobs' | 'contact' | 'confirmation';
