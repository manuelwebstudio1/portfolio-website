"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  MessageSquare,
  Wrench,
  BarChart3,
  Settings,
  ArrowLeft,
} from "lucide-react";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import { testimonials } from "@/data/testimonials";
import { services } from "@/data/services";
import { skills } from "@/data/skills";
import { SiteLayout } from "@/components/site-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: Briefcase },
  { id: "blog", label: "Blog", icon: FileText },
  { id: "testimonials", label: "Testimonials", icon: MessageSquare },
  { id: "services", label: "Services", icon: Wrench },
  { id: "skills", label: "Skills", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<string>("overview");

  return (
    <SiteLayout>
      <main className="min-h-screen bg-card pt-28 pb-16 dark:bg-dark-bg">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <Link
                href="/"
                className="mb-2 inline-flex items-center gap-2 text-sm text-light-text hover:text-secondary"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Site
              </Link>
              <h1 className="text-3xl font-bold text-primary dark:text-white">Admin Dashboard</h1>
              <p className="text-light-text">Manage your portfolio content</p>
            </div>
            <Badge variant="success">Demo Mode</Badge>
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            {tabs.map(({ id, label, icon: Icon }) => (
              <Button
                key={id}
                variant={activeTab === id ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveTab(id)}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Button>
            ))}
          </div>

          {activeTab === "overview" && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Projects", count: projects.length },
                { label: "Blog Posts", count: blogPosts.length },
                { label: "Testimonials", count: testimonials.length },
                { label: "Services", count: services.length },
              ].map((stat) => (
                <Card key={stat.label}>
                  <CardContent className="p-6">
                    <p className="text-3xl font-bold text-secondary">{stat.count}</p>
                    <p className="text-sm text-light-text">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "projects" && (
            <div className="space-y-4">
              {projects.map((p) => (
                <Card key={p.slug}>
                  <CardContent className="flex items-center justify-between p-4">
                    <div>
                      <p className="font-semibold text-primary dark:text-white">{p.title}</p>
                      <p className="text-sm text-light-text">{p.category}</p>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant={p.featured ? "accent" : "outline"}>
                        {p.featured ? "Featured" : "Standard"}
                      </Badge>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "blog" && (
            <div className="space-y-4">
              {blogPosts.map((post) => (
                <Card key={post.slug}>
                  <CardContent className="flex items-center justify-between p-4">
                    <div>
                      <p className="font-semibold text-primary dark:text-white">{post.title}</p>
                      <p className="text-sm text-light-text">{post.category} · {post.date}</p>
                    </div>
                    <Button variant="outline" size="sm">Edit</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "testimonials" && (
            <div className="space-y-4">
              {testimonials.map((t) => (
                <Card key={t.id}>
                  <CardContent className="flex items-center justify-between p-4">
                    <div>
                      <p className="font-semibold text-primary dark:text-white">{t.name}</p>
                      <p className="text-sm text-light-text">{t.company}</p>
                    </div>
                    <Button variant="outline" size="sm">Edit</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "services" && (
            <div className="grid gap-4 md:grid-cols-2">
              {services.map((s) => (
                <Card key={s.id}>
                  <CardHeader>
                    <CardTitle className="text-base">{s.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" size="sm">Edit</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "skills" && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((s) => (
                <Card key={s.id}>
                  <CardContent className="p-4">
                    <p className="font-semibold text-primary dark:text-white">{s.name}</p>
                    <p className="text-sm text-light-text">{s.level}% · {s.category}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "settings" && (
            <Card>
              <CardHeader>
                <CardTitle>Site Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-light-text">
                <p>Connect a CMS (Sanity, Contentful) or database (Supabase) to enable full content editing.</p>
                <p>Edit content directly in <code className="rounded bg-card px-1.5 py-0.5 dark:bg-white/10">/data/</code> files for now.</p>
                <p>Configure environment variables in <code className="rounded bg-card px-1.5 py-0.5 dark:bg-white/10">.env.local</code> for email and analytics.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </SiteLayout>
  );
}
