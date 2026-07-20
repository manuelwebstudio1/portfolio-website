import type { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    slug: "nextjs-performance-guide",
    title: "The Ultimate Next.js Performance Optimization Guide",
    excerpt:
      "Learn proven techniques to achieve perfect Lighthouse scores and deliver blazing-fast web experiences.",
    content: `## Introduction

Performance is not optional in modern web development. Users expect instant loading, smooth interactions, and seamless experiences across all devices.

## Key Strategies

### 1. Server Components
Leverage React Server Components to reduce client-side JavaScript and improve initial page load.

### 2. Image Optimization
Use \`next/image\` with proper sizing, modern formats (WebP/AVIF), and blur placeholders.

### 3. Code Splitting
Implement dynamic imports for heavy components and route-based splitting.

### 4. Caching Strategy
Configure ISR, edge caching, and proper cache headers for optimal delivery.

## Conclusion

With these techniques, achieving 100 Lighthouse performance scores is within reach for any Next.js application.`,
    category: "Development",
    tags: ["Next.js", "Performance", "React"],
    date: "2026-03-15",
    readTime: "8 min read",
    featured: true,
    image: "/images/placeholder.svg",
    author: "Alex Morgan",
  },
  {
    slug: "design-systems-scale",
    title: "Building Design Systems That Scale",
    excerpt:
      "How to create maintainable design systems that grow with your product and team.",
    content: `## Why Design Systems Matter

A well-crafted design system ensures consistency, speeds up development, and maintains quality as teams grow.

## Core Components

- **Tokens**: Colors, spacing, typography as single source of truth
- **Components**: Reusable UI building blocks
- **Documentation**: Clear usage guidelines and examples

## Best Practices

Start small, iterate based on real usage, and involve designers and developers equally in the process.`,
    category: "Design",
    tags: ["Design Systems", "UI/UX", "Figma"],
    date: "2026-02-28",
    readTime: "6 min read",
    featured: true,
    image: "/images/placeholder.svg",
    author: "Alex Morgan",
  },
  {
    slug: "ai-in-web-development",
    title: "Integrating AI into Modern Web Applications",
    excerpt:
      "Practical approaches to adding AI capabilities to your web apps without compromising performance.",
    content: `## The AI Revolution in Web Dev

AI is transforming how we build and interact with web applications. From chatbots to content generation, the possibilities are endless.

## Implementation Patterns

1. **Streaming responses** for real-time AI interactions
2. **Edge functions** for low-latency inference
3. **Caching** for repeated queries

## Getting Started

Start with OpenAI's API or open-source models via Ollama for local development.`,
    category: "AI",
    tags: ["AI", "OpenAI", "Machine Learning"],
    date: "2026-01-20",
    readTime: "10 min read",
    featured: false,
    image: "/images/placeholder.svg",
    author: "Alex Morgan",
  },
  {
    slug: "freelance-pricing-strategies",
    title: "Freelance Pricing Strategies That Actually Work",
    excerpt:
      "Stop undercharging. Learn how to price your services confidently and communicate value effectively.",
    content: `## Value-Based Pricing

Shift from hourly rates to value-based pricing. Clients pay for outcomes, not hours.

## Key Principles

- Understand the business impact of your work
- Package services into clear tiers
- Always include a discovery phase

## Communication

Learn to articulate ROI and justify your rates with confidence.`,
    category: "Business",
    tags: ["Freelance", "Pricing", "Business"],
    date: "2025-12-10",
    readTime: "5 min read",
    featured: false,
    image: "/images/placeholder.svg",
    author: "Alex Morgan",
  },
];

export const blogCategories = ["All", "Development", "Design", "AI", "Business"];

