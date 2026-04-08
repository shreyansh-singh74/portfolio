"use client";

import { VisitorCount } from "./VisitorCount";
import { Container } from "@/components/ui";
import { SITE_NAME } from "@/constants";

export function Footer() {
  return (
    <footer className="border-t border-foreground/10 bg-background/50">
      <Container>
        <div className="flex flex-col items-center gap-6 py-8">
          <VisitorCount variant="badge" />
          <p className="text-sm text-foreground/50">
            © {new Date().getFullYear()} {SITE_NAME}
          </p>
        </div>
      </Container>
    </footer>
  );
}
