import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import SkillsGrid from "@/components/SkillsGrid";
import ContactSection from "@/components/ContactSection";
import { achievements } from "@/data/about";
import { featuredProjects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Hero />
      <ExperienceSection />

      <section id="projects" className="container-page py-16" aria-labelledby="projects-title">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects with measurable results"
          titleId="projects-title"
          description="Inference engines, retrieval systems, and safety tooling. Each one comes with benchmarks and source code."
          action={
            <Link href="/projects" className="btn btn-ghost shrink-0">
              All projects <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid gap-5 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section id="skills" className="container-page py-16" aria-labelledby="skills-title">
        <SectionHeading eyebrow="Skills" title="Tools I work with" titleId="skills-title" />
        <SkillsGrid />
      </section>

      <section id="achievements" className="container-page py-16" aria-labelledby="achievements-title">
        <SectionHeading eyebrow="Beyond the code" title="Achievements" titleId="achievements-title" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item) => (
            <li key={item.label} className="card p-6">
              <p className="font-mono text-3xl font-semibold text-accent">{item.value}</p>
              <p className="mt-2 font-medium">{item.label}</p>
              <p className="mt-1 text-sm text-subtle">{item.detail}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-muted">
          More about my background, coursework and leadership on the{" "}
          <Link href="/about" className="font-medium text-accent underline-offset-4 hover:underline">
            About page
          </Link>
          .
        </p>
      </section>

      <ContactSection />
    </>
  );
}
