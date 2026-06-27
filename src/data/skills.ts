export interface SkillCategory {
  id: string;
  name: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "lang-frameworks",
    name: "Languages & Frameworks",
    skills: ["Python", "TypeScript", "JavaScript", "FastAPI", "Node.js"],
  },
  {
    id: "backend",
    name: "Backend & APIs",
    skills: ["REST APIs", "WebSockets", "JWT Auth", "SQLAlchemy", "Redis"],
  },
  {
    id: "databases",
    name: "Databases",
    skills: ["PostgreSQL", "SQLite", "FTS5 Full-Text Search"],
  },
  {
    id: "ai-ml",
    name: "AI / ML",
    skills: [
      "TensorFlow",
      "Machine Learning",
      "Deep Learning",
      "CNNs",
      "NLP",
    ],
  },
  {
    id: "data-ai-training",
    name: "Data & AI Training",
    skills: [
      "Data Annotation",
      "Transcription",
      "Data Entry & QA",
      "Research & Writing",
    ],
  },
  {
    id: "tools",
    name: "Tools",
    skills: ["Git", "GitHub", "Linux"],
  },
  {
    id: "spoken-languages",
    name: "Languages",
    skills: ["English (Fluent)", "Amharic (Native)", "Afan Oromoo (Native)"],
  },
];
