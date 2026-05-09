"use client";
import { ScrollReveal } from "./ScrollReveal";
import { type ReactNode } from "react";

interface Props {
  children: ReactNode;
  caption?: string;
}

export function CodeBlock({ children, caption }: Props) {
  return (
    <ScrollReveal>
      <div className="my-10">
        <div
          className="rounded-xl p-6 overflow-x-auto font-[family-name:var(--font-jetbrains)] text-sm leading-relaxed"
          style={{ background: "oklch(0.22 0.06 250)" }}
        >
          {children}
        </div>
        {caption && (
          <div
            className="mt-0 rounded-b-xl px-6 py-3 text-center text-sm font-semibold"
            style={{ background: "oklch(0.35 0.12 250)" }}
          >
            {caption}
          </div>
        )}
      </div>
    </ScrollReveal>
  );
}
