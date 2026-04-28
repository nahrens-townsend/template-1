export interface NavItem {
  label: string;
  path: string;
}

export interface PageMeta {
  title: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  slug: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category?: string;
}

export interface ServiceData {
  id: string;
  title: string;
  description: string;
  icon?: string;
  imageUrl?: string;
  href: string;
}

export interface ReviewData {
  id: string;
  name: string;
  city: string;
  quote: string;
  rating: number;
  service?: string;
}

export interface PhotoData {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface TrustBadge {
  icon: string;
  label: string;
}

export interface CtaConfig {
  label: string;
  href: string;
}

export interface BlogCardData {
  id: string;
  image?: string;
  title: string;
  date: string;
  excerpt: string;
  href: string;
}
