import type { Skill } from "@/types";

export const skills: Skill[] = [
  { id: "1", name: "React / Next.js", category: "Frontend", level: 95, years: 6, projects: 48, icon: "Code2" },
  { id: "2", name: "TypeScript", category: "Frontend", level: 92, years: 5, projects: 42, icon: "FileCode" },
  { id: "3", name: "Tailwind CSS", category: "Frontend", level: 94, years: 4, projects: 55, icon: "Palette" },
  { id: "4", name: "Node.js", category: "Backend", level: 88, years: 6, projects: 35, icon: "Server" },
  { id: "5", name: "Python", category: "Backend", level: 82, years: 4, projects: 22, icon: "Terminal" },
  { id: "6", name: "PostgreSQL", category: "Database", level: 85, years: 5, projects: 30, icon: "Database" },
  { id: "7", name: "React Native", category: "Mobile", level: 80, years: 3, projects: 12, icon: "Smartphone" },
  { id: "8", name: "AWS / Vercel", category: "Cloud", level: 86, years: 4, projects: 28, icon: "Cloud" },
  { id: "9", name: "Figma", category: "UI/UX", level: 90, years: 5, projects: 60, icon: "Figma" },
  { id: "10", name: "Docker / CI/CD", category: "DevOps", level: 78, years: 3, projects: 18, icon: "Container" },
  { id: "11", name: "OpenAI / ML", category: "AI", level: 75, years: 2, projects: 10, icon: "Brain" },
  { id: "12", name: "Zapier / n8n", category: "Automation", level: 88, years: 3, projects: 25, icon: "Workflow" },
];

export const skillCategories = [
  "Frontend",
  "Backend",
  "Mobile",
  "Cloud",
  "UI/UX",
  "Design",
  "Database",
  "DevOps",
  "AI",
  "Automation",
  "Marketing",
  "Business",
] as const;
