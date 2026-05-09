"use client";
import { ScrollReveal } from "./ScrollReveal";
import type { LucideIcon } from "lucide-react";

interface Step {
  number: string;
  title: string;
  description: string;
  icon?: LucideIcon;
}

interface Props {
  steps: Step[];
}

const dotColors = [
  "oklch(0.55 0.10 250)",
  "oklch(0.65 0.18 155)",
  "oklch(0.60 0.15 330)",
];

export function Pipeline({ steps }: Props) {
  return (
    <div className="my-8 grid grid-cols-1 md:grid-cols-3 gap-5">
      {steps.map((step, i) => {
        const Icon = step.icon;
        return (
          <ScrollReveal key={step.number} delay={i * 0.1}>
            <div className="relative">
              <div
                className="rounded-xl px-5 py-6 h-full"
                style={{ background: "var(--card-bg)" }}
              >
                <div
                  className="w-8 h-8 rounded-lg mb-3 flex items-center justify-center"
                  style={{ background: "oklch(0.94 0.02 250)" }}
                >
                  {Icon && (
                    <Icon
                      size={16}
                      strokeWidth={2}
                      style={{ color: dotColors[i % dotColors.length] }}
                    />
                  )}
                </div>
                <h4
                  className="font-bold text-sm mb-1"
                  style={{ color: dotColors[i % dotColors.length] }}
                >
                  {step.title}
                </h4>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--card-muted)" }}
                >
                  {step.description}
                </p>
              </div>
              {i < steps.length - 1 && (
                <span
                  className="hidden md:block absolute top-1/2 -right-3.5 -translate-y-1/2 text-base font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  &rarr;
                </span>
              )}
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
