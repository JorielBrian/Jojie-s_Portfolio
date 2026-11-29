// Portfolio content. Keep placeholder values clearly marked until verified by the portfolio owner.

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
    name: "Jojie Compassion",
    role: "BS Information Technology student",
    tagline: "I build small, useful web apps and I'm learning how to build them well.",
    location: "Philippines",
    email: "jojie.compassion@example.com",
    available: "Open to internships and OJT placements",
    socials: [
      { label: "GitHub", href: "https://github.com/example" },
      { label: "LinkedIn", href: "https://linkedin.com/in/example" },
    ],
    now: [
      { label: "Studying", value: "3rd year BSIT, Web Systems track" },
      { label: "Building", value: "Campus Queue, a queueing app for the registrar" },
      { label: "Learning", value: "TypeScript, PostgreSQL, Linux basics" },
    ],
  },

  about: {
    paragraphs: [
      "I'm a third-year IT student who likes turning everyday school problems into working software. Most of my projects started because something was annoying me or my classmates.",
      "I'm strongest on the web side, and I'm slowly picking up databases and networking. I care about code that is readable enough for a teammate to pick up without me explaining it.",
      "Outside class I help with the campus tech org, tinker with a home Linux box, and play too much chess.",
    ],
    interests: ["Web development", "Databases", "Linux", "Chess", "Campus tech org"],
  },

  education: [
    {
      school: "Sample State University",
      program: "BS Information Technology",
      period: "2023 – 2027 (expected)",
      note: "Web Systems track. Dean's list, 2 semesters.",
    },
    {
      school: "Sample National High School",
      program: "STEM Strand",
      period: "2021 – 2023",
      note: "",
    },
  ],

  timeline: [
    { year: "2023", title: "Started BSIT", detail: "First programming course: C, then Java." },
    { year: "2024", title: "Joined the campus tech org", detail: "Maintained the org's event registration page." },
    { year: "2025", title: "Built Campus Queue", detail: "Team project that became a real pilot at the registrar." },
    { year: "2026", title: "Looking for OJT", detail: "Targeting web or data support roles." },
  ],

  skills: [
    {
      group: "Frontend",
      items: [
        { name: "HTML & CSS", level: "comfortable" },
        { name: "JavaScript", level: "comfortable" },
        { name: "React", level: "comfortable" },
        { name: "Tailwind CSS", level: "comfortable" },
        { name: "Next.js", level: "learning" },
        { name: "TypeScript", level: "learning" },
      ],
    },
    {
      group: "Backend & Data",
      items: [
        { name: "PHP", level: "comfortable" },
        { name: "MySQL", level: "comfortable" },
        { name: "Node.js", level: "learning" },
        { name: "PostgreSQL", level: "learning" },
        { name: "REST APIs", level: "learning" },
      ],
    },
    {
      group: "Tools & Systems",
      items: [
        { name: "Git & GitHub", level: "comfortable" },
        { name: "VS Code", level: "comfortable" },
        { name: "Linux command line", level: "learning" },
        { name: "Networking basics", level: "learning" },
        { name: "Docker", level: "learning" },
      ],
    },
  ] as { group: string; items: { name: string; level: SkillLevel }[] }[],

  projects: [
    {
      slug: "campus-queue",
      title: "Campus Queue",
      summary: "A web app that lets students take a queue number from their phone instead of lining up at the registrar.",
      category: "Web",
      stack: ["React", "PHP", "MySQL"],
      featured: true,
      year: 2025,
      repo: "https://github.com/example/campus-queue",
      demo: "https://example.com/campus-queue",
    },
    {
      slug: "grade-tracker",
      title: "Grade Tracker",
      summary: "Tracks quizzes and exams per subject and shows what score you still need to hit your target grade.",
      category: "Web",
      stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      featured: true,
      year: 2026,
      repo: "https://github.com/example/grade-tracker",
      demo: "https://example.com/grade-tracker",
    },
    {
      slug: "org-events",
      title: "Org Events Page",
      summary: "Event listing and registration page for the campus tech org, with a simple admin view for officers.",
      category: "Web",
      stack: ["HTML", "JavaScript", "PHP"],
      featured: true,
      year: 2024,
      repo: "https://github.com/example/org-events",
    },
    {
      slug: "attendance-sheet-cleaner",
      title: "Attendance Sheet Cleaner",
      summary: "Python script that merges messy attendance CSVs from several sections into one clean report.",
      category: "Data",
      stack: ["Python", "Pandas"],
      featured: false,
      year: 2025,
      repo: "https://github.com/example/attendance-cleaner",
    },
    {
      slug: "wifi-survey",
      title: "Dorm Wi-Fi Survey",
      summary: "Network class project: measured signal strength across a dorm floor and mapped the dead zones.",
      category: "Systems",
      stack: ["Wireshark", "Linux", "Excel"],
      featured: false,
      year: 2025,
      repo: "https://github.com/example/wifi-survey",
    },
    {
      slug: "budget-buddy",
      title: "Budget Buddy",
      summary: "Mobile-friendly expense tracker for students living on a weekly allowance.",
      category: "Mobile",
      stack: ["React", "Firebase"],
      featured: false,
      year: 2024,
      repo: "https://github.com/example/budget-buddy",
    },
  ] as Project[],
};

export type PortfolioData = typeof data;
