import type { Skill, SkillCategory, SkillGroup } from "../types";

export const skills: Skill[] = [
  // Programming & Backend
  {
    name: "Python",
    category: "Programming & Backend",
    icon: "python",
    description:
      "Used Python to build DocuQuery, ResumeIQ and the Advanced Fitness Tracker.",
    color: "#3776AB",
  },
  {
    name: "Java",
    category: "Programming & Backend",
    icon: "java",
    description:
      "Understanding of object-oriented programming, classes, objects and core programming fundamentals.",
    color: "#ED8B00",
  },
  {
    name: "SQL",
    category: "Programming & Backend",
    icon: "sql",
    description:
      "Used database queries and relational database concepts for structured data management.",
    color: "#336791",
  },
  {
    name: "Django",
    category: "Programming & Backend",
    icon: "django",
    description:
      "Used Django to develop ResumeIQ's backend workflows and resume analysis features.",
    color: "#092E20",
  },
  {
    name: "FastAPI",
    category: "Programming & Backend",
    icon: "fastapi",
    description:
      "A Python framework for building high-performance REST APIs and backend services.",
    color: "#009688",
  },
  {
    name: "REST API",
    category: "Programming & Backend",
    icon: "rest-api",
    description:
      "Understand API communication and backend workflows for exchanging application data.",
    color: "#8A6D1A",
  },
  {
    name: "HTML5",
    category: "Programming & Backend",
    icon: "html5",
    description: "Used to structure web pages and application interfaces.",
    color: "#E34F26",
  },
  {
    name: "CSS3",
    category: "Programming & Backend",
    icon: "css3",
    description:
      "Used to style web pages with layouts, spacing and responsive design.",
    color: "#1572B6",
  },
  {
    name: "Streamlit",
    category: "Programming & Backend",
    icon: "streamlit",
    description:
      "Used to build the interactive interface of the Advanced Fitness Tracker.",
    color: "#FF4B4B",
  },

  // Databases
  {
    name: "PostgreSQL",
    category: "Databases",
    icon: "postgresql",
    description:
      "Relational database technology used in the ResumeIQ project workflow.",
    color: "#4169E1",
  },
  {
    name: "MySQL",
    category: "Databases",
    icon: "mysql",
    description:
      "Relational database used to store and manage structured application data.",
    color: "#4479A1",
  },
  {
    name: "SQLite",
    category: "Databases",
    icon: "sqlite",
    description:
      "Lightweight relational database suitable for local application storage and testing.",
    color: "#003B57",
  },

  // Data Science & Analytics
  {
    name: "Pandas",
    category: "Data Science & Analytics",
    icon: "pandas",
    description:
      "Used to clean, transform and process fitness and sales datasets.",
    color: "#150458",
  },
  {
    name: "NumPy",
    category: "Data Science & Analytics",
    icon: "numpy",
    description:
      "Used for numerical operations and array-based data processing in Python.",
    color: "#013243",
  },
  {
    name: "Matplotlib",
    category: "Data Science & Analytics",
    icon: "matplotlib",
    description: "Used to create charts and visualize numerical data.",
    color: "#11557C",
  },
  {
    name: "Plotly",
    category: "Data Science & Analytics",
    icon: "plotly",
    description:
      "Used to create interactive visualizations for the Fitness Tracker and dashboards.",
    color: "#3F4F75",
  },
  {
    name: "Power BI",
    category: "Data Science & Analytics",
    icon: "power-bi",
    description:
      "Created an interactive Mobile Sales Dashboard to analyze business performance.",
    color: "#D97706",
  },
  {
    name: "Excel",
    category: "Data Science & Analytics",
    icon: "excel",
    description:
      "Used for data organization, analysis and spreadsheet-based reporting.",
    color: "#217346",
  },

  // AI, NLP & Machine Learning
  {
    name: "LLM Integration",
    category: "AI, NLP & Machine Learning",
    icon: "llm",
    description:
      "Integrated Ollama with DocuQuery to generate answers from retrieved PDF content.",
    color: "#111111",
  },
  {
    name: "NLP",
    category: "AI, NLP & Machine Learning",
    icon: "nlp",
    description:
      "Applied natural language processing concepts to resume analysis and document understanding.",
    color: "#6D28D9",
  },
  {
    name: "Sentence Transformers",
    category: "AI, NLP & Machine Learning",
    icon: "sentence-transformers",
    description:
      "Generated text embeddings for semantic document retrieval in DocuQuery.",
    color: "#D97706",
  },
  {
    name: "FAISS",
    category: "AI, NLP & Machine Learning",
    icon: "faiss",
    description:
      "Used similarity search to retrieve relevant document chunks in DocuQuery.",
    color: "#0284C7",
  },
  {
    name: "spaCy",
    category: "AI, NLP & Machine Learning",
    icon: "spacy",
    description:
      "NLP library for processing text and extracting linguistic information.",
    color: "#09A3D5",
  },
  {
    name: "NLTK",
    category: "AI, NLP & Machine Learning",
    icon: "nltk",
    description:
      "Python toolkit for tokenization and other natural language processing tasks.",
    color: "#0D9488",
  },
  {
    name: "Random Forest",
    category: "AI, NLP & Machine Learning",
    icon: "random-forest",
    description:
      "Used a Random Forest model in the Advanced Fitness Tracker for prediction.",
    color: "#16A34A",
  },

  // Developer Tools
  {
    name: "Git",
    category: "Developer Tools",
    icon: "git",
    description:
      "Used version control to track project changes and manage development work.",
    color: "#F05032",
  },
  {
    name: "GitHub",
    category: "Developer Tools",
    icon: "github",
    description:
      "Used to maintain and showcase project source code and repositories.",
    color: "#181717",
  },
  {
    name: "VS Code",
    category: "Developer Tools",
    icon: "vscode",
    description:
      "Used as the primary code editor for Python and web development projects.",
    color: "#007ACC",
  },
  {
    name: "Jupyter Notebook",
    category: "Developer Tools",
    icon: "jupyter",
    description:
      "Used for interactive Python coding, data exploration and experimentation.",
    color: "#F37626",
  },
  {
    name: "Agile",
    category: "Developer Tools",
    icon: "agile",
    description:
      "Familiarity with iterative development, task planning and continuous improvement.",
    color: "#8A6D1A",
  },
];

const categoryOrder: SkillCategory[] = [
  "Programming & Backend",
  "Databases",
  "Data Science & Analytics",
  "AI, NLP & Machine Learning",
  "Developer Tools",
];

export const skillGroups: SkillGroup[] = categoryOrder.map((category) => ({
  category,
  items: skills.filter((skill) => skill.category === category),
}));
