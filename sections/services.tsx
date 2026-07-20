"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Box } from "lucide-react";
import { services } from "@/data/services";
import { getLucideIcon } from "@/lib/icons";
import { MotionSection } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function ServicesSection() {
  return (
    <MotionSection id="services" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Services"
          title="What I Can Do For You"
          description="End-to-end digital solutions tailored to your business goals and budget."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const IconComponent = getLucideIcon(service.icon, Box);
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <Card className="group flex h-full flex-col transition-all hover:border-accent/20 hover:shadow-xl hover:shadow-accent/5">
                  <CardHeader>
                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-all group-hover:bg-accent group-hover:text-white group-hover:shadow-md">
                      <IconComponent className="h-7 w-7" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription className="leading-relaxed">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col">
                    <ul className="mb-4 space-y-2">
                      {service.features.slice(0, 3).map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-light-text">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {service.technologies.slice(0, 3).map((t) => (
                        <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
                      ))}
                    </div>
                    {service.startingPrice && (
                      <p className="mb-4 text-sm font-semibold text-accent">{service.startingPrice}</p>
                    )}
                    <Button variant="outline" className="mt-auto w-full" asChild>
                      <Link href="#contact">Get Started</Link>
                    </Button>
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
