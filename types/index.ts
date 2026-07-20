export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: number;
  years: number;
  projects: number;
  icon: string;
}

export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Mobile"
  | "Cloud"
  | "UI/UX"
  | "Design"
  | "Database"
  | "DevOps"
  | "AI"
  | "Automation"
  | "Marketing"
  | "Business";

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  benefits: string[];
  technologies: string[];
  startingPrice?: string;
  icon: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  image: string;
  images: string[];
  technologies: string[];
  challenges: string[];
  solutions: string[];
  results: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  metrics?: { label: string; value: string }[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  caseStudy: {
    overview: string;
    problem: string;
    research: string;
    wireframes: string;
    designProcess: string;
    development: string;
    lessonsLearned: string[];
  };
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  achievements: string[];
  responsibilities: string[];
  technologies: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  image: string;
  rating: number;
  quote: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  date: string;
  readTime: string;
  featured: boolean;
  image: string;
  author: string;
}

export interface Certification {
  id: string;
  title: string;
  organization: string;
  date: string;
  credentialId: string;
  verifyUrl: string;
  image: string;
}

export interface Award {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  image: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  budget?: string;
  timeline?: string;
  projectType?: string;
}
