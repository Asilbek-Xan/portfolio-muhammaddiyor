import type { Experience, Project, Skill } from "../types";

export const defaultProjects: Project[] = [
  {
    id: "blogify",
    title: "Article Hub",
    description: "A contemporary article platform with browsing, search, categories and an administration flow.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80",
    technologies: ["React", "TypeScript", "Tailwind"],
    github: "https://github.com/",
    live: "https://vercel.com/",
    featured: true
  },
  {
    id: "ai-project",
    title: "Smart AI Hub",
    description: "A polished AI-oriented web interface with adaptive UI and API-ready structure.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80",
    technologies: ["React", "TypeScript", "API"],
    github: "https://github.com/",
    live: "https://vercel.com/",
    featured: true
  },
  {
    id: "cars-api",
    title: "Auto Finder",
    description: "A searchable vehicle application with filters, cards, pagination and adaptive layout.",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
    technologies: ["JavaScript", "REST API", "CSS"],
    github: "https://github.com/",
    live: "https://vercel.com/",
    featured: true
  },
  {
    id: "todo",
    title: "Task Organizer",
    description: "A useful task organizer with CRUD actions, filtering, sorting and pagination.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80",
    technologies: ["React", "API", "Tailwind"],
    github: "https://github.com/",
    live: "https://vercel.com/",
    featured: true
  }
];

export const defaultSkills: Skill[] = [
  { id: "s1", name: "HTML / CSS", category: "Frontend", level: 95 },
  { id: "s2", name: "JavaScript", category: "Frontend", level: 90 },
  { id: "s3", name: "TypeScript", category: "Frontend", level: 82 },
  { id: "s4", name: "React", category: "Frontend", level: 88 },
  { id: "s5", name: "Tailwind CSS", category: "Frontend", level: 92 },
  { id: "s6", name: "Node.js", category: "Backend", level: 70 },
  { id: "s7", name: "REST API", category: "Backend", level: 82 },
  { id: "s8", name: "Git / GitHub", category: "Tools", level: 88 },
  { id: "s9", name: "VS Code", category: "Tools", level: 95 }
];

export const defaultExperience: Experience[] = [
  {
    id: "e1",
    role: "Frontend Engineer",
    company: "Independent / Personal Work",
    period: "2025 — Present",
    description: "Creating adaptive web applications with React, TypeScript, APIs and contemporary interface systems.",
    type: "work"
  },
  {
    id: "e2",
    role: "Frontend Engineering Student",
    company: "Najot Ta'lim",
    period: "2025 — 2026",
    description: "Learning JavaScript, TypeScript, React, Git, APIs and frontend structure through hands-on projects.",
    type: "education"
  },
  {
    id: "e3",
    role: "JavaScript Developer",
    company: "Independent Study",
    period: "2024 — 2025",
    description: "Practiced JavaScript fundamentals, DOM, asynchronous programming, REST APIs and CRUD patterns.",
    type: "education"
  }
];
