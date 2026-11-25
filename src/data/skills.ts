import type { SkillGroup } from "../types";

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming",
    items: [
      { name: "Python", icon: "🐍" },
      { name: "Java", icon: "☕" },
      { name: "SQL", icon: "🗃️" },
      { name: "HTML5", icon: "🌐" },
      { name: "CSS3", icon: "🎨" },
    ],
  },
  {
    category: "Backend & Full Stack",
    items: [
      { name: "Django", icon: "🟢" },
      { name: "FastAPI", icon: "⚡" },
      { name: "REST APIs", icon: "🔗" },
      { name: "Streamlit", icon: "📊" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "PostgreSQL", icon: "🐘" },
      { name: "MySQL", icon: "🐬" },
      { name: "SQLite", icon: "📁" },
    ],
  },
  {
    category: "Data & BI",
    items: [
      { name: "Pandas", icon: "🐼" },
      { name: "NumPy", icon: "🔢" },
      { name: "Matplotlib", icon: "📈" },
      { name: "Plotly", icon: "📉" },
      { name: "Power BI", icon: "📊" },
      { name: "Excel", icon: "📗" },
    ],
  },
  {
    category: "AI & LLM",
    items: [
      { name: "LLM Integration", icon: "🤖" },
      { name: "RAG", icon: "🔍" },
      { name: "NLP", icon: "💬" },
      { name: "FAISS", icon: "🧮" },
      { name: "spaCy", icon: "📝" },
    ],
  },
  {
    category: "Tools & Practices",
    items: [
      { name: "Git & GitHub", icon: "🔧" },
      { name: "VS Code", icon: "💻" },
      { name: "Jupyter", icon: "📓" },
      { name: "Agile", icon: "🔄" },
    ],
  },
];
