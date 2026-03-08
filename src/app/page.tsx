import Link from "next/link";

const projects = [
  {
    slug: "gamma",
    title: "Project Gamma",
    description: "Claude for Logistics Operations Intelligence",
  },
  {
    slug: "prompt-hero",
    title: "Project Prompt Hero",
    description: "AI-in-the-Middle Challenges",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-6 sm:px-12">
        <span className="font-serif text-lg">Elias Chamariq</span>
        <div className="flex items-center gap-6 text-sm text-text-muted">
          <a
            href="https://github.com/eliascham"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-text"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/elias-chamariq-b13357152"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-text"
          >
            LinkedIn
          </a>
          <a
            href="mailto:elias.chamariq@gmail.com"
            className="transition-colors hover:text-text"
          >
            Contact
          </a>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col justify-center px-8 sm:px-12 pb-24">
        <div className="max-w-2xl">
          <h1 className="font-serif text-5xl leading-tight sm:text-6xl sm:leading-tight">
            Engineer
            <span className="text-accent">,</span> builder
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-text-muted">
            Production AI systems, enterprise deployments, and
            human-in-the-loop workflows. Based in NYC.
          </p>
        </div>

        {/* Divider */}
        <div className="mt-16 h-px w-full bg-border" />

        {/* About */}
        <section className="py-12 max-w-xl">
          <p className="text-sm text-accent mb-4">About</p>
          <p className="leading-relaxed text-text-muted">
            French-Moroccan, raised between the US and Hong Kong. I grew up
            navigating languages, systems, and cultures that don&apos;t
            naturally fit together &mdash; which is more or less what I do
            now with software.
          </p>
          <p className="mt-4 leading-relaxed text-text-muted">
            Most recently at a Fortune 100 logistics company, where I
            automated project accounting across warehouse, freight, and air
            operations. The messiness of
            real logistics workflows &mdash; inconsistent documents,
            fragmented systems, strict compliance &mdash; is what pulled me
            toward building AI that works under actual constraints.
          </p>
          <div className="mt-6 flex gap-x-6 text-sm text-text-muted">
            <span>English</span>
            <span>French</span>
            <span>Arabic</span>
          </div>
        </section>

        <div className="h-px w-full bg-border" />

        {/* Projects */}
        <p className="text-sm text-accent mt-12 mb-2">Selected work</p>
        <div className="space-y-0 divide-y divide-border">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex items-baseline justify-between py-6 transition-colors hover:text-accent"
            >
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl">
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-text-muted group-hover:text-accent/70">
                  {project.description}
                </p>
              </div>
              <span className="ml-4 text-text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent">
                &rarr;
              </span>
            </Link>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="px-8 py-8 sm:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-text-muted">
            Moroccan &middot; French &middot; American &middot; Hong Kong raised
          </p>
          <p className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} Elias Chamariq
          </p>
        </div>
      </footer>
    </div>
  );
}
