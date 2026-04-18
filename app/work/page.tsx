import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { ProjectRow } from "@/components/project-row";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected UX research and product design projects by Diane Monzer.",
};

export default function WorkIndex() {
  return (
    <>
      <section className="mx-auto max-w-shell px-6 md:px-10 pt-24 md:pt-32 pb-16 md:pb-20">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-muted mb-6">
            Work — {projects.length} projects
          </p>
        </Reveal>
        <Reveal as="h1" delay={60} className="font-display text-display-md max-w-4xl">
          Research, product design, and the quiet systems in between.
        </Reveal>
        <Reveal as="p" delay={120} className="mt-8 text-lead text-muted max-w-prose">
          Case studies from fintech, consumer apps, ed-tech, and startup
          research systems. Each one names the outcome first — the process
          lives inside.
        </Reveal>
      </section>

      <section>
        <ul>
          {projects.map((project, i) => (
            <Reveal as="li" key={project.slug} delay={(i % 4) * 50}>
              <ProjectRow project={project} variant="list" index={i} />
            </Reveal>
          ))}
        </ul>
        <div className="border-t border-border" />
      </section>
    </>
  );
}
