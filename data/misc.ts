import type { Certification, Award, FAQ, GalleryItem, Stat } from "@/types";

export const certifications: Certification[] = [
  {
    id: "1",
    title: "AWS Solutions Architect Professional",
    organization: "Amazon Web Services",
    date: "2024",
    credentialId: "AWS-SAP-2024-78432",
    verifyUrl: "https://aws.amazon.com/verification",
    image: "/images/placeholder.svg",
  },
  {
    id: "2",
    title: "Google UX Design Professional Certificate",
    organization: "Google / Coursera",
    date: "2023",
    credentialId: "GUX-2023-45291",
    verifyUrl: "https://coursera.org/verify",
    image: "/images/placeholder.svg",
  },
  {
    id: "3",
    title: "Meta Front-End Developer Professional",
    organization: "Meta / Coursera",
    date: "2023",
    credentialId: "META-FE-2023-12847",
    verifyUrl: "https://coursera.org/verify",
    image: "/images/placeholder.svg",
  },
  {
    id: "4",
    title: "Certified Kubernetes Administrator",
    organization: "Cloud Native Computing Foundation",
    date: "2022",
    credentialId: "CKA-2022-93847",
    verifyUrl: "https://cncf.io/certification",
    image: "/images/placeholder.svg",
  },
];

export const awards: Award[] = [
  {
    id: "1",
    title: "Awwwards Site of the Day",
    organization: "Awwwards",
    date: "2024",
    description: "Recognized for outstanding web design and development on the FinFlow Analytics Dashboard.",
    image: "/images/placeholder.svg",
  },
  {
    id: "2",
    title: "CSS Design Awards — Best UI",
    organization: "CSS Design Awards",
    date: "2023",
    description: "Best UI Design for the Luxe Commerce Platform e-commerce experience.",
    image: "/images/placeholder.svg",
  },
  {
    id: "3",
    title: "Developer of the Year",
    organization: "Tech Community Awards",
    date: "2023",
    description: "Honored for contributions to open-source and mentorship in the developer community.",
    image: "/images/placeholder.svg",
  },
];

export const faqs: FAQ[] = [
  {
    id: "1",
    question: "What is your typical project timeline?",
    answer:
      "Project timelines vary based on scope. A landing page typically takes 2-3 weeks, while a full web application can take 2-4 months. I provide detailed timelines during our discovery call.",
  },
  {
    id: "2",
    question: "Do you work with clients internationally?",
    answer:
      "Absolutely! I've worked with clients in over 12 countries. I'm flexible with time zones and use async communication tools to ensure smooth collaboration regardless of location.",
  },
  {
    id: "3",
    question: "What is your pricing model?",
    answer:
      "I offer both fixed-price projects and hourly consulting. Fixed-price works best for well-defined projects, while hourly is ideal for ongoing support or exploratory work. Contact me for a custom quote.",
  },
  {
    id: "4",
    question: "Do you provide ongoing support after launch?",
    answer:
      "Yes! I offer maintenance packages and ongoing support retainer options. This includes bug fixes, performance monitoring, security updates, and feature enhancements.",
  },
  {
    id: "5",
    question: "Can you work with my existing team?",
    answer:
      "Definitely. I frequently collaborate with in-house teams, providing specialized expertise while integrating seamlessly with existing workflows and tools.",
  },
  {
    id: "6",
    question: "What technologies do you specialize in?",
    answer:
      "My core stack includes Next.js, React, TypeScript, Node.js, and Tailwind CSS. I also work with React Native, Python, PostgreSQL, AWS, and various design tools like Figma.",
  },
];

export const galleryItems: GalleryItem[] = [
  { id: "1", title: "Home Office Setup", category: "Workspace", image: "/images/placeholder.svg" },
  { id: "2", title: "React Summit 2025", category: "Conferences", image: "/images/placeholder.svg" },
  { id: "3", title: "Team Workshop", category: "Events", image: "/images/placeholder.svg" },
  { id: "4", title: "Project Launch Party", category: "Projects", image: "/images/placeholder.svg" },
  { id: "5", title: "Design Sprint", category: "Workspace", image: "/images/placeholder.svg" },
  { id: "6", title: "Tech Talk SF", category: "Speaking", image: "/images/placeholder.svg" },
];

export const stats: Stat[] = [
  { id: "1", label: "Projects Completed", value: 50, suffix: "+" },
  { id: "2", label: "Happy Clients", value: 30, suffix: "+" },
  { id: "3", label: "Years Experience", value: 5, suffix: "+" },
  { id: "4", label: "Technologies", value: 15, suffix: "+" },
  { id: "5", label: "Open Source", value: 10, suffix: "+" },
  { id: "6", label: "Countries Served", value: 8, suffix: "+" },
];

export const aboutContent = {
  mission:
    "To craft digital experiences that empower businesses, delight users, and push the boundaries of what's possible on the web.",
  vision:
    "A world where every digital interaction feels intuitive, beautiful, and purposeful — where technology serves humanity with elegance.",
  values: ["Excellence", "Integrity", "Innovation", "Collaboration", "Impact"],
  journey: [
    { year: "2020", title: "Started Freelancing", description: "Began building websites for local businesses" },
    { year: "2021", title: "First Full-Time Role", description: "Joined a startup as a full-stack developer" },
    { year: "2023", title: "Senior Developer", description: "Led frontend initiatives on product teams" },
    { year: "2024", title: "Independent Consultant", description: "Launched independent consulting practice" },
  ],
  education: [
    { degree: "B.S. Computer Science", school: "Your University", year: "2020" },
    { degree: "Professional Certificate", school: "Online Platform", year: "2023" },
  ],
  languages: ["English (Native)", "Spanish (Conversational)", "French (Basic)"],
  funFacts: [
    "Passionate about clean code and thoughtful design",
    "Contributor to open-source projects",
    "Always learning new technologies",
    "Enjoys mentoring junior developers",
    "Believes in building accessible products",
  ],
};

