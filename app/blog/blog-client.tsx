"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock } from "lucide-react";
import type { BlogPost } from "@/types";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface BlogClientProps {
  posts: BlogPost[];
  categories: readonly string[];
}

export function BlogClient({ posts, categories }: BlogClientProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = posts.filter((post) => {
    const matchesSearch =
      !search ||
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || post.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Input
          placeholder="Search articles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
          aria-label="Search blog posts"
        />
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-all",
                category === cat
                  ? "bg-secondary text-white"
                  : "bg-card text-light-text hover:text-secondary"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <article
            key={post.slug}
            className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-xl dark:border-white/5 dark:bg-dark-bg/80"
          >
            <Link href={`/blog/${post.slug}`}>
              <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-secondary/10 to-accent/10">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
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
                <h2 className="mb-2 text-lg font-bold text-primary group-hover:text-secondary dark:text-white">
                  {post.title}
                </h2>
                <p className="mb-4 line-clamp-2 text-sm text-light-text">{post.excerpt}</p>
                <p className="text-xs text-light-text">{formatDate(post.date)}</p>
              </div>
            </Link>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-light-text">No articles found.</p>
      )}
    </>
  );
}
