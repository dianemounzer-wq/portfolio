import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-shell px-6 md:px-10 py-section min-h-[60vh] flex flex-col justify-center">
      <p className="text-sm uppercase tracking-[0.2em] text-muted mb-6">
        404
      </p>
      <h1 className="font-display text-display-md max-w-2xl">
        This page isn&apos;t here.
      </h1>
      <p className="mt-6 text-lead text-muted max-w-prose">
        The link might be old, or the page moved. Head back to the work index
        and try again.
      </p>
      <div className="mt-10">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 rounded-full bg-ink text-surface px-6 py-3 text-sm font-medium hover:-translate-y-0.5 transition-transform duration-300 ease-smooth"
        >
          See the work <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
