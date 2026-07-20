"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";
import { MotionSection } from "@/components/motion";
import { SectionHeader } from "@/components/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function BlogSection() {
  const featured = blogPosts.filter((p) => p.featured).slice(0, 3);

  return (
    <MotionSection id="blog" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Blog"
          title="Latest Insights"
          description="Thoughts on development, design, and building successful digital products."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-xl dark:border-white/5 dark:bg-dark-bg/80"
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="relative aspect-[16/9] overflow-hidden bg-accent/5">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <Badge variant="default">{post.category}</Badge>
                    <span className="flex items-center gap-1 text-xs text-light-text">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-primary transition-colors group-hover:text-accent dark:text-white">
                    {post.title}
                  </h3>
                  <p className="mb-4 line-clamp-2 text-sm text-light-text">{post.excerpt}</p>
                  <p className="text-xs text-light-text">{formatDate(post.date)}</p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/blog">
              View All Articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </MotionSection>
  );
}
