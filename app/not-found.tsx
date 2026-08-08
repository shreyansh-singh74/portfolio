import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container>
      <div className="flex flex-col items-center justify-center py-32 text-center">
        <p className="font-ui mb-3 text-xs uppercase tracking-[0.12em] text-muted">
          404
        </p>
        <h1 className="text-[clamp(1.75rem,1.35rem+2vw,3rem)] text-foreground">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-muted">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="font-ui mt-8 inline-flex items-center border-b border-accent-primary text-sm font-semibold text-accent-primary transition-colors hover:border-accent-secondary hover:text-accent-secondary"
        >
          Back home
        </Link>
      </div>
    </Container>
  );
}
