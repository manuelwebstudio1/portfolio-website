import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Tag } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";
import { SiteLayout } from "@/components/site-layout";
import { Badge } from "@/components/ui/badge";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((p) => p.slug !== slug && p.category === post.category)
    .slice(0, 2);

  return (
    <SiteLayout>
      <main className="min-h-screen pt-28 pb-16">
        <article className="mx-auto max-w-3xl px-6 lg:px-8">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 text-sm text-light-text hover:text-secondary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>

          <div className="mb-6 flex flex-wrap items-center gap-3">
            <Badge variant="default">{post.category}</Badge>
            <span className="flex items-center gap-1 text-sm text-light-text">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
            <span className="text-sm text-light-text">{formatDate(post.date)}</span>
          </div>

          <h1 className="mb-6 text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl dark:text-white">
            {post.title}
          </h1>

          <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/10 to-accent/10">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{
              __html: post.content
                .replace(/^## /gm, '<h2>')
                .replace(/^### /gm, '<h3>')
                .replace(/\n\n/g, '</p><p>')
                .replace(/^<h2>(.*)$/gm, '<h2>$1</h2>')
                .replace(/^<h3>(.*)$/gm, '<h3>$1</h3>')
                .replace(/^\d+\. \*\*(.*?)\*\*/gm, '<li><strong>$1</strong>')
                .replace(/^- /gm, '<li>')
                .replace(/`(.*?)`/g, '<code>$1</code>'),
            }}
          />

          <div className="mt-8 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="gap-1">
                <Tag className="h-3 w-3" />
                {tag}
              </Badge>
            ))}
          </div>

          {related.length > 0 && (
            <div className="mt-16 border-t border-gray-100 pt-12 dark:border-white/10">
              <h2 className="mb-6 text-xl font-bold text-primary dark:text-white">Related Articles</h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="rounded-xl border border-gray-100 p-4 transition-all hover:border-secondary/20 hover:shadow-lg dark:border-white/5"
                  >
                    <h3 className="font-semibold text-primary hover:text-secondary dark:text-white">{r.title}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-light-text">{r.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>
    </SiteLayout>
  );
}
