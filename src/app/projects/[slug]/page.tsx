import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Info } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import Tag from "@/components/Tag";
import { getProject, projects } from "@/data/projects";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: `${project.tagline}. ${project.summary}` };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="container-page pb-8 pt-10 sm:pt-14">
      <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-accent">
        <ArrowLeft className="h-4 w-4" /> All projects
      </Link>

      <header className="mt-8 max-w-3xl">
        <p className="eyebrow mb-3">
          {project.category} · {project.date}
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{project.title}</h1>
        <p className="mt-3 text-xl text-fg/80">{project.tagline}</p>
        <p className="mt-5 text-lg text-muted text-pretty">{project.summary}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={project.github} target="_blank" rel="noreferrer noopener" className="btn btn-primary">
            <GithubIcon className="h-4 w-4" /> View source
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer noopener" className="btn btn-ghost">
              <ExternalLink className="h-4 w-4" /> Live demo
            </a>
          )}
        </div>
      </header>

      <ul className="mt-12 grid gap-4 sm:grid-cols-3" aria-label="Key results">
        {project.results.map((result) => (
          <li key={result.label} className="card p-6">
            <p className="font-mono text-3xl font-semibold text-accent">{result.value}</p>
            <p className="mt-1 text-muted">{result.label}</p>
          </li>
        ))}
      </ul>

      {project.note && (
        <p className="mt-6 flex items-start gap-2.5 rounded-xl border border-line bg-surface px-4 py-3 text-[0.9375rem] text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {project.note}
        </p>
      )}

      <div className="mt-14 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        <section aria-labelledby="highlights-heading">
          <h2 id="highlights-heading" className="mb-5 text-2xl font-semibold">
            What I built
          </h2>
          <ul className="prose-list space-y-4 text-[1.0625rem]">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </section>

        <aside aria-labelledby="stack-heading">
          <h2 id="stack-heading" className="mb-5 text-2xl font-semibold">
            Tech stack
          </h2>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item}>
                <Tag>{item}</Tag>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <nav aria-label="Next project" className="mt-16 border-t border-line pt-8">
        <Link href={`/projects/${next.slug}`} className="group inline-flex flex-col gap-1">
          <span className="text-sm text-subtle">Next project</span>
          <span className="inline-flex items-center gap-2 text-xl font-semibold group-hover:text-accent">
            {next.title} <ArrowRight className="h-5 w-5" />
          </span>
        </Link>
      </nav>
    </article>
  );
}
