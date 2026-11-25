export interface Project {
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  year: string;
}

export interface Skill {
  name: string;
  icon: string; // emoji or text fallback
}

export interface SkillGroup {
  category: string;
  items: Skill[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  bullets: string[];
  tech: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  score: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
}

/* ===== Blog / Achievements ===== */

export interface BlogStat {
  value: string;
  label: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  featured?: boolean;

  /* Full-detail fields */
  role?: string;
  organization?: string;
  description: string;
  stats?: BlogStat[];
  responsibilities?: string[];
  skills?: string[];
}
