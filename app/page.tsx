import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ProjectRow } from "@/components/project-row";
import { featuredProjects } from "@/lib/projects";

export default function Home() {
  const featured = featuredProjects();

  return (
    <>
      <section className="mx-auto max-w-shell px-6 md:px-10 pt-24 md:pt-32 pb-section">
        <Reveal as="div">
          <p className="text-sm uppercase tracking-[0.2em] text-muted mb-8">
            Diane Monzer — Beirut / Remote
          </p>
        </Reveal>
        <Reveal as="h1" delay={80}>
          <span className="font-display text-display-lg block">
            UX research and product design
            <span className="text-muted"> for teams that want users to finish what they start.</span>
          </span>
        </Reveal>
        <Reveal as="div" delay={160} className="mt-12 max-w-prose">
          <p className="text-lead text-muted">
            Seven years across fintech, consumer, ed-tech, and early-stage
            startups. I run research that engineering reads and design that
            ships.
          </p>
        </Reveal>
        <Reveal as="div" delay={220} className="mt-12 flex flex-wrap items-center gap-4">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full bg-ink text-surface px-6 py-3 text-sm font-medium transition-transform duration-300 ease-smooth hover:-translate-y-0.5"
          >
            See selected work
            <span aria-hidden>→</span>
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:border-ink transition-colors"
          >
            Get in touch
          </Link>
        </Reveal>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-shell px-6 md:px-10 pt-16 md:pt-20 pb-6 flex items-end justify-between gap-6">
          <Reveal as="h2" className="font-display text-display-sm">
            Selected work
          </Reveal>
          <Reveal as="div">
            <Link
              href="/work"
              className="text-sm text-muted hover:text-ink transition-colors inline-flex items-center gap-2"
            >
              All projects <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
        <ul className="mt-6">
          {featured.map((project, i) => (
            <Reveal as="li" key={project.slug} delay={i * 60}>
              <ProjectRow project={project} variant="featured" index={i} />
            </Reveal>
          ))}
        </ul>
      </section>

      <section
        id="about"
        className="border-t border-border scroll-mt-24"
      >
        <div className="mx-auto max-w-shell px-6 md:px-10 py-section grid gap-16 md:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.2em] text-muted">
              About
            </p>
          </Reveal>
          <div className="space-y-8">
            <Reveal as="p" className="font-display text-display-sm leading-tight">
              I work at the seam between research and product — close enough
              to the team to ship, far enough out to ask the hard questions.
            </Reveal>
            <Reveal as="div" delay={80} className="text-lead text-muted max-w-prose space-y-6">
              <p>
                Previously led research at a digital bank shipping four
                products in parallel. Before that, consumer tech, ed-tech, and
                a handful of startup research systems set up from zero.
              </p>
              <p>
                I care about the boring parts of design work: synthesis that
                survives the handoff, metrics teams actually agree on, and
                decisions written down somewhere a new hire can find them.
              </p>
            </Reveal>
            <Reveal as="dl" delay={140} className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 pt-6 border-t border-border">
              <Stat label="Years" value="7" />
              <Stat label="Products shipped" value="12+" />
              <Stat label="Industries" value="5" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.2em] text-muted">{label}</dt>
      <dd className="font-display text-2xl md:text-3xl mt-2 tabular-nums">
        {value}
      </dd>
    </div>
  );
}
