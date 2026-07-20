"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
import { skills, skillCategories } from "@/data/skills";
import { getLucideIcon } from "@/lib/icons";
import { MotionSection } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  const categories = ["All", ...skillCategories.filter((c) => skills.some((s) => s.category === c))];

  return (
    <MotionSection id="skills" className="bg-card py-24 dark:bg-dark-bg/50 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Skills & Expertise"
          title="Technologies I Master"
          description="A comprehensive toolkit honed over years of building products across industries."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-all",
                activeCategory === cat
                  ? "bg-accent text-white shadow-md shadow-accent/20"
                  : "bg-white text-light-text hover:text-accent dark:bg-white/5 dark:hover:text-accent"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((skill, i) => {
            const IconComponent = getLucideIcon(skill.icon, Code2);
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
              >
                <Card className="group h-full overflow-hidden transition-shadow hover:shadow-xl hover:shadow-accent/5">
                  <CardContent className="p-6">
                    <div className="mb-4 flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <Badge variant="outline">{skill.category}</Badge>
                    </div>
                    <h3 className="mb-1 text-lg font-bold text-primary dark:text-white">{skill.name}</h3>
                    <div className="mb-4 flex gap-4 text-xs text-light-text">
                      <span>{skill.years} yrs</span>
                      <span>{skill.projects} projects</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-light-text">Proficiency</span>
                        <span className="font-semibold text-accent">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
