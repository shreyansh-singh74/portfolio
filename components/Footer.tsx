"use client";

import VisitorCount from "./VisitorCount";

export default function Footer() {
  return (
    <footer className="border-t border-foreground/10 bg-background/50">
      <div className="max-w-[832px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center gap-6">
          <VisitorCount variant="badge" />
          <p className="text-sm text-foreground/50">
            © {new Date().getFullYear()} Shreyansh Singh
          </p>
        </div>
      </div>
    </footer>
  );
}
