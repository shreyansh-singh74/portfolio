import { VisitorCount } from "./VisitorCount";
import { CopyMailButton } from "./CopyMailButton";
import { CONTACT_EMAIL, LOCATION, SITE_NAME } from "@/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-paper-2/60">
      <div className="editorial-wrap flex flex-col gap-5 py-9 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="font-mono-meta text-xs text-muted">
            © {new Date().getFullYear()} {SITE_NAME}
          </span>
          <span className="hidden h-3 w-px bg-border sm:inline" aria-hidden />
          <span className="font-mono-meta text-xs text-subtle">{LOCATION}</span>
          <span className="hidden h-3 w-px bg-border sm:inline" aria-hidden />
          <CopyMailButton email={CONTACT_EMAIL} />
        </div>
        <div className="flex items-center">
          <VisitorCount variant="badge" />
        </div>
      </div>
    </footer>
  );
}
