import { type ReactNode } from "react";
import { ScrollReveal } from "./ScrollReveal";

interface Props {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, number, title, children }: Props) {
  return (
    <section id={id} className="relative px-6 md:px-12 lg:px-20 py-14 md:py-20">
      {/* Section divider */}
      <div
        className="absolute top-0 left-6 md:left-12 lg:left-20 right-6 md:right-12 lg:right-20 h-px"
        style={{ background: "var(--border-section)" }}
      />

      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <span
            className="block text-[0.7rem] font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.12em] mb-6"
            style={{ color: "var(--accent-warm)" }}
          >
            &sect; {number} &mdash; {title.toUpperCase()}
          </span>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2
            className="font-[family-name:var(--font-fraunces)] font-bold leading-[1.1] tracking-tight mb-6"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.8rem)" }}
          >
            {title}
          </h2>
        </ScrollReveal>

        <div className="space-y-6">{children}</div>
      </div>
    </section>
  );
}
