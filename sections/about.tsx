"use client";

import { Download, MapPin, Globe } from "lucide-react";
import { siteConfig } from "@/config/site";
import { aboutContent } from "@/data/misc";
import { MotionSection } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function AboutSection() {
  return (
    <MotionSection id="about" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="About Me"
          title="Passionate About Building Exceptional Digital Products"
          description={siteConfig.author.bio}
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div>
              <h3 className="mb-3 text-lg font-bold text-primary dark:text-white">Mission</h3>
              <p className="leading-relaxed text-light-text">{aboutContent.mission}</p>
            </div>
            <div>
              <h3 className="mb-3 text-lg font-bold text-primary dark:text-white">Vision</h3>
              <p className="leading-relaxed text-light-text">{aboutContent.vision}</p>
            </div>
            <div>
              <h3 className="mb-3 text-lg font-bold text-primary dark:text-white">Core Values</h3>
              <div className="flex flex-wrap gap-2">
                {aboutContent.values.map((value) => (
                  <Badge key={value} variant="default">{value}</Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm text-light-text">
                <MapPin className="h-4 w-4 text-accent" />
                {siteConfig.author.location}
              </div>
              <div className="flex items-center gap-2 text-sm text-light-text">
                <Globe className="h-4 w-4 text-accent" />
                {aboutContent.languages.join(" · ")}
              </div>
            </div>

            <Button asChild>
              <a href={siteConfig.author.resume} download>
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-bold text-primary dark:text-white">Career Journey</h3>
            <div className="relative space-y-0">
              {aboutContent.journey.map((item, i) => (
                <div key={item.year} className="relative flex gap-4 pb-8 last:pb-0">
                  {i < aboutContent.journey.length - 1 && (
                    <div className="absolute left-[19px] top-10 h-full w-px bg-accent/20" />
                  )}
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent ring-4 ring-background dark:ring-dark-bg">
                    {item.year.slice(2)}
                  </div>
                  <div className="pt-1">
                    <p className="font-semibold text-primary dark:text-white">{item.title}</p>
                    <p className="text-sm text-light-text">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h3 className="mb-4 text-lg font-bold text-primary dark:text-white">Education</h3>
              {aboutContent.education.map((edu) => (
                <Card key={edu.degree} className="mb-3">
                  <CardContent className="p-4">
                    <p className="font-semibold text-primary dark:text-white">{edu.degree}</p>
                    <p className="text-sm text-light-text">{edu.school} · {edu.year}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div>
              <h3 className="mb-3 text-lg font-bold text-primary dark:text-white">Fun Facts</h3>
              <ul className="space-y-2">
                {aboutContent.funFacts.map((fact) => (
                  <li key={fact} className="text-sm text-light-text">{fact}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
