/**
 * ─── CUSTOMIZE YOUR PORTFOLIO HERE ───
 * Edit the values below to personalize the entire site.
 */

export const siteConfig = {
  name: "Emmanuel Matthew",
  title: "Emmanuel Matthew — Full-Stack Developer & Designer",
  description:
    "Full-stack developer and designer crafting thoughtful digital products for ambitious brands.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com",
  ogImage: "/images/og-image.jpg",
  author: {
    name: "Emmanuel Matthew",
    role: "Full-Stack Developer & Designer",
    email: "hello@yourdomain.com",
    phone: "+1 (000) 000-0000",
    location: "Your City, Country",
    avatar: "/images/avatar.jpg",
    resume: "/resume.pdf",
    yearsOfExperience: 5,
    availability: "Available for new projects",
    tagline:
      "I design and build fast, accessible web experiences that help businesses grow.",
    bio: "I'm a full-stack developer focused on clean architecture, polished interfaces, and products that feel as good as they work.",
  },
  about: {
    title: "Thoughtful products, built with care",
    summary:
      "I help brands turn ideas into fast, reliable web experiences — from interface design to production-ready code.",
    highlights: [
      "Clean, user-focused interfaces",
      "Full-stack development with React & Next.js",
      "Performance and accessibility by default",
    ],
  },
  hero: {
    greeting: "Hi, I'm",
    ctaPrimary: "Start a Project",
    ctaSecondary: "View My Work",
    ctaResume: "Download Resume",
    /** Floating stat chips beside the hero visual */
    highlights: [
      { value: "50+", label: "Projects Delivered" },
      { value: "30+", label: "Happy Clients" },
      { value: "5+", label: "Years Experience" },
    ],
    /** Code shown in the hero editor mockup */
    codeLines: [
      { tokens: [{ text: "const", className: "text-purple-400" }, { text: " developer", className: "text-slate-300" }, { text: " = {", className: "text-slate-400" }] },
      { tokens: [{ text: "  name:", className: "text-slate-400" }, { text: ' "Emmanuel Matthew"', className: "text-emerald-400" }, { text: ",", className: "text-slate-400" }] },
      { tokens: [{ text: "  role:", className: "text-slate-400" }, { text: ' "Full-Stack Developer"', className: "text-emerald-400" }, { text: ",", className: "text-slate-400" }] },
      { tokens: [{ text: "  stack: [", className: "text-slate-400" }, { text: '"React"', className: "text-amber-400" }, { text: ", ", className: "text-slate-400" }, { text: '"Next.js"', className: "text-amber-400" }, { text: "],", className: "text-slate-400" }] },
      { tokens: [{ text: "  passion:", className: "text-slate-400" }, { text: ' "Building products that matter"', className: "text-emerald-400" }] },
      { tokens: [{ text: "};", className: "text-slate-400" }] },
    ],
  },
  social: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    twitter: "https://twitter.com/yourusername",
    instagram: "https://instagram.com/yourusername",
    facebook: "https://facebook.com/yourusername",
    whatsapp: "https://wa.me/10000000000",
    telegram: "https://t.me/yourusername",
    calendly: "https://calendly.com/yourusername",
  },
  officeHours: "Mon–Fri, 9:00 AM – 6:00 PM",
  keywords: [
    "full-stack developer",
    "web developer",
    "UI/UX designer",
    "React developer",
    "Next.js",
    "portfolio",
    "freelance developer",
  ],
} as const;
