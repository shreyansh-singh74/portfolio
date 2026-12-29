import type { Metadata } from "next";
import { projects } from "@/lib/data/projects";
import { ProjectsArchive } from "@/components/projects/ProjectsArchive";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Systems, C++ search engines, serverless AWS backends, voice AI, and open-source work by Shreyansh Singh.",
};

export default function ProjectsPage() {
  return <ProjectsArchive projects={projects} />;
}
