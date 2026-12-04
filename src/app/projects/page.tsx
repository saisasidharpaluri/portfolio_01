import type { Metadata } from "next";
import ProjectBrowser from "@/components/ProjectBrowser";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Inference engines, multimodal retrieval, AI safety tooling, and data pipelines by Sai Sasidhar Paluri.",
};

export default function ProjectsPage() {
  return (
    <div className="container-page pb-8 pt-14 sm:pt-20">
      <SectionHeading
        as="h1"
        eyebrow="Projects"
        title="Things I've built"
        description="Search and filter by category or technology. Open any project for a case study with highlights, results, and source code."
      />
      <ProjectBrowser projects={projects} />
    </div>
  );
}
