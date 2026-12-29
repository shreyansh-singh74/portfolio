"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS } from "@/constants";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="editorial-wrap">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-foreground transition-colors hover:text-accent-primary"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="font-poppins text-[1.2rem] font-bold leading-none tracking-tight text-accent-primary">
              श्रेयांश
            </span>
            <span className="hidden font-mono-meta text-[11px] uppercase tracking-[0.08em] text-subtle sm:inline">
              / mumbai
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="pixel-nav-link"
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
            <span className="h-4 w-px bg-border" aria-hidden />
            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <div className="inline-flex min-h-10 min-w-10 items-center justify-center">
              <ThemeToggle />
            </div>
            <button
              type="button"
              className="font-mono-meta min-h-10 rounded-md border border-border px-3 py-1.5 text-[11.5px] uppercase tracking-[0.06em] text-foreground transition-colors hover:border-foreground"
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav
            className="border-t border-border py-4 md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`font-mono-meta py-1 text-sm ${
                      active ? "text-accent-primary font-semibold" : "text-muted"
                    }`}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
