import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";
import { GithubIcon } from "./Icons";
import Tag from "./Tag";

export default function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <article
      id={project.slug}
      className={`card group relative flex h-full flex-col p-6 transition-colors hover:border-line-strong ${priority ? "md:p-8" : ""}`}
    >
      <div className="mb-4 flex items-center justify-between gap-3 font-mono text-[0.8125rem] text-subtle">
        <span className="text-accent">{project.category}</span>
        <span>{project.date}</span>
      </div>

      <h3 className="text-xl font-semibold tracking-tight">
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-2xl after:content-['']">
          {project.title}
        </Link>
      </h3>
      <p className="mt-1 text-[0.9375rem] text-fg/80">{project.tagline}</p>
      <p className="mt-3 text-muted">{project.summary}</p>

      <ul className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-5" aria-label="Key results">
        {project.results.map((result) => (
          <li key={result.label}>
            <p className="font-mono text-lg font-semibold text-fg">{result.value}</p>
            <p className="mt-0.5 text-[0.8125rem] leading-snug text-subtle">{result.label}</p>
          </li>
        ))}
      </ul>

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.stack.slice(0, 5).map((item) => (
          <li key={item}>
            <Tag>{item}</Tag>
          </li>
        ))}
        {project.stack.length > 5 && (
          <li>
            <Tag>+{project.stack.length - 5}</Tag>
          </li>
        )}
      </ul>

      <div className="relative z-10 mt-auto flex items-center gap-4 pt-6 text-sm font-medium">
        <a href={project.github} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 text-muted hover:text-accent">
          <GithubIcon className="h-4 w-4" /> Code
        </a>
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 text-muted hover:text-accent">
            <ExternalLink className="h-4 w-4" /> Live demo
          </a>
        )}
        <span className="ml-auto inline-flex items-center gap-1 text-fg group-hover:text-accent">
          Case study <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </article>
  );
}
