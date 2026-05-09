"use client";
import { ScrollReveal } from "./ScrollReveal";

interface Stat {
  label: string;
  value: string;
}

interface Props {
  stats: Stat[];
}

export function StatBar({ stats }: Props) {
  return (
    <ScrollReveal>
      <div
        className="flex flex-wrap gap-0 my-8 rounded-xl overflow-hidden"
        style={{ background: "var(--card-bg)" }}
      >
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className="flex-1 min-w-[140px] px-6 py-6 text-center"
            style={{
              borderRight:
                i < stats.length - 1
                  ? "1px solid oklch(0.90 0.01 250)"
                  : undefined,
            }}
          >
            <span
              className="block text-[0.65rem] font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.12em] mb-1"
              style={{ color: "var(--card-muted)" }}
            >
              {stat.label}
            </span>
            <span
              className="block text-2xl md:text-3xl font-bold font-[family-name:var(--font-fraunces)]"
              style={{ color: "var(--card-text)" }}
            >
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </ScrollReveal>
  );
}
