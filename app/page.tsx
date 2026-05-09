"use client";

import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { PullQuote } from "@/components/PullQuote";
import { CapabilityGrid } from "@/components/CapabilityGrid";
import { Colophon } from "@/components/Colophon";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  Building2,
  Wrench,
  ShieldCheck,
  Database,
  Eye,
  Blocks,
  MessageSquare,
  Lock,
  Brain,
  FileCode,
  LayoutTemplate,
  TestTube,
  Network,
  Users,
  Plug,
  ArrowRight,
  AlertTriangle,
  ChevronRight,
  Layers,
  Bot,
  Workflow,
  Cable,
  Smartphone,
  FlaskConical,
  UserCheck,
  Server,
  Boxes,
  Sparkles,
  Globe,
} from "lucide-react";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />

      {/* S01 — THE TOOLS VS THE SKYSCRAPER */}
      <Section
        id="skyscraper"
        number="01"
        title="The Tools vs. The Skyscraper"
      >
        <ScrollReveal delay={0.2}>
          <p style={{ color: "var(--text-secondary)" }} className="text-lg leading-relaxed">
            Claude is phenomenal. It&apos;s one of the smartest, most capable AI Developer Tools
            in the world. It is incredibly easy to build a shiny Proof of Concept over a weekend.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p style={{ color: "var(--text-secondary)" }} className="mt-4 text-lg leading-relaxed">
            But bridging the gap from a cool POC to a secure, enterprise-wide application is the
            moment you realize you don&apos;t actually have a building. You just have a beautiful
            desk sitting in an empty dirt lot.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <p
            className="mt-6 font-[family-name:var(--font-fraunces)] italic text-xl"
            style={{ color: "oklch(0.70 0.20 160)" }}
          >
            Let Salesforce be your building.
          </p>
        </ScrollReveal>

        {/* Visual building metaphor — stacked floors */}
        <ScrollReveal delay={0.5}>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 items-end">
            {/* Skyscraper — stacked floors */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Building2 size={18} style={{ color: "oklch(0.55 0.15 250)" }} />
                <span className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>
                  Agentforce is your Skyscraper
                </span>
              </div>
              <div className="space-y-1">
                {[
                  { label: "Security Desk", floor: "oklch(0.48 0.10 250)" },
                  { label: "Foundation", floor: "oklch(0.46 0.10 250)" },
                  { label: "Maintenance", floor: "oklch(0.44 0.09 250)" },
                  { label: "Floor Separation", floor: "oklch(0.42 0.09 250)" },
                  { label: "Elevators", floor: "oklch(0.40 0.08 250)" },
                  { label: "Electricity", floor: "oklch(0.38 0.08 250)" },
                  { label: "Plumbing", floor: "oklch(0.36 0.07 250)" },
                ].map((item, i) => (
                  <div
                    key={item.label}
                    className="rounded-lg px-4 py-2.5 text-sm font-medium"
                    style={{ background: item.floor, color: "var(--text-primary)" }}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
              <div className="mt-2 text-xs font-[family-name:var(--font-jetbrains)] uppercase tracking-wider text-center" style={{ color: "var(--text-tertiary)" }}>
                90% of what the building needs
              </div>
            </div>

            {/* Center connector */}
            <div className="hidden md:flex flex-col items-center gap-2 pb-8">
              <span className="text-xs font-bold" style={{ color: "var(--text-tertiary)" }}>+</span>
            </div>

            {/* Power Tools — lighter, fewer items */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Wrench size={18} style={{ color: "oklch(0.70 0.20 160)" }} />
                <span className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>
                  Claude is your Power Tools
                </span>
              </div>
              <div
                className="rounded-xl p-5"
                style={{ background: "var(--card-bg)" }}
              >
                <p className="text-xs mb-3" style={{ color: "var(--card-muted)" }}>
                  AI Coding Assistants speed up what makes your company <em>your company</em>:
                </p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {["Layout", "Front Desk", "People", "Chairs", "Color Schemes", "Art", "Lighting"].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <ChevronRight size={12} style={{ color: "oklch(0.70 0.20 160)" }} />
                      <span className="text-sm" style={{ color: "var(--card-text)" }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-2 text-xs font-[family-name:var(--font-jetbrains)] uppercase tracking-wider text-center" style={{ color: "var(--text-tertiary)" }}>
                The finishing touches
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Section>

      {/* S02 — THE AGENTIC ENTERPRISE BLUEPRINT */}
      <Section
        id="blueprint"
        number="02"
        title="The Agentic Enterprise Blueprint"
      >
        <ScrollReveal delay={0.2}>
          <p style={{ color: "var(--text-secondary)" }} className="text-lg leading-relaxed">
            This is everything Agentforce gives you out of the box. Every tile below is
            something your engineering team would need to design, build, secure, and maintain
            from scratch with raw API calls.
          </p>
        </ScrollReveal>

        {/* Dense bento grid — shows the sheer volume of OOTB capabilities */}
        <ScrollReveal delay={0.3}>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-2">
            {/* Row 1 — large tiles for the pillars */}
            {([
              { icon: Layers, label: "Metadata Framework", desc: "Objects, fields, relationships — all declarative", span: "md:col-span-2", accent: "oklch(0.55 0.15 250)" },
              { icon: Brain, label: "ReAct Framework", desc: "Reasoning + Reflection + Action via Atlas engine", span: "md:col-span-2", accent: "oklch(0.65 0.15 170)" },
            ] as const).map((item) => (
              <div
                key={item.label}
                className={`rounded-xl p-4 ${item.span}`}
                style={{ background: "oklch(0.30 0.07 250)", border: "1px solid oklch(0.40 0.06 248)" }}
              >
                <item.icon size={20} strokeWidth={1.8} style={{ color: item.accent }} />
                <span className="block mt-2 font-bold text-sm" style={{ color: "var(--text-primary)" }}>{item.label}</span>
                <span className="block text-xs mt-0.5" style={{ color: "var(--text-tertiary)" }}>{item.desc}</span>
              </div>
            ))}

            {/* Row 2 — standard tiles */}
            {([
              { icon: MessageSquare, label: "Conversational UI", accent: "oklch(0.50 0.18 250)" },
              { icon: Lock, label: "Role-Based Access", accent: "oklch(0.55 0.12 250)" },
              { icon: Eye, label: "Observability", accent: "oklch(0.65 0.18 155)" },
              { icon: FileCode, label: "Low Code Tools", accent: "oklch(0.55 0.14 310)" },
            ] as const).map((item) => (
              <div
                key={item.label}
                className="rounded-xl p-4"
                style={{ background: "oklch(0.30 0.07 250)", border: "1px solid oklch(0.40 0.06 248)" }}
              >
                <item.icon size={18} strokeWidth={1.8} style={{ color: item.accent }} />
                <span className="block mt-2 font-bold text-xs" style={{ color: "var(--text-primary)" }}>{item.label}</span>
              </div>
            ))}

            {/* Row 3 — standard tiles */}
            {([
              { icon: LayoutTemplate, label: "OOTB Templates", accent: "oklch(0.60 0.12 280)" },
              { icon: Sparkles, label: "BYOM", accent: "oklch(0.70 0.18 60)" },
              { icon: Database, label: "Vector DB & RAG", accent: "oklch(0.60 0.15 200)" },
              { icon: Workflow, label: "Reusable Actions", accent: "oklch(0.65 0.15 170)" },
            ] as const).map((item) => (
              <div
                key={item.label}
                className="rounded-xl p-4"
                style={{ background: "oklch(0.30 0.07 250)", border: "1px solid oklch(0.40 0.06 248)" }}
              >
                <item.icon size={18} strokeWidth={1.8} style={{ color: item.accent }} />
                <span className="block mt-2 font-bold text-xs" style={{ color: "var(--text-primary)" }}>{item.label}</span>
              </div>
            ))}

            {/* Row 4 — standard tiles */}
            {([
              { icon: UserCheck, label: "Human Escalation", accent: "oklch(0.65 0.12 30)" },
              { icon: Cable, label: "MCP + A2A", accent: "oklch(0.60 0.14 220)" },
              { icon: FlaskConical, label: "Agent Testing Ground", accent: "oklch(0.65 0.18 155)" },
              { icon: Server, label: "Zero Copy Data Cloud", accent: "oklch(0.55 0.12 250)" },
            ] as const).map((item) => (
              <div
                key={item.label}
                className="rounded-xl p-4"
                style={{ background: "oklch(0.30 0.07 250)", border: "1px solid oklch(0.40 0.06 248)" }}
              >
                <item.icon size={18} strokeWidth={1.8} style={{ color: item.accent }} />
                <span className="block mt-2 font-bold text-xs" style={{ color: "var(--text-primary)" }}>{item.label}</span>
              </div>
            ))}

            {/* Row 5 — wide channel tile + ecosystem tile */}
            {([
              { icon: Globe, label: "Channels", desc: "SMS, WhatsApp, Slack, Web, Voice, Mobile", span: "md:col-span-2", accent: "oklch(0.60 0.14 220)" },
              { icon: Boxes, label: "Salesforce Ecosystem", desc: "Sales, Service, Marketing, Commerce, 20+ Clouds", span: "md:col-span-2", accent: "oklch(0.55 0.15 250)" },
            ] as const).map((item) => (
              <div
                key={item.label}
                className={`rounded-xl p-4 ${item.span}`}
                style={{ background: "oklch(0.30 0.07 250)", border: "1px solid oklch(0.40 0.06 248)" }}
              >
                <item.icon size={20} strokeWidth={1.8} style={{ color: item.accent }} />
                <span className="block mt-2 font-bold text-sm" style={{ color: "var(--text-primary)" }}>{item.label}</span>
                <span className="block text-xs mt-0.5" style={{ color: "var(--text-tertiary)" }}>{item.desc}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Trust Layer foundation bar */}
        <ScrollReveal delay={0.4}>
          <div
            className="mt-2 rounded-xl px-6 py-4 flex items-center justify-center gap-3"
            style={{
              background: "oklch(0.28 0.06 250)",
              border: "2px solid oklch(0.70 0.20 160)",
            }}
          >
            <ShieldCheck size={20} style={{ color: "oklch(0.70 0.20 160)" }} />
            <span className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>
              Einstein Trust Layer
            </span>
            <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>
              &mdash; Toxicity detection, PII masking, prompt injection defense, audit trail
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <p
            className="mt-6 font-[family-name:var(--font-fraunces)] italic text-lg text-center"
            style={{ color: "oklch(0.70 0.20 160)" }}
          >
            Every tile above is something you&apos;d have to build and maintain yourself.
          </p>
        </ScrollReveal>
      </Section>

      {/* S03 — MYTH: DIY IS JUST CHEAP API CALLS */}
      <Section
        id="myth-diy"
        number="03"
        title='Myth: "DIY AI is just cheap API calls."'
      >
        <ScrollReveal delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* DIY side */}
            <div
              className="rounded-xl p-6"
              style={{
                background: "oklch(0.32 0.08 250)",
                border: "1px solid oklch(0.40 0.06 248)",
              }}
            >
              <div
                className="w-10 h-10 rounded-lg mb-4 flex items-center justify-center"
                style={{ background: "oklch(0.25 0.05 250)" }}
              >
                <AlertTriangle size={20} strokeWidth={2} style={{ color: "oklch(0.65 0.10 60)" }} />
              </div>
              <h4 className="font-bold text-base mb-3" style={{ color: "var(--text-primary)" }}>
                DIY with AI Coding Assistants
              </h4>
              <div className="space-y-3">
                {[
                  { label: "The Engine", value: '"Cheap" API Calls' },
                  { label: "The Construction", value: "Build custom Vector DBs" },
                  { label: "The Risk", value: "Code custom security guardrails" },
                  { label: "The Plumbing", value: "Hardcode brittle API wrappers" },
                ].map((item) => (
                  <div key={item.label}>
                    <span className="text-xs font-bold" style={{ color: "var(--text-secondary)" }}>{item.label}:</span>{" "}
                    <span className="text-sm" style={{ color: "var(--text-tertiary)" }}>{item.value}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm italic" style={{ color: "var(--text-tertiary)" }}>
                Result: Paying engineers to dig in the dirt.
              </p>
            </div>

            {/* Claude + Agentforce side */}
            <div
              className="rounded-xl p-6"
              style={{
                background: "oklch(0.32 0.08 250)",
                border: "2px solid oklch(0.70 0.20 160)",
              }}
            >
              <div
                className="w-10 h-10 rounded-lg mb-4 flex items-center justify-center"
                style={{ background: "oklch(0.25 0.05 250)" }}
              >
                <Building2 size={20} strokeWidth={2} style={{ color: "oklch(0.70 0.20 160)" }} />
              </div>
              <h4 className="font-bold text-base mb-3" style={{ color: "var(--text-primary)" }}>
                Claude + Agentforce
              </h4>
              <div className="space-y-3">
                {[
                  { label: "The Engine", value: "Bring your favorite LLM" },
                  { label: "The Foundation", value: "Native Data Cloud integration" },
                  { label: "The Security", value: "Einstein Trust Layer out-of-the-box" },
                  { label: "The Plumbing", value: "Instant actionability via Flow & Apex" },
                ].map((item) => (
                  <div key={item.label}>
                    <span className="text-xs font-bold" style={{ color: "oklch(0.70 0.20 160)" }}>{item.label}:</span>{" "}
                    <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{item.value}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm italic font-bold" style={{ color: "oklch(0.70 0.20 160)" }}>
                Result: Developers get the keys to the penthouse.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </Section>

      {/* S04 — THE DEVELOPER PLAYGROUND */}
      <Section
        id="playground"
        number="04"
        title="The Ultimate Developer Playground"
      >
        <PullQuote>
          You don&apos;t choose between the skyscraper and the power tools.
          You use the power tools to finish the penthouse.
        </PullQuote>

        <ScrollReveal delay={0.2}>
          <p style={{ color: "var(--text-secondary)" }} className="text-lg leading-relaxed">
            Because the heavy construction is already done, your engineers shouldn&apos;t be
            writing middleware. They can use Cursor and Claude right inside their IDE to write
            Agent Script, Lightning Web Components, and custom Apex actions &mdash; deployed
            instantly onto a secure enterprise foundation.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p
            className="mt-6 font-[family-name:var(--font-fraunces)] italic text-xl"
            style={{ color: "oklch(0.70 0.20 160)" }}
          >
            Salesforce doesn&apos;t take away your developers&apos; favorite tools.
            It gives them more power in their hands.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <p style={{ color: "var(--text-secondary)" }} className="mt-4 leading-relaxed">
            Other standalone AI platforms give you a prompt box. In Salesforce, your engineering
            team has access to LWC, Apex, Agent Script to build reliable, deterministic agents
            inside whatever IDE they want &mdash; accelerated by these AI Coding Assistants.
          </p>
        </ScrollReveal>
      </Section>

      {/* S05 — RENTING VS OWNING */}
      <Section
        id="renting"
        number="05"
        title="Renting a Room vs. Owning the Building"
      >
        <ScrollReveal delay={0.2}>
          <div className="space-y-5">
            {[
              {
                label: "The Niche Trap",
                text: "AI-native startups offer a great conversational middleman, but they sit completely outside your infrastructure.",
                icon: AlertTriangle,
              },
              {
                label: "The Extension Cord",
                text: "To get their concierge to process a return or update a record, your IT team must painstakingly run data cables across the street to your backend systems.",
                icon: Plug,
              },
              {
                label: "The Waiting Game",
                text: "Every time your business process changes, you have to wait on their landlords to update features.",
                icon: Users,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 rounded-xl p-5"
                style={{ background: "oklch(0.32 0.08 250)" }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: "oklch(0.25 0.05 250)" }}
                >
                  <item.icon size={16} style={{ color: "var(--text-secondary)" }} />
                </div>
                <div>
                  <span className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>{item.label}:</span>{" "}
                  <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{item.text}</span>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div
            className="mt-5 rounded-xl p-5 flex items-start gap-4"
            style={{
              background: "oklch(0.32 0.08 250)",
              border: "2px solid oklch(0.70 0.20 160)",
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
              style={{ background: "oklch(0.25 0.05 250)" }}
            >
              <Building2 size={16} style={{ color: "oklch(0.70 0.20 160)" }} />
            </div>
            <div>
              <span className="font-bold text-sm" style={{ color: "oklch(0.70 0.20 160)" }}>The Reality:</span>{" "}
              <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                With Agentforce, the AI natively lives inside your building, inheriting all your
                existing security and business logic.
              </span>
            </div>
          </div>
        </ScrollReveal>
      </Section>

      <Colophon />
    </>
  );
}
