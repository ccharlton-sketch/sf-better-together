import { ScrollReveal } from "./ScrollReveal";

export function Colophon() {
  return (
    <footer className="px-6 md:px-12 lg:px-20 py-16 border-t" style={{ borderColor: "var(--border-section)" }}>
      <ScrollReveal>
        <div className="max-w-[85rem] mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-8">
            <div>
              <p
                className="text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                Built with Next.js + Claude Code &middot; Last updated May 2026
              </p>
              <p
                className="mt-2 text-xs"
                style={{ color: "var(--text-tertiary)" }}
              >
                This is a living document. Content is subject to change.
              </p>
            </div>

            <div
              className="text-xs leading-relaxed max-w-md"
              style={{ color: "var(--text-tertiary)" }}
            >
              <details>
                <summary className="cursor-pointer hover:text-[var(--text-secondary)] transition-colors">
                  Forward-looking statements
                </summary>
                <p className="mt-2">
                  This presentation contains forward-looking statements about
                  Salesforce&apos;s expected or potential future offerings. Any unreleased
                  services or features referenced here are not currently available
                  and may not be delivered on time or at all. Customers should make
                  purchase decisions based on currently available features.
                </p>
              </details>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
}
