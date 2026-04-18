import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <header className="mx-auto max-w-shell px-6 md:px-10 pt-24 md:pt-32 pb-16">
        <Reveal>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
          >
            <span aria-hidden>←</span> Back to work
          </Link>
        </Reveal>
        <Reveal as="div" delay={60} className="mt-10 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs uppercase tracking-[0.18em] text-muted border border-border rounded-full px-3 py-1"
            >
              {tag}
            </span>
          ))}
        </Reveal>
        <Reveal as="h1" delay={120} className="mt-8 font-display text-display-lg max-w-5xl">
          {project.title}
        </Reveal>
        <Reveal as="p" delay={180} className="mt-6 text-lead text-muted max-w-prose">
          {project.subtitle}
        </Reveal>
      </header>

      <section className="border-y border-border bg-surface-2/40">
        <div className="mx-auto max-w-shell px-6 md:px-10 py-12 md:py-16 grid gap-8 md:grid-cols-4">
          <MetaCell label="Outcome" value={project.outcome} highlight />
          <MetaCell label="Role" value={project.role} />
          <MetaCell label="Year" value={project.year} />
          <MetaCell label="Team" value={project.team} />
        </div>
      </section>

      <section className="mx-auto max-w-shell px-6 md:px-10 py-section">
        <div
          aria-hidden
          className="aspect-[16/9] w-full rounded-xl border border-border bg-[linear-gradient(135deg,var(--surface-2),var(--accent-soft))]"
        />
        <p className="mt-4 text-xs uppercase tracking-[0.18em] text-muted">
          Project hero — replace with a real image
        </p>
      </section>

      {project.content ? (
        <CaseBody content={project.content} />
      ) : (
        <section className="mx-auto max-w-prose px-6 md:px-10 pb-section">
          <Reveal as="p" className="text-lead text-muted">
            Full case study coming soon. In the meantime, here&apos;s the
            short version:
          </Reveal>
          <Reveal as="p" delay={80} className="mt-6 text-xl">
            {project.summary}
          </Reveal>
        </section>
      )}

      <nav
        aria-label="Project navigation"
        className="border-t border-border"
      >
        <Link
          href={`/work/${next.slug}`}
          className="group block"
        >
          <div className="mx-auto max-w-shell px-6 md:px-10 py-section flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-muted mb-4">
                Next project
              </p>
              <h2 className="font-display text-display-md">
                <span className="bg-[linear-gradient(var(--ink),var(--ink))] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-smooth group-hover:bg-[length:100%_1px]">
                  {next.title}
                </span>
              </h2>
              <p className="mt-3 text-muted text-lg max-w-prose">
                {next.subtitle}
              </p>
            </div>
            <span
              aria-hidden
              className="text-muted text-3xl transition-transform duration-300 ease-smooth group-hover:translate-x-1 group-hover:text-accent"
            >
              →
            </span>
          </div>
        </Link>
      </nav>
    </article>
  );
}

function MetaCell({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.2em] text-muted mb-3">
        {label}
      </p>
      <p
        className={`font-display text-xl md:text-2xl leading-tight ${
          highlight ? "text-accent" : ""
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function CaseBody({ content }: { content: NonNullable<ReturnType<typeof getProject>>["content"] }) {
  if (!content) return null;
  return (
    <div className="mx-auto max-w-shell px-6 md:px-10 pb-section space-y-section">
      <Section label="Context">
        <p className="text-lead">{content.context}</p>
      </Section>

      <Section label="Goals">
        <ol className="space-y-4">
          {content.goals.map((g, i) => (
            <li key={g} className="flex gap-5">
              <span className="font-display text-muted tabular-nums shrink-0 w-8">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-xl leading-relaxed">{g}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Problems">
        <ul className="space-y-4">
          {content.problems.map((p) => (
            <li
              key={p}
              className="pl-5 border-l-2 border-accent/40 text-xl leading-relaxed text-muted"
            >
              {p}
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Key decisions">
        <div className="grid gap-6 md:grid-cols-3">
          {content.decisions.map((d) => (
            <div
              key={d.title}
              className="rounded-xl border border-border p-6 md:p-8 transition-colors hover:border-ink/40"
            >
              <h3 className="font-display text-xl mb-3">{d.title}</h3>
              <p className="text-muted leading-relaxed">{d.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section label="Process">
        <ol className="space-y-6 relative">
          {content.process.map((step, i) => (
            <li key={step} className="flex gap-6">
              <span className="font-display text-accent tabular-nums shrink-0 w-10 text-lg">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-lg leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Result">
        <p className="font-display text-display-sm leading-tight">
          {content.result}
        </p>
      </Section>

      <Section label="Learnings">
        <ul className="space-y-4">
          {content.learnings.map((l) => (
            <li key={l} className="text-xl leading-relaxed">
              — {l}
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

function Section({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal as="section" className="grid gap-8 md:grid-cols-[200px_1fr] md:gap-16">
      <p className="text-sm uppercase tracking-[0.2em] text-muted md:sticky md:top-24 md:self-start">
        {label}
      </p>
      <div className="max-w-prose">{children}</div>
    </Reveal>
  );
}
