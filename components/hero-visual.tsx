"use client";

import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import { siteConfig } from "@/config/site";

export function HeroVisual() {
  const { codeLines } = siteConfig.hero;

  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 shadow-2xl shadow-black/30"
      >
        {/* Title bar */}
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-400/80" />
            <div className="h-3 w-3 rounded-full bg-amber-400/80" />
            <div className="h-3 w-3 rounded-full bg-emerald-400/80" />
          </div>
          <div className="flex flex-1 items-center justify-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-slate-500" />
            <span className="text-xs text-slate-500">portfolio.tsx</span>
          </div>
        </div>

        {/* Code content */}
        <div className="bg-slate-950 p-5 font-mono text-[13px] leading-relaxed sm:p-6 sm:text-sm">
          {codeLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.08 }}
              className="flex gap-4"
            >
              <span className="select-none text-slate-600">{i + 1}</span>
              <span>
                {line.tokens.map((token, j) => (
                  <span key={j} className={token.className}>
                    {token.text}
                  </span>
                ))}
              </span>
            </motion.div>
          ))}
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="ml-8 inline-block h-4 w-0.5 bg-slate-400"
          />
        </div>
      </motion.div>
    </div>
  );
}
