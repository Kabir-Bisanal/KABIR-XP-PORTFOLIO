export type SkillCategory = {
  category: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    items: ["Python", "SQL", "C#", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    category: "Data & Machine Learning",
    items: [
      "Pandas",
      "NumPy",
      "scikit-learn",
      "XGBoost",
      "Matplotlib",
      "Seaborn",
      "Time Series Forecasting",
      "Predictive Modeling",
    ],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "ASP.NET MVC",
      "Streamlit",
      "SQLAlchemy",
      "PostgreSQL",
      "Supabase",
      "Django",
    ],
  },
  {
    category: "Developer Tools & Concepts",
    items: [
      "Docker",
      "Git",
      "GitHub",
      "REST APIs",
      "JSON",
      "Data Structures & Algorithms",
      "OOP",
      "CI/CD (GitHub Actions)",
      "Vitest",
      "Playwright",
    ],
  },
];

export const technicalSkills = skillCategories.flatMap((group) => group.items);
