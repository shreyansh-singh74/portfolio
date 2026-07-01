import { cn } from "@/lib/utils";

interface PageHeaderProps {
  /** Mono label above the title, e.g. "01 — Projects". */
  eyebrow: string;
  /** The page title. */
  title: string;
  className?: string;
}

/**
 * Minimal, on-brand page header shared by every sub-page.
 * One quiet eyebrow + a restrained title — replaces the old giant
 * editorial headers and orange Dancing Script eyebrows.
 */
export function PageHeader({ eyebrow, title, className }: PageHeaderProps) {
  return (
    <header className={cn("mb-12 md:mb-16", className)}>
      <p className="text-xs font-mono uppercase tracking-wider text-foreground/50 mb-3">
        {eyebrow}
      </p>
      <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
        {title}
      </h1>
    </header>
  );
}
