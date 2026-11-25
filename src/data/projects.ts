import type { Project } from "../types";

export const projects: Project[] = [
  {
    title: "DocuQuery – RAG-Based PDF Q&A System",
    description:
      "Built a local RAG pipeline covering PDF extraction, chunking, and embedding generation. Implemented FAISS vector search to retrieve relevant chunks, with Llama 3 via Ollama generating answers locally.",
    tags: ["Python", "FAISS", "Sentence Transformers", "Llama 3", "Ollama"],
    repoUrl: "https://github.com/Sumitpandey-11",
    year: "2025",
  },
  {
    title: "ResumeIQ – AI-Powered Resume Analyzer",
    description:
      "Developed a Django web application with PostgreSQL and REST API integration to analyze resumes using a locally hosted LLM. Designed NLP-based keyword extraction and scoring logic to generate ATS compatibility scores.",
    tags: ["Python", "Django", "PostgreSQL", "Llama (Ollama)", "NLP"],
    repoUrl: "https://github.com/Sumitpandey-11",
    year: "2024",
  },
  {
    title: "Mobile Sales Dashboard",
    description:
      "Built an interactive dashboard analyzing ₹769M+ in sales, 19K+ units, and 4K+ transactions with DAX-based KPIs. Used Power Query to clean and transform data; added slicers for city, brand, and trend analysis.",
    tags: ["Power BI", "Power Query", "DAX", "Excel"],
    year: "2024",
  },
  {
    title: "Advanced Fitness Tracker",
    description:
      "Engineered a Pandas data pipeline and real-time dashboard that generates trend insights and personalized recommendations.",
    tags: ["Python", "Streamlit", "Pandas", "Plotly"],
    repoUrl: "https://github.com/Sumitpandey-11",
    year: "2023",
  },
];
