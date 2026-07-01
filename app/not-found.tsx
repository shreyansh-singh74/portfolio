import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container>
      <div className="flex flex-col items-center justify-center py-32 text-center">
        <p className="text-xs font-mono uppercase tracking-wider text-foreground/50 mb-3">
          404
        </p>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-foreground/60">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center bg-foreground text-background font-semibold px-5 py-2.5 rounded-full text-sm transition-opacity hover:opacity-85"
        >
          Back home
        </Link>
      </div>
    </Container>
  );
}
