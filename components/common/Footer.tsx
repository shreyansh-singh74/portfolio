import { VisitorCount } from "./VisitorCount";
import { Container } from "@/components/ui";
import { SITE_NAME } from "@/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <Container>
        <div className="flex flex-col items-start gap-4 py-8">
          <VisitorCount variant="badge" />
          <p className="font-ui text-sm text-muted">
            © {new Date().getFullYear()} {SITE_NAME}
          </p>
        </div>
      </Container>
    </footer>
  );
}
