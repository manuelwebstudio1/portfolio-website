"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data/experience";
import { MotionSection } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";
import { Badge } from "@/components/ui/badge";

export function ExperienceSection() {
  return (
    <MotionSection id="experience" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Experience"
          title="Professional Journey"
          description="A track record of delivering impactful solutions across startups, agencies, and enterprises."
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-8 top-0 hidden h-full w-px bg-accent/20 md:block" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative mb-12 pl-0 md:pl-20 last:mb-0"
            >
              <div className="absolute left-5 top-2 hidden h-6 w-6 rounded-full border-4 border-background bg-accent shadow-md md:block dark:border-dark-bg" />

              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-lg dark:border-white/5 dark:bg-dark-bg/80 md:p-8">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-primary dark:text-white">{exp.role}</h3>
                    <p className="text-secondary font-medium">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-light-text">{exp.duration}</p>
                    <p className="text-xs text-light-text">{exp.location}</p>
                  </div>
                </div>

                <ul className="mb-4 space-y-2">
                  {exp.achievements.map((a) => (
                    <li key={a} className="flex gap-2 text-sm text-light-text">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                      {a}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((t) => (
                    <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
