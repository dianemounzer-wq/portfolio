import Link from "next/link";

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-border mt-section scroll-mt-24"
    >
      <div className="mx-auto max-w-shell px-6 md:px-10 py-section">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-20">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-muted mb-6">
              Let&apos;s talk
            </p>
            <h2 className="font-display text-display-md mb-8">
              Have a product worth getting right?
            </h2>
            <p className="text-lead text-muted max-w-prose">
              I take on a few engagements at a time — UX research, product
              design, or both. If that sounds useful, send a short note.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <ContactRow
              label="Email"
              value="hello@dianemonzer.com"
              href="mailto:hello@dianemonzer.com"
            />
            <ContactRow
              label="LinkedIn"
              value="in/dianemonzer"
              href="https://www.linkedin.com/in/dianemonzer"
            />
            <ContactRow
              label="Book a call"
              value="cal.com/dianemonzer"
              href="https://cal.com/dianemonzer"
            />
          </div>
        </div>
        <div className="hairline mt-24" />
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between pt-8 text-sm text-muted">
          <p>© {new Date().getFullYear()} Diane Monzer</p>
          <div className="flex gap-6">
            <Link href="/work" className="hover:text-ink transition-colors">
              Work
            </Link>
            <Link href="/#about" className="hover:text-ink transition-colors">
              About
            </Link>
            <Link href="#contact" className="hover:text-ink transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ContactRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="group grid grid-cols-[auto_1fr_auto] items-center gap-6 border-t border-border pt-5"
    >
      <span className="text-sm uppercase tracking-[0.2em] text-muted">
        {label}
      </span>
      <span className="font-display text-xl md:text-2xl group-hover:text-accent transition-colors">
        {value}
      </span>
      <span
        aria-hidden
        className="text-muted transition-transform duration-300 ease-smooth group-hover:translate-x-1 group-hover:text-accent"
      >
        →
      </span>
    </a>
  );
}
