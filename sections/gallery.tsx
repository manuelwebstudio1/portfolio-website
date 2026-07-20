"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { galleryItems } from "@/data/misc";
import { MotionSection } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";
import { cn } from "@/lib/utils";

const categories = ["All", ...Array.from(new Set(galleryItems.map((g) => g.category)))];

export function GallerySection() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? galleryItems : galleryItems.filter((g) => g.category === active);

  return (
    <MotionSection className="bg-card py-24 dark:bg-dark-bg/50 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Gallery"
          title="Behind the Scenes"
          description="Workspace, events, conferences, and moments from my professional journey."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-all",
                active === cat
                  ? "bg-accent text-white"
                  : "bg-white text-light-text dark:bg-white/5"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-accent/5"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full transition-transform group-hover:translate-y-0">
                <p className="font-semibold text-white">{item.title}</p>
                <p className="text-xs text-white/60">{item.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
