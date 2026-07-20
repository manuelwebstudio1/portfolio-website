"use client";

import { stats } from "@/data/misc";
import { AnimatedCounter, MotionSection } from "@/components/motion";

export function StatsSection() {
  return (
    <MotionSection className="border-y border-border bg-card py-16 dark:border-white/10 dark:bg-dark-bg/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <div key={stat.id} className="text-center">
              <p className="text-3xl font-bold text-primary sm:text-4xl dark:text-white">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                />
              </p>
              <p className="mt-2 text-sm text-light-text">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
