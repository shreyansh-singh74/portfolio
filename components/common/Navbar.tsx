"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui";
import { NAV_LINKS } from "@/constants";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 border-b border-border backdrop-blur-sm">
      <Container>
        <div className="flex justify-between items-center h-16">
          <Link
            href="/"
            className="font-poppins text-[clamp(1.05rem,0.95rem+0.5vw,1.35rem)] font-bold text-accent-primary hover:text-accent-secondary transition-colors"
          >
            श्रेयांश
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-ui text-sm text-muted hover:text-accent-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <ThemeToggle />
          </div>

          <div className="flex items-center space-x-3 md:hidden">
            <ThemeToggle />
            <button
              className="font-ui text-sm text-muted hover:text-accent-primary transition-colors p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-ui text-sm text-muted hover:text-accent-primary transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </Container>
    </nav>
  );
}

