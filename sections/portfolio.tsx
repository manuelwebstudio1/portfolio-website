"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight, FileText } from "lucide-react";
import { projects, projectCategories } from "@/data/projects";
import { MotionSection } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <MotionSection id="portfolio" className="bg-card py-24 dark:bg-dark-bg/50 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Portfolio"
          title="Featured Projects"
          description="A selection of work that showcases my expertise across industries and technologies."
        />

        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-all",
                activeCategory === cat
                  ? "bg-accent text-white shadow-md"
                  : "bg-white text-light-text hover:text-accent dark:bg-white/5 dark:hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group gradient-border overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-accent/5">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 transition-all duration-300 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
                    {project.liveUrl && (
                      <Button size="sm" variant="glass" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-3 w-3" /> Live
                        </a>
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button size="sm" variant="glass" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-3 w-3" /> Code
                        </a>
                      </Button>
                    )}
                    <Button size="sm" variant="glass" asChild>
                      <Link href={`/projects/${project.slug}`}>
                        <FileText className="h-3 w-3" /> Case Study
                      </Link>
                    </Button>
                  </div>
                  {project.featured && (
                    <Badge className="absolute top-4 left-4" variant="accent">Featured</Badge>
                  )}
                </div>
                <div className="glass-card rounded-2xl p-6 dark:bg-surface-elevated/90">
                  <div className="mb-2 flex items-center justify-between">
                    <Badge variant="outline">{project.category}</Badge>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-light-text transition-colors hover:text-accent"
                      aria-label={`View ${project.title} case study`}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </Link>
                  </div>
                  <h3 className="font-display mb-2 text-xl font-bold text-text dark:text-white">{project.title}</h3>
                  <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-light-text">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((t) => (
                      <Badge key={t} variant="default" className="text-xs">{t}</Badge>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </MotionSection>
  );
}
