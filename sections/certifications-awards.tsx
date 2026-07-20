"use client";

import Image from "next/image";
import { ExternalLink, Award as AwardIcon } from "lucide-react";
import { certifications, awards } from "@/data/misc";
import { MotionSection } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function CertificationsSection() {
  return (
    <MotionSection className="bg-card py-24 dark:bg-dark-bg/50 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Certifications"
          title="Professional Credentials"
          description="Continuously learning and validating expertise through industry-recognized certifications."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert) => (
            <Card key={cert.id} className="group overflow-hidden transition-all hover:shadow-lg">
              <div className="relative aspect-[4/3] overflow-hidden bg-accent/5">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <CardContent className="p-5">
                <h3 className="mb-1 font-bold text-primary dark:text-white">{cert.title}</h3>
                <p className="mb-2 text-sm text-light-text">{cert.organization}</p>
                <div className="mb-3 flex items-center gap-2">
                  <Badge variant="outline">{cert.date}</Badge>
                  <span className="text-xs text-light-text">ID: {cert.credentialId}</span>
                </div>
                <Button variant="ghost" size="sm" className="h-8 px-0" asChild>
                  <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer">
                    Verify <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

export function AwardsSection() {
  return (
    <MotionSection className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Awards"
          title="Recognition & Achievements"
          description="Honored for excellence in design, development, and innovation."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {awards.map((award) => (
            <Card key={award.id} className="group overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-video overflow-hidden bg-primary/5">
                <Image
                  src={award.image}
                  alt={award.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-warning/90 text-white">
                  <AwardIcon className="h-5 w-5" />
                </div>
              </div>
              <CardContent className="p-6">
                <Badge variant="outline" className="mb-3">{award.date}</Badge>
                <h3 className="mb-2 text-lg font-bold text-primary dark:text-white">{award.title}</h3>
                <p className="mb-1 text-sm font-medium text-secondary">{award.organization}</p>
                <p className="text-sm text-light-text">{award.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
