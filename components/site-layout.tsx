"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CommandPalette } from "@/components/command-palette";
import { ScrollProgressBar } from "@/components/motion";

interface SiteLayoutProps {
  children: React.ReactNode;
  showProgress?: boolean;
}

export function SiteLayout({ children, showProgress = false }: SiteLayoutProps) {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <>
      {showProgress && <ScrollProgressBar />}
      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      {children}
      <Footer />
    </>
  );
}
