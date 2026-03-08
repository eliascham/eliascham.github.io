import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Project Gamma — Elias Chamariq",
  description:
    "On-prem-ready Claude deployment for logistics operations intelligence.",
};

export default function GammaPage() {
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
          Project Gamma
        </h1>
        <p className="mt-4 text-lg text-text-muted">
          Claude for Logistics Operations Intelligence
        </p>

        {/* Links */}
        <div className="mt-6 flex gap-4">
          <a
            href="https://github.com/eliascham/Project-Gamma---Logistics"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-text-muted underline decoration-border underline-offset-4 transition-colors hover:text-text hover:decoration-text"
          >
            GitHub Repository
          </a>
        </div>

        <div className="mt-12 h-px w-full bg-border" />

        {/* Why */}
        <section className="mt-12">
          <h2 className="font-serif text-xl">Why it matters</h2>
          <p className="mt-4 leading-relaxed text-text-muted">
            Logistics enterprises have sensitive data, complex workflows, and
            inconsistent documents across facilities and partners. Generic SaaS
            AI breaks under real constraints &mdash; different document formats per
            facility, strict compliance requirements, fragmented systems that
            don&apos;t talk to each other.
          </p>
          <p className="mt-4 leading-relaxed text-text-muted">
            This project demonstrates a production-grade, deployable approach
            built from real experience automating project accounting across
            warehouse, freight, and air operations at a Fortune 100 logistics
            company.
          </p>
        </section>

        <div className="mt-12 h-px w-full bg-border" />

        {/* What it does */}
        <section className="mt-12">
          <h2 className="font-serif text-xl">What it does</h2>
          <ul className="mt-6 space-y-4">
            {[
              {
                label: "Document extraction & normalization",
                detail:
                  "Freight invoices, BOLs, warehouse receipts, customs docs, POs",
              },
              {
                label: "Project cost allocation",
                detail: "Business-rule reasoning across cost centers",
              },
              {
                label: "RAG Q&A",
                detail: "Over SOPs, contracts, budgets, and accounting docs",
              },
              {
                label: "Anomaly detection & audit prep",
                detail: "With human-in-the-loop approvals",
              },
              {
                label: "Multi-system reconciliation",
                detail: "Across TMS, WMS, and ERP systems",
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

        {/* Tech */}
        <section className="mt-12">
          <h2 className="font-serif text-xl">Built with</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              "Python",
              "Claude API",
              "Pydantic",
              "pgvector",
              "Docker",
              "Evaluation Suite",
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

        {/* Status */}
        <div className="mt-16 rounded-lg bg-surface px-6 py-5">
          <p className="text-sm">
            <span className="font-medium">Status:</span>{" "}
            <span className="text-text-muted">
              Active development. Structured outputs, vector search, evals,
              logging, and Dockerized deployment patterns.
            </span>
          </p>
        </div>
      </main>
    </div>
  );
}
