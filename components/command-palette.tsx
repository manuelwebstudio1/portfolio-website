"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Command as CommandIcon, Search } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { navLinks } from "@/constants/navigation";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import { cn } from "@/lib/utils";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const allItems = [
    ...navLinks.map((l) => ({ label: l.label, href: l.href, group: "Navigation" })),
    ...projects.map((p) => ({ label: p.title, href: `/projects/${p.slug}`, group: "Projects" })),
    ...blogPosts.map((b) => ({ label: b.title, href: `/blog/${b.slug}`, group: "Blog" })),
  ];

  const filtered = query
    ? allItems.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()))
    : allItems;

  const grouped = filtered.reduce(
    (acc, item) => {
      if (!acc[item.group]) acc[item.group] = [];
      acc[item.group].push(item);
      return acc;
    },
    {} as Record<string, typeof allItems>
  );

  const handleSelect = useCallback(
    (href: string) => {
      onOpenChange(false);
      setQuery("");
      if (href.startsWith("#")) {
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(href);
      }
    },
    [onOpenChange, router]
  );

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg overflow-hidden p-0">
        <DialogTitle className="sr-only">Command Palette</DialogTitle>
        <div className="flex items-center border-b border-gray-100 px-4 dark:border-white/10">
          <Search className="h-4 w-4 text-light-text" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, projects, blog..."
            className="flex-1 bg-transparent px-3 py-4 text-sm outline-none placeholder:text-light-text dark:text-white"
            autoFocus
          />
          <kbd className="hidden rounded-md border border-gray-200 px-2 py-0.5 text-xs text-light-text sm:inline dark:border-white/10">
            ESC
          </kbd>
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {Object.entries(grouped).map(([group, items]) => (
            <div key={group} className="mb-2">
              <p className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-light-text">
                {group}
              </p>
              {items.map((item) => (
                <button
                  key={item.href + item.label}
                  onClick={() => handleSelect(item.href)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-text transition-colors hover:bg-secondary/10 hover:text-secondary dark:text-white dark:hover:bg-white/5"
                  )}
                >
                  <CommandIcon className="h-4 w-4 text-light-text" />
                  {item.label}
                </button>
              ))}
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="py-8 text-center text-sm text-light-text">No results found.</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
