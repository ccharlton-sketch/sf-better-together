"use client";
import { useState, useEffect, useLayoutEffect } from "react";

export function Hero() {
  const [phase, setPhase] = useState<"idle" | "hidden" | "visible">("idle");

  useLayoutEffect(() => {
    setPhase("hidden");
  }, []);

  useEffect(() => {
    if (phase === "hidden") {
      const id = requestAnimationFrame(() => setPhase("visible"));
      return () => cancelAnimationFrame(id);
    }
  }, [phase]);

  const style = (delay: number, y = 20): React.CSSProperties => {
    if (phase === "idle") return {};
    if (phase === "hidden") return { opacity: 0, transform: `translateY(${y}px)` };
    return {
      opacity: 1,
      transform: "translateY(0px)",
      transition: `opacity 0.8s ease ${delay}s, transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}s`,
    };
  };

  return (
    <header id="hero" className="min-h-svh flex flex-col justify-center items-center px-6 md:px-12 lg:px-20 py-12 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 45%, oklch(0.42 0.10 250 / 0.25), transparent)",
        }}
      />

      <div className="absolute top-12 left-6 md:left-12 lg:left-20 z-10" style={style(0.1, 0)}>
        <span
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[0.7rem] font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.12em]"
          style={{
            background: "oklch(0.34 0.07 250)",
            color: "var(--text-secondary)",
          }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: "var(--accent-warm)" }}
          />
          Developer Playground &middot; Salesforce + Claude
        </span>
      </div>

      <div className="relative z-10 text-center max-w-6xl">
        <h1
          className="font-[family-name:var(--font-fraunces)] font-bold leading-[1.05] tracking-tight"
          style={{
            fontSize: "clamp(3rem, 8vw, 7rem)",
            ...style(0.3),
          }}
        >
          The Agentic Enterprise:
          <br />
          <em
            className="not-italic"
            style={{ color: "oklch(0.65 0.18 200)" }}
          >
            Myth
          </em>{" "}
          vs.{" "}
          <em
            className="not-italic"
            style={{ color: "oklch(0.70 0.20 160)" }}
          >
            Reality.
          </em>
        </h1>

        <p
          className="mt-8 mx-auto max-w-3xl text-xl leading-relaxed"
          style={{
            color: "var(--text-secondary)",
            ...style(0.6),
          }}
        >
          Why building from scratch is the most expensive mistake in AI.
        </p>
      </div>

      <div
        className="absolute bottom-12 left-6 md:left-12 lg:left-20 right-6 md:right-12 lg:right-20 z-10 flex items-center justify-between"
        style={style(0.9, 0)}
      >
        <div className="flex items-center gap-3">
          <span
            className="text-[0.7rem] font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.12em] font-semibold"
            style={{ color: "var(--accent-warm)" }}
          >
            Now
          </span>
          <span
            className="flex items-center gap-2 text-[0.8rem]"
            style={{ color: "var(--text-tertiary)" }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "oklch(0.7 0.18 145)" }}
            />
            Living draft &mdash; iterating internally
          </span>
        </div>

        <span
          className="text-[0.7rem] font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.12em] animate-bounce"
          style={{ color: "var(--text-tertiary)" }}
        >
          Scroll
        </span>
      </div>
    </header>
  );
}
