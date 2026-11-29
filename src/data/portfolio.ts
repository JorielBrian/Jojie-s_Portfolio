// Verified portfolio information transcribed from Jojie's CV.
// Skills were supplied by the portfolio owner; no proficiency levels are stated.

export type SkillLevel = "comfortable" | "learning";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: "Web" | "Mobile" | "Data" | "Security" | "Systems";
  stack: string[];
  featured: boolean;
  year: number;
  repo: string;
  demo?: string;
};

export const data = {
  person: {
    name: "Jojie G. Compacion",
    role: "BS Computer Science Student",
    tagline:
      "A Computer Science student at AMA Computer Learning Center, pursuing opportunities to grow and contribute in an academic institution.",
    location: "Mabalacat City, Pampanga, Philippines",
    email: "Jojie20041904@gmail.com",
    phone: "0966-921-7606",
  },

  about: {
    objective:
      "To obtain a responsible position in an academic institution where personal experience and competency can provide opportunities for growth.",
  },

  education: [
    {
      level: "College",
      school: "AMA Computer Learning Center",
      program: "Bachelor of Science in Computer Science",
      period: "2023–2027",
      status: "Ongoing",
      location: "Brgy. Dau, Mabalacat City",
    },
    {
      level: "Senior High School",
      school: "Santos Ventura National High School",
      program: "Senior High School",
      period: "2022–2023",
      status: "Graduate",
      location: "Brgy. Tabun, Mabalacat City",
    },
    {
      level: "Junior High School",
      school: "Doña Asuncion Lee Integrated School",
      program: "Alternative Learning System (ALS)",
      period: "2020–2021",
      status: "Completed",
      location: "",
    },
    {
      level: "Primary",
      school: "Santos Ventura Elementary School",
      program: "Primary Education",
      period: "2019–2020",
      status: "Graduate",
      location: "Brgy. Tabun, Mabalacat City",
    },
  ],

  achievements: [
    "President's Lister, S.Y. 2025–2026 — AMA Computer Learning Center",
    "President's Lister, S.Y. 2024–2025 — AMA Computer Learning Center",
    "Dean's Lister, S.Y. 2023–2024 — AMA Computer Learning Center",
    "With Honors, Grade 11, S.Y. 2021–2022",
    "Peace/Protocol Officer, Supreme Student Government",
    "Champion, Modern Dance, S.Y. 2021–2022 — Santos Ventura National High School",
  ],

  seminars: [
    {
      title: "Kabataan Kontra Droga at Terorismo Advocacy Session",
      date: "November 9, 2022",
      venue:
        "Bale Katimawan, Pampanga PPO, City of San Fernando, Pampanga",
      description:
        "An awareness and enlightenment session about terrorism and the negative effects of illegal drugs on the youth.",
    },
    {
      title: "Caring for God's Children",
      date: "May 2026",
      venue:
        "Hills of Glory International Christian Center, Inc., 4J'S Compound, San Nicolas 1-West, Magalang, Pampanga, Philippines",
      description:
        "A psychoeducational seminar-workshop on developmentally responsive and safe engagement with children and adolescents.",
    },
  ],

  skills: [
    {
      group: "Frontend",
      items: [
        { name: "HTML" },
        { name: "CSS" },
        { name: "JavaScript" },
        { name: "React" },
      ],
    },
    {
      group: "Backend",
      items: [
        { name: "PHP" },
        { name: "Laravel" },
      ],
    },
  ] as { group: string; items: { name: string; level?: SkillLevel }[] }[],
  projects: [] as Project[],
};

export type PortfolioData = typeof data;
