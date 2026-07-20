"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  Download,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { HeroVisual } from "@/components/hero-visual";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  const { hero, author } = siteConfig;

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-32 md:pb-40">
      {/* Background layers */}
      <div className="absolute inset-0 bg-dark-bg dark:bg-dark-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(37,99,235,0.08),transparent)]" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20 lg:px-8">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <Badge variant="glass" className="gap-2 px-4 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              {author.availability}
            </Badge>
            <Badge variant="outline" className="border-white/10 px-4 py-1.5 text-white/70">
              {author.role}
            </Badge>
          </div>

          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-slate-400">
            {hero.greeting}
          </p>

          <h1 className="font-display text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            {author.name}
          </h1>

          <p className="mt-8 max-w-lg text-lg leading-relaxed text-slate-300 sm:text-xl sm:leading-relaxed">
            {author.tagline}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button variant="default" size="lg" asChild>
              <Link href="#contact">{hero.ctaPrimary}</Link>
            </Button>
            <Button variant="outline" size="lg" className="border-white/20 text-white hover:border-primary hover:bg-primary/10 hover:text-white" asChild>
              <Link href="#portfolio">{hero.ctaSecondary}</Link>
            </Button>
            <Button variant="ghost" size="lg" className="text-slate-300 hover:bg-white/5 hover:text-white" asChild>
              <a href={author.resume} download>
                <Download className="h-4 w-4" />
                {hero.ctaResume}
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Visual */}
        <div className="relative">
          <HeroVisual />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a
          href="#about"
          aria-label="Scroll to about section"
          className="flex flex-col items-center gap-2 text-slate-500 transition-colors hover:text-white"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.25em]">Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
            <ArrowDown className="h-4 w-4" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
