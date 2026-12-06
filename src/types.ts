export interface Project {
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  year: string;
}

export type SkillCategory =
  | "Programming & Backend"
  | "Databases"
  | "Data Science & Analytics"
  | "AI, NLP & Machine Learning"
  | "Developer Tools";

export type SkillIconKey =
  | "python"
  | "java"
  | "sql"
  | "django"
  | "fastapi"
  | "rest-api"
  | "html5"
  | "css3"
  | "streamlit"
  | "postgresql"
  | "mysql"
  | "sqlite"
  | "pandas"
  | "numpy"
  | "matplotlib"
  | "plotly"
  | "power-bi"
  | "excel"
  | "llm"
  | "nlp"
  | "sentence-transformers"
  | "faiss"
  | "spacy"
  | "nltk"
  | "random-forest"
  | "git"
  | "github"
  | "vscode"
  | "jupyter"
  | "agile";

export interface Skill {
  name: string;
  category: SkillCategory;
  icon: SkillIconKey;
  description: string;
  color: string;
}

export interface SkillGroup {
  category: SkillCategory;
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
