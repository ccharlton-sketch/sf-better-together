"use client";
import { ScrollReveal } from "./ScrollReveal";
import type { LucideIcon } from "lucide-react";

interface Capability {
  title: string;
  description: string;
  accent?: string;
  icon?: LucideIcon;
}

interface Props {
  items: Capability[];
  columns?: 2 | 3;
}

export function CapabilityGrid({ items, columns = 3 }: Props) {
  const gridClass =
    columns === 2
      ? "grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`my-8 grid ${gridClass} gap-5`}>
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <ScrollReveal key={item.title} delay={i * 0.08}>
            <div
              className="rounded-xl p-6 h-full relative overflow-hidden"
              style={{
                background: "var(--card-bg)",
                borderTop: `4px solid ${item.accent || "var(--accent-warm)"}`,
              }}
            >
              <div
                className="w-10 h-10 rounded-lg mb-4 flex items-center justify-center"
                style={{ background: "oklch(0.94 0.02 250)" }}
              >
                {Icon && (
                  <Icon
                    size={20}
                    strokeWidth={2}
                    style={{ color: item.accent || "var(--accent-warm)" }}
                  />
                )}
              </div>
              <h4
                className="font-bold text-base mb-2"
                style={{ color: "var(--card-text)" }}
              >
                {item.title}
              </h4>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--card-muted)" }}
              >
                {item.description}
              </p>
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
