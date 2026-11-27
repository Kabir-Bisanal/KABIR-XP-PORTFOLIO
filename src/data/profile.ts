export type InternshipEntry = {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
};

export type CertificationEntry = {
  title: string;
  details: string;
};

export type ProfileData = {
  highlights: {
    title: string;
    detail: string;
  }[];
  name: string;
  initials: string;
  professionalTitle: string;
  shortIntroduction: string;
  location: string;
  degree: string;
  branch: string;
  college: string;
  university: string;
  educationPeriod: string;
  email: string;
  githubUrl: string;
  githubUsername: string;
  linkedInUrl: string;
  availability: string;
  internship: InternshipEntry;
  certification: CertificationEntry;
  coursework: string[];
};

export const profile: ProfileData = {
  name: "Kabir Bisanal",

  initials: "KB",

  professionalTitle: "Software Developer | Data/ML & Full-Stack Projects",

  shortIntroduction:
    "Computer Science undergraduate specializing in Data/ML and full-stack web development, building production-style projects spanning demand forecasting, role-based publishing platforms, and interactive web applications.",

  highlights: [
    {
      title: "SmartStock",
      detail: "582K+ observations • 22.14% WAPE",
    },
    {
      title: "Topicora",
      detail: "Full-stack CMS & publishing platform",
    },
    {
      title: "XP Portfolio",
      detail: "Live at kabirbisanal.com",
    },
  ],

  location: "Bengaluru, Karnataka",

  degree: "Bachelor of Engineering",

  branch: "Computer Science and Engineering",

  college: "S.E.A. College of Engineering and Technology",

  university: "Visvesvaraya Technological University",

  educationPeriod: "2023 – 2027 (Expected July 2027)",

  email: "kabirbisanal01@gmail.com",

  githubUrl: "https://github.com/Kabir-Bisanal",

  githubUsername: "Kabir-Bisanal",

  linkedInUrl: "https://www.linkedin.com/in/kabir-bisanal-638ba7276/",

  availability:
    "Available for internships, entry-level software roles, and project collaborations.",

  internship: {
    role: "Software Development Intern",
    company: "Rimbuss Pvt. Ltd.",
    period: "June 2026 – July 2026",
    location: "Bengaluru, Karnataka",
    highlights: [
      "Developed full-stack web modules using ASP.NET MVC and C#, implementing MVC architecture, custom routing, and RESTful CRUD APIs.",
      "Engineered relational database queries and schemas using SQL, connecting web applications to backend databases for reliable data persistence.",
      "Collaborated within an Agile engineering workflow utilizing Git and GitHub for branch management, commit hygiene, and code reviews.",
      "Participated in client requirement analysis and CRM workflow specification sessions, translating business operational logic into technical software designs.",
    ],
  },

  certification: {
    title: "Python for Data Science",
    details:
      "Data manipulation, visualization, exploratory analysis, and machine-learning foundations.",
  },

  coursework: [
    "Data Structures & Algorithms",
    "Data Science",
    "Web Development",
    "Computer Networks",
    "Database Management",
    "Object-Oriented Programming",
    "Artificial Intelligence",
  ],
};
