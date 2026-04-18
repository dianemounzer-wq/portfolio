import Link from "next/link";
import type { Project } from "@/lib/projects";

type Variant = "featured" | "list";

export function ProjectRow({
  project,
  variant = "list",
  index,
}: {
  project: Project;
  variant?: Variant;
  index?: number;
}) {
  const isFeatured = variant === "featured";

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block border-t border-border py-8 md:py-10 transition-colors hover:bg-surface-2/40"
    >
      <div
        className={`mx-auto max-w-shell px-6 md:px-10 grid items-center gap-6 ${
          isFeatured
            ? "md:grid-cols-[auto_1fr_auto_auto]"
            : "md:grid-cols-[4ch_1fr_auto_auto]"
        }`}
      >
        <span className="font-display text-xl text-muted tabular-nums">
          {String((index ?? 0) + 1).padStart(2, "0")}
        </span>
        <div>
          <h3 className="font-display text-2xl md:text-3xl tracking-tight">
            <span className="bg-[linear-gradient(var(--ink),var(--ink))] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-smooth group-hover:bg-[length:100%_1px]">
              {project.title}
            </span>
          </h3>
          <p className="mt-2 text-muted text-base md:text-lg max-w-prose">
            {project.subtitle}
          </p>
        </div>
        <div className="hidden md:flex items-center gap-2">
          {project.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-xs uppercase tracking-[0.18em] text-muted border border-border rounded-full px-3 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-6">
          <span className="text-sm text-muted tabular-nums">{project.year}</span>
          <span
            aria-hidden
            className="inline-block transition-transform duration-300 ease-smooth group-hover:translate-x-1 text-muted group-hover:text-accent"
          >
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
