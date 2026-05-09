"use client";
import { sections } from "@/lib/sections";
import { useActiveSection } from "@/lib/useActiveSection";
import { useMemo } from "react";

export function Nav() {
  const sectionIds = useMemo(() => sections.map((s) => s.id), []);
  const active = useActiveSection(sectionIds);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", `#${id}`);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center py-4 px-4 pointer-events-none">
      <div
        className="flex gap-1 px-2 py-1.5 rounded-full pointer-events-auto"
        style={{ background: "oklch(0.30 0.07 250 / 0.90)", backdropFilter: "blur(12px)" }}
      >
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            onClick={(e) => handleClick(e, section.id)}
            className={`px-3 py-1.5 rounded-full text-[0.7rem] font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.12em] transition-all duration-300 ${
              active === section.id
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]"
            }`}
            style={
              active === section.id
                ? { background: "oklch(0.42 0.08 248)" }
                : undefined
            }
          >
            {section.navLabel}
          </a>
        ))}
      </div>
    </nav>
  );
}
