import { projects } from "@/lib";
import { ProjectsList } from "@/components/features/ProjectsList";
import { Container } from "@/components/ui";

export default function ProjectsPage() {
  const total = String(projects.length).padStart(2, "0");

  return (
    <div className="min-h-screen py-14 sm:py-20">
      <Container>
        <div className="mb-14 border-b border-border pb-10 sm:mb-20">
          <p className="font-ui mb-4 text-sm text-accent-secondary">
            code. ship. repeat.
          </p>
          <h1 className="text-[clamp(3rem,12vw,6.75rem)] leading-[0.95] text-foreground">
            Projects
          </h1>
        </div>

        <ProjectsList projects={projects} total={total} />
      </Container>
    </div>
  );
}
