import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { blogPosts, blogCategories } from "@/data/blog";
import { SiteLayout } from "@/components/site-layout";
import { SectionHeader } from "@/components/section-header";
import { BlogClient } from "./blog-client";

export const metadata: Metadata = {
  title: "Blog",
  description: "Insights on web development, design, AI, and building successful digital products.",
};

export default function BlogPage() {
  return (
    <SiteLayout>
      <main className="min-h-screen pt-28 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-light-text hover:text-secondary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <SectionHeader
            label="Blog"
            title="All Articles"
            description="Explore insights, tutorials, and thoughts on technology and design."
          />
          <BlogClient posts={blogPosts} categories={[...blogCategories]} />
        </div>
      </main>
    </SiteLayout>
  );
}
