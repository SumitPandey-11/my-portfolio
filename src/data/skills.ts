import type {
  CloudLearningData,
  Skill,
  SkillCategory,
  SkillGroup,
} from "../types";

export const skills: Skill[] = [
  // A. Programming Languages
  {
    name: "Python",
    category: "Programming Languages",
    icon: "python",
    color: "#3776AB",
  },
  {
    name: "JavaScript",
    category: "Programming Languages",
    icon: "javascript",
    color: "#C9A200",
  },
  {
    name: "TypeScript",
    category: "Programming Languages",
    icon: "typescript",
    color: "#3178C6",
  },

  // B. Backend Development
  {
    name: "Django",
    category: "Backend Development",
    icon: "django",
    color: "#092E20",
  },
  {
    name: "FastAPI",
    category: "Backend Development",
    icon: "fastapi",
    color: "#009688",
  },
  {
    name: "REST APIs",
    category: "Backend Development",
    icon: "rest-apis",
    color: "#8A6D1A",
  },

  // C. Frontend Development
  {
    name: "HTML5",
    category: "Frontend Development",
    icon: "html5",
    color: "#E34F26",
  },
  {
    name: "CSS3",
    category: "Frontend Development",
    icon: "css3",
    color: "#1572B6",
  },
  {
    name: "React",
    category: "Frontend Development",
    icon: "react",
    color: "#087EA4",
  },
  {
    name: "TypeScript",
    category: "Frontend Development",
    icon: "typescript",
    color: "#3178C6",
  },

  // D. Data Analytics and Visualization
  {
    name: "Microsoft Excel",
    category: "Data Analytics and Visualization",
    icon: "excel",
    color: "#217346",
  },
  {
    name: "Power BI (Basic)",
    category: "Data Analytics and Visualization",
    icon: "power-bi",
    color: "#D97706",
  },
  {
    name: "Power Query",
    category: "Data Analytics and Visualization",
    icon: "power-query",
    color: "#2563EB",
  },
  {
    name: "DAX",
    category: "Data Analytics and Visualization",
    icon: "dax",
    color: "#8A6D1A",
  },
  {
    name: "Pandas",
    category: "Data Analytics and Visualization",
    icon: "pandas",
    color: "#150458",
  },
  {
    name: "NumPy",
    category: "Data Analytics and Visualization",
    icon: "numpy",
    color: "#013243",
  },
  {
    name: "Matplotlib",
    category: "Data Analytics and Visualization",
    icon: "matplotlib",
    color: "#11557C",
  },
  {
    name: "Plotly",
    category: "Data Analytics and Visualization",
    icon: "plotly",
    color: "#3F4F75",
  },
  {
    name: "Data Cleaning",
    category: "Data Analytics and Visualization",
    icon: "data-cleaning",
    color: "#0D9488",
  },
  {
    name: "Data Visualization",
    category: "Data Analytics and Visualization",
    icon: "data-visualization",
    color: "#B45309",
  },
  {
    name: "Data Wrangling",
    category: "Data Analytics and Visualization",
    icon: "data-wrangling",
    color: "#4338CA",
  },

  // E. Database Management
  {
    name: "PostgreSQL",
    category: "Database Management",
    icon: "postgresql",
    color: "#4169E1",
  },
  {
    name: "MySQL",
    category: "Database Management",
    icon: "mysql",
    color: "#4479A1",
  },

  // F. Artificial Intelligence and NLP
  {
    name: "Groq API",
    category: "Artificial Intelligence and NLP",
    icon: "groq",
    color: "#EA580C",
  },
  {
    name: "Ollama",
    category: "Artificial Intelligence and NLP",
    icon: "ollama",
    color: "#111111",
  },
  {
    name: "Sentence Transformers",
    category: "Artificial Intelligence and NLP",
    icon: "sentence-transformers",
    color: "#D97706",
  },
  {
    name: "FAISS",
    category: "Artificial Intelligence and NLP",
    icon: "faiss",
    color: "#0284C7",
  },
  {
    name: "spaCy",
    category: "Artificial Intelligence and NLP",
    icon: "spacy",
    color: "#09A3D5",
  },
  {
    name: "NLTK",
    category: "Artificial Intelligence and NLP",
    icon: "nltk",
    color: "#0D9488",
  },
  {
    name: "PyMuPDF",
    category: "Artificial Intelligence and NLP",
    icon: "pymupdf",
    color: "#DC2626",
  },
  {
    name: "LLM Integration",
    category: "Artificial Intelligence and NLP",
    icon: "llm-integration",
    color: "#6D28D9",
  },
  {
    name: "Semantic Search",
    category: "Artificial Intelligence and NLP",
    icon: "semantic-search",
    color: "#0369A1",
  },

  // H. Developer Tools
  {
    name: "Git",
    category: "Developer Tools",
    icon: "git",
    color: "#F05032",
  },
  {
    name: "GitHub",
    category: "Developer Tools",
    icon: "github",
    color: "#181717",
  },
  {
    name: "VS Code",
    category: "Developer Tools",
    icon: "vscode",
    color: "#007ACC",
  },
  {
    name: "Jupyter Notebook",
    category: "Developer Tools",
    icon: "jupyter",
    color: "#F37626",
  },
];

const categoryOrder: SkillCategory[] = [
  "Programming Languages",
  "Backend Development",
  "Frontend Development",
  "Data Analytics and Visualization",
  "Database Management",
  "Artificial Intelligence and NLP",
  "Developer Tools",
];

export const skillGroups: SkillGroup[] = categoryOrder.map((category) => ({
  category,
  items: skills.filter((skill) => skill.category === category),
}));

export const cloudLearning: CloudLearningData = {
  provider: "AWS — Currently Learning",
  status: "In Progress",
  courseNote: "AWS Skill Builder Generative AI course is currently in progress.",
  topics: [
    "AWS Cloud Fundamentals",
    "AWS Core Services",
    "AWS IAM Fundamentals",
    "Cloud Computing Concepts",
    "AWS Generative AI Fundamentals",
  ],
};
