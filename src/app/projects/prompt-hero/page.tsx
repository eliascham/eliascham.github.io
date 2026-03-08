import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Project Prompt Hero — Elias Chamariq",
  description:
    "A web platform for AI-in-the-middle coding challenges. Diagnose AI misunderstandings through pure conversation.",
};

export default function PromptHeroPage() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-6 sm:px-12">
        <Link
          href="/"
          className="text-sm text-text-muted transition-colors hover:text-text"
        >
          &larr; Back
        </Link>
        <span className="font-serif text-lg">Elias Chamariq</span>
      </nav>

      <main className="mx-auto max-w-2xl px-8 pt-12 pb-24 sm:px-12">
        {/* Header */}
        <p className="text-sm text-accent">Featured Project</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl sm:leading-tight">
          Project Prompt Hero
        </h1>
        <p className="mt-4 text-lg text-text-muted">
          AI-in-the-Middle Challenges
        </p>

        {/* Status badge */}
        <div className="mt-6">
          <span className="rounded-full border border-accent/30 bg-accent-light px-3 py-1 text-sm text-accent">
            In Development
          </span>
        </div>

        <div className="mt-12 h-px w-full bg-border" />

        {/* Concept */}
        <section className="mt-12">
          <h2 className="font-serif text-xl">The concept</h2>
          <p className="mt-4 leading-relaxed text-text-muted">
            The human sees the true problem spec. The AI is working from a
            secretly flawed brief. Neither sees the other&apos;s context. The
            user must discover what&apos;s wrong by observing the AI&apos;s
            behavior, then guide it to the correct solution through pure
            conversation.
          </p>
        </section>

        <div className="mt-12 h-px w-full bg-border" />

        {/* Why */}
        <section className="mt-12">
          <h2 className="font-serif text-xl">Why it matters</h2>
          <p className="mt-4 leading-relaxed text-text-muted">
            LeetCode tests if you can code. Cursor tests if you can use AI to
            code faster. Prompt Hero tests the skill none of them touch &mdash;
            diagnosing AI misunderstandings and efficiently correcting them
            through conversation. As AI-assisted coding becomes the norm, this
            is a critical and untested skill.
          </p>
        </section>

        <div className="mt-12 h-px w-full bg-border" />

        {/* What it does */}
        <section className="mt-12">
          <h2 className="font-serif text-xl">What it does</h2>
          <ul className="mt-6 space-y-4">
            {[
              {
                label: "Asymmetric information gameplay",
                detail:
                  "Human sees truth, AI sees flawed brief, neither sees the other\u2019s context",
              },
              {
                label: "8 TypeScript challenges",
                detail:
                  "Flawed AI briefs covering wrong constraints, missing requirements, semantic mismatches",
              },
              {
                label: "Anti-cheese enforcement",
                detail:
                  "Voyage AI semantic similarity detection, character caps, non-selectable truth panel",
              },
              {
                label: "Real code execution",
                detail:
                  "E2B sandboxes with SSE streaming and agentic tool-use loops",
              },
              {
                label: "Scoring engine",
                detail:
                  "Correctness, intervention efficiency, and diagnosis quality with leaderboard and ranks",
              },
            ].map((item) => (
              <li key={item.label}>
                <p className="font-medium">{item.label}</p>
                <p className="mt-0.5 text-sm text-text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12 h-px w-full bg-border" />

        {/* Architecture */}
        <section className="mt-12">
          <h2 className="font-serif text-xl">Architecture</h2>
          <p className="mt-4 leading-relaxed text-text-muted">
            Built with a 5-agent parallel architecture &mdash; Architect,
            Facade, Phantom, Riddler, Arbiter &mdash; each with explicit file
            ownership. The system uses Claude Code for orchestration with clear
            separation of concerns.
          </p>
        </section>

        <div className="mt-12 h-px w-full bg-border" />

        {/* Tech */}
        <section className="mt-12">
          <h2 className="font-serif text-xl">Built with</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              "Next.js 15",
              "TypeScript",
              "Claude API",
              "Vercel AI SDK",
              "E2B Sandbox",
              "Supabase",
              "Upstash Redis",
              "Voyage AI",
              "Inngest",
              "Monaco Editor",
            ].map((t) => (
              <span
                key={t}
                className="rounded-full border border-border px-3 py-1 text-sm text-text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Remaining */}
        <div className="mt-16 rounded-lg bg-surface px-6 py-5">
          <p className="text-sm font-medium">Remaining work</p>
          <ul className="mt-3 space-y-2 text-sm text-text-muted">
            <li>End-to-end testing across all challenge flows</li>
            <li>Deployment to Vercel with environment variables</li>
            <li>
              V2 challenge scaling &mdash; multi-file challenges
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
