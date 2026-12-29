import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { featuredProjects, projects } from "@/lib/data/projects";
import { ProjectCaseStudy } from "@/components/projects/ProjectCaseStudy";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <ProjectCaseStudy
      project={project}
      nextProject={nextProject}
      featuredList={featuredProjects}
      totalCount={projects.length}
    />
  );
}
