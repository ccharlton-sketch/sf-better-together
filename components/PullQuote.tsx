import { type ReactNode } from "react";
import { ScrollReveal } from "./ScrollReveal";

interface Props {
  children: ReactNode;
  attribution?: string;
}

export function PullQuote({ children, attribution }: Props) {
  return (
    <ScrollReveal>
      <blockquote className="my-12 pl-6 border-l-3" style={{ borderColor: "var(--accent-warm)" }}>
        <p
          className="font-[family-name:var(--font-fraunces)] italic leading-snug"
          style={{
            fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)",
            color: "var(--text-primary)",
          }}
        >
          {children}
        </p>
        {attribution && (
          <cite
            className="block mt-4 not-italic text-sm"
            style={{ color: "var(--text-tertiary)" }}
          >
            &mdash; {attribution}
          </cite>
        )}
      </blockquote>
    </ScrollReveal>
  );
}
