# Premium Portfolio Website

A world-class, production-ready portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. Designed to impress clients, recruiters, and companies with a premium, agency-quality experience.

## Features

- **Premium Design** — Minimalist, luxury aesthetic with glassmorphism, gradients, and micro-animations
- **Full Sections** — Hero, About, Skills, Services, Portfolio, Experience, Testimonials, Stats, Blog, Certifications, Awards, Gallery, FAQ, Contact
- **Case Study Pages** — Dedicated project pages with full case study content
- **Blog System** — Search, categories, tags, and individual post pages
- **Dark/Light Mode** — Theme toggle with persistence via `next-themes`
- **Command Palette** — Quick navigation with `Ctrl/Cmd + K`
- **Contact Form** — Validated form with Zod, rate limiting, and Resend email integration
- **Admin Dashboard** — Demo admin panel for content overview
- **SEO Optimized** — Meta tags, Open Graph, Twitter Cards, JSON-LD, sitemap, robots.txt
- **Accessible** — WCAG AA, ARIA labels, keyboard navigation, reduced motion support
- **Performance** — Next.js Image optimization, code splitting, lazy loading

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Framework | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion, GSAP-ready |
| UI | ShadCN-style Radix components |
| Forms | React Hook Form + Zod |
| Icons | Lucide React |
| Analytics | Vercel Analytics |
| Email | Resend (optional) |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Customization Guide

### Personal Information

Edit `config/site.ts` to update your name, bio, contact details, social links, and SEO metadata.

### Content

All content lives in the `data/` directory:

| File | Content |
|------|---------|
| `data/skills.ts` | Skills and proficiency levels |
| `data/services.ts` | Service offerings |
| `data/projects.ts` | Portfolio projects and case studies |
| `data/experience.ts` | Work experience timeline |
| `data/testimonials.ts` | Client testimonials |
| `data/blog.ts` | Blog posts |
| `data/misc.ts` | Certifications, awards, FAQ, gallery, stats |

### Images

Replace `/public/images/placeholder.svg` with your own images, then update paths in the data files. Recommended formats: WebP or AVIF for photos, SVG for icons.

### Colors

Brand colors are defined in `app/globals.css` under `@theme inline`:

- Primary: `#0A2540`
- Secondary: `#2563EB`
- Accent: `#38BDF8`

### Contact Form

To enable email notifications:

1. Create a [Resend](https://resend.com) account
2. Add your API key to `.env.local`:
   ```
   RESEND_API_KEY=re_xxxx
   CONTACT_EMAIL=your@email.com
   FROM_EMAIL=Portfolio <noreply@yourdomain.com>
   ```

Without configuration, form submissions are logged to the server console.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository on [Vercel](https://vercel.com)
3. Add environment variables from `.env.example`
4. Deploy

### Other Platforms

The site works on any platform supporting Next.js:

- Netlify
- Railway
- AWS Amplify
- Docker

Set `NEXT_PUBLIC_SITE_URL` to your production domain.

## Project Structure

```
├── app/                  # Next.js App Router pages
│   ├── api/contact/      # Contact form API
│   ├── blog/             # Blog listing & posts
│   ├── projects/         # Case study pages
│   └── admin/            # Admin dashboard
├── components/           # Reusable UI components
│   └── ui/               # ShadCN-style primitives
├── sections/             # Homepage sections
├── data/                 # Content data files
├── config/               # Site configuration
├── constants/            # Navigation & constants
├── types/                # TypeScript types
├── lib/                  # Utilities
├── animations/           # Framer Motion variants
├── hooks/                # Custom React hooks
└── public/               # Static assets
```

## Environment Variables

See `.env.example` for all available variables.

## License

MIT — Use freely for personal and commercial projects.
