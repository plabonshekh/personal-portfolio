export interface Metric {
  label: string;
  value: string;
  context: string;
  /** How the number was measured. Shown under the metric when present. */
  method?: string;
}

export interface CaseStudySection {
  heading: string;
  /** One string per paragraph. */
  body: string[];
  /** A boxed note under the section, e.g. the option that was rejected. */
  aside?: { label: string; body: string };
  imageUrl?: string;
  imageAlt?: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  tagline: string;
  company: string;
  timeline: string;
  role: string;
  tags: string[];
  metrics: Metric[];
  sections: CaseStudySection[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
  skills: string[];
  logo?: string;
  metrics?: { value: string; label: string }[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  email: string;
  linkedin: string;
  twitter?: string;
  resumeUrl: string;
  avatarUrl: string;
}
