export interface Project {
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  year: string;
}

export type SkillCategory =
  | "Programming Languages"
  | "Backend Development"
  | "Frontend Development"
  | "Data Analytics and Visualization"
  | "Database Management"
  | "Artificial Intelligence and NLP"
  | "Developer Tools";

export type SkillIconKey =
  | "python"
  | "javascript"
  | "typescript"
  | "django"
  | "fastapi"
  | "rest-apis"
  | "html5"
  | "css3"
  | "react"
  | "excel"
  | "power-bi"
  | "power-query"
  | "dax"
  | "pandas"
  | "numpy"
  | "matplotlib"
  | "plotly"
  | "data-cleaning"
  | "data-visualization"
  | "data-wrangling"
  | "postgresql"
  | "mysql"
  | "groq"
  | "ollama"
  | "sentence-transformers"
  | "faiss"
  | "spacy"
  | "nltk"
  | "pymupdf"
  | "llm-integration"
  | "semantic-search"
  | "git"
  | "github"
  | "vscode"
  | "jupyter";

export interface Skill {
  name: string;
  category: SkillCategory;
  icon: SkillIconKey;
  color: string;
}

export interface SkillGroup {
  category: SkillCategory;
  items: Skill[];
}

export interface CloudLearningData {
  provider: string;
  status: string;
  courseNote: string;
  topics: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  bullets: string[];
  tech: string[];
}

export interface EducationMetric {
  label: string;
  value: string;
}

export interface Education {
  qualification: string;
  title: string;
  subtitle?: string;
  university?: string;
  institution?: string;
  status?: string;
  metrics: EducationMetric[];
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
