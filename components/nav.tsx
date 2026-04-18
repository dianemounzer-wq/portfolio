"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ease-smooth ${
        scrolled
          ? "bg-surface/75 backdrop-blur-md border-b border-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-shell items-center justify-between px-6 md:px-10"
      >
        <Link
          href="/"
          className="font-display text-lg tracking-tight hover:text-accent transition-colors"
        >
          Diane Monzer
        </Link>
        <ul className="flex items-center gap-1 text-sm">
          <li>
            <Link
              href="/work"
              className="px-3 py-2 rounded text-ink/80 hover:text-ink transition-colors"
            >
              Work
            </Link>
          </li>
          <li>
            <Link
              href="/#about"
              className="px-3 py-2 rounded text-ink/80 hover:text-ink transition-colors"
            >
              About
            </Link>
          </li>
          <li className="ml-2">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-ink bg-ink text-surface px-4 py-2 text-sm font-medium transition-transform duration-300 ease-smooth hover:-translate-y-0.5"
            >
              Let&apos;s talk
              <span aria-hidden className="-mr-0.5">→</span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
