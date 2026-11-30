/* ------------------------------------------------------------------ */
/* Core content model shared by the site and the admin panel.          */
/* ------------------------------------------------------------------ */

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  number: string;
  brand: string;
  category: string;
  year: string;
  role: string;
  tagline: string;
  summary: string;
  overview: string;
  challenge: string;
  direction: string;
  execution: string;
  outcomes: string[];
  deliverables: string[];
  results: {
    label: string;
    value: string;
    note?: string;
  }[];
  hero: ImageAsset;
  gallery: ImageAsset[];
  accent: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  /** Optional highlight chips shown under the role. */
  tags?: string[];
}

export interface Service {
  title: string;
  description: string;
}

export interface SkillGroup {
  label: string;
  skills: string[];
}

export interface BrandLockup {
  name: string;
  descriptor: string;
}

export interface Stat {
  value: string;
  label: string;
  numeric?: boolean;
}

export interface InsightMetric {
  label: string;
  value: string;
  note?: string;
  primary?: boolean;
}

export interface InsightsSection {
  title: string;
  insight: string;
  image?: ImageAsset;
  metrics: InsightMetric[];
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  width: number;
  height: number;
  categories: string[];
  /** Optional brand label shown on hover. Falls back to the alt text. */
  brand?: string;
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  instagram: string;
  whatsapp: string;
  location: string;
}

export interface HeroContent {
  eyebrowPrefix: string;
  headline1: string;
  headline2: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface ProfileContent {
  name: string;
  role: string;
  roleShort: string;
  avatar: string;
  bio: string[];
  pillars: string[];
  aboutEyebrow: string;
  aboutHeading1: string;
  aboutHeading2: string;
  servicesEyebrow: string;
  skillsEyebrow: string;
}

export interface PhilosophyContent {
  lines: string[];
  statement: string;
}

export interface SettingsContent {
  resumeUrl: string;
  adminHint: string;
}

/* ------------------------------------------------------------------ */
/* Site Content                                                        */
/* ------------------------------------------------------------------ */

export interface SiteContent {
  profile: ProfileContent;
  hero: HeroContent;
  philosophy: PhilosophyContent;
  contact: ContactInfo;
  settings: SettingsContent;

  stats: Stat[];

  brands: BrandLockup[];

  services: Service[];

  skillGroups: SkillGroup[];

  aiNote: string;

  process: ProcessStep[];

  /* Multiple insight sections are supported */
  metaAdsInsights: InsightsSection[];

  /* Multiple performance insight sections are supported */
  performanceInsights: InsightsSection[];

  experience: ExperienceItem[];

  projects: Project[];

  galleryCategories: string[];

  galleryItems: GalleryItem[];
}