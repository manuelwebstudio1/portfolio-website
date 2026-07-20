import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "1",
    company: "TechVentures Inc.",
    role: "Senior Full-Stack Developer",
    duration: "2022 — Present",
    location: "San Francisco, CA",
    achievements: [
      "Led development of flagship SaaS product serving 50K+ users",
      "Reduced page load times by 60% through performance optimization",
      "Mentored team of 5 junior developers",
    ],
    responsibilities: [
      "Architect and build scalable web applications",
      "Lead code reviews and establish engineering best practices",
      "Collaborate with design and product teams on feature delivery",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    id: "2",
    company: "Digital Craft Agency",
    role: "Lead Frontend Developer",
    duration: "2019 — 2022",
    location: "Remote",
    achievements: [
      "Delivered 30+ client projects with 100% on-time delivery",
      "Won Awwwards Site of the Day for client project",
      "Built reusable component library used across all projects",
    ],
    responsibilities: [
      "Develop pixel-perfect, responsive interfaces",
      "Implement complex animations and interactions",
      "Client communication and technical scoping",
    ],
    technologies: ["React", "Vue.js", "GSAP", "Framer Motion", "Tailwind CSS"],
  },
  {
    id: "3",
    company: "StartupLab",
    role: "Full-Stack Developer",
    duration: "2017 — 2019",
    location: "New York, NY",
    achievements: [
      "Built MVP that secured $2M seed funding",
      "Implemented CI/CD pipeline reducing deploy time by 80%",
      "Designed and developed mobile app from scratch",
    ],
    responsibilities: [
      "Full-stack development across web and mobile",
      "Database design and API development",
      "DevOps and infrastructure management",
    ],
    technologies: ["React Native", "Node.js", "MongoDB", "Docker", "Firebase"],
  },
  {
    id: "4",
    company: "Freelance",
    role: "Web Developer & Designer",
    duration: "2015 — 2017",
    location: "Global",
    achievements: [
      "Completed 50+ projects for clients in 12 countries",
      "Maintained 5-star rating across all platforms",
      "Built long-term relationships with 20+ repeat clients",
    ],
    responsibilities: [
      "End-to-end project delivery from concept to launch",
      "UI/UX design and brand identity creation",
      "Client relationship management",
    ],
    technologies: ["WordPress", "HTML/CSS", "JavaScript", "Photoshop", "Figma"],
  },
];
