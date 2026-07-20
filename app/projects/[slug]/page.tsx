import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  CheckCircle,
} from "lucide-react";
import { projects } from "@/data/projects";
import { SiteLayout } from "@/components/site-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [{ url: project.image }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const { caseStudy: cs } = project;

  return (
    <SiteLayout>
      <main className="min-h-screen pt-28 pb-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <Link
            href="/#portfolio"
            className="mb-8 inline-flex items-center gap-2 text-sm text-light-text hover:text-secondary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>

          <div className="mb-6 flex flex-wrap items-center gap-3">
            <Badge variant="default">{project.category}</Badge>
            {project.featured && <Badge variant="accent">Featured</Badge>}
          </div>

          <h1 className="mb-4 text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl dark:text-white">
            {project.title}
          </h1>
          <p className="mb-8 max-w-3xl text-lg text-light-text">{project.longDescription}</p>

          <div className="mb-8 flex flex-wrap gap-3">
            {project.liveUrl && (
              <Button asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" /> Live Demo
                </a>
              </Button>
            )}
            {project.githubUrl && (
              <Button variant="outline" asChild>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" /> View Code
                </a>
              </Button>
            )}
          </div>

          <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/10 to-accent/10">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>

          {project.metrics && (
            <div className="mb-12 grid grid-cols-3 gap-4">
              {project.metrics.map((m) => (
                <Card key={m.label}>
                  <CardContent className="p-6 text-center">
                    <p className="text-3xl font-bold text-secondary">{m.value}</p>
                    <p className="mt-1 text-sm text-light-text">{m.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="mb-8 flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <Badge key={t} variant="outline">{t}</Badge>
            ))}
          </div>

          <div className="space-y-12">
            <CaseStudySection title="Overview" content={cs.overview} />
            <CaseStudySection title="The Problem" content={cs.problem} />
            <CaseStudySection title="Research" content={cs.research} />
            <CaseStudySection title="Wireframes" content={cs.wireframes} />
            <CaseStudySection title="Design Process" content={cs.designProcess} />
            <CaseStudySection title="Development" content={cs.development} />

            <div>
              <h2 className="mb-4 text-2xl font-bold text-primary dark:text-white">Challenges & Solutions</h2>
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="mb-4 font-semibold text-error">Challenges</h3>
                    <ul className="space-y-2">
                      {project.challenges.map((c) => (
                        <li key={c} className="flex gap-2 text-sm text-light-text">
                          <span className="text-error">•</span>{c}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="mb-4 font-semibold text-success">Solutions</h3>
                    <ul className="space-y-2">
                      {project.solutions.map((s) => (
                        <li key={s} className="flex gap-2 text-sm text-light-text">
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-success" />{s}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div>
              <h2 className="mb-4 text-2xl font-bold text-primary dark:text-white">Results</h2>
              <ul className="space-y-3">
                {project.results.map((r) => (
                  <li key={r} className="flex gap-3 text-light-text">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 text-2xl font-bold text-primary dark:text-white">Lessons Learned</h2>
              <ul className="space-y-2">
                {cs.lessonsLearned.map((l) => (
                  <li key={l} className="text-light-text">• {l}</li>
                ))}
              </ul>
            </div>

            {project.testimonial && (
              <blockquote className="rounded-2xl border border-secondary/20 bg-secondary/5 p-8">
                <p className="text-lg italic text-primary dark:text-white">
                  &ldquo;{project.testimonial.quote}&rdquo;
                </p>
                <footer className="mt-4 text-sm text-light-text">
                  — {project.testimonial.author}, {project.testimonial.role}
                </footer>
              </blockquote>
            )}

            {project.images.length > 1 && (
              <div>
                <h2 className="mb-4 text-2xl font-bold text-primary dark:text-white">Screenshots</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {project.images.map((img, i) => (
                    <div key={img} className="relative aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-secondary/10 to-accent/10">
                      <Image src={img} alt={`${project.title} screenshot ${i + 1}`} fill className="object-cover" sizes="50vw" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </SiteLayout>
  );
}

function CaseStudySection({ title, content }: { title: string; content: string }) {
  return (
    <div>
      <h2 className="mb-3 text-2xl font-bold text-primary dark:text-white">{title}</h2>
      <p className="leading-relaxed text-light-text">{content}</p>
    </div>
  );
}
