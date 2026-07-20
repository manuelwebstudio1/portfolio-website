"use client";

import Link from "next/link";
import { Download, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { MotionSection } from "@/components/motion";
import { Button } from "@/components/ui/button";

export function AboutSection() {
  const { author, about } = siteConfig;

  return (
    <MotionSection id="about" className="border-y border-border bg-card/50 py-16 dark:border-white/10 dark:bg-white/[0.02] lg:py-20">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            About
          </span>
          <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-text dark:text-white sm:text-3xl">
            {about.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-light-text sm:text-lg">
            {about.summary}
          </p>
        </div>

        <ul className="mt-10 space-y-3">
          {about.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-xl border border-border bg-background px-4 py-3 text-sm text-light-text dark:border-white/10 dark:bg-dark-bg/60 dark:text-slate-300"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button variant="default" asChild>
            <a href={author.resume} download>
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </Button>
          <Button variant="outline" asChild>
            <Link href="#contact">
              Get in Touch
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </MotionSection>
  );
}
