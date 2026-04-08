'use client';

import { Container, Card } from "@/components/ui";

export default function ProjectsPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <Container size="lg">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-12">
          Projects
        </h1>
        <Card>
          <div className="p-6 text-foreground/70">
            Projects showcase coming soon...
          </div>
        </Card>
      </Container>
    </div>
  );
}
