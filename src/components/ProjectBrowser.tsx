"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { Project, ProjectCategory } from "@/data/projects";
import ProjectCard from "./ProjectCard";

type Filter = "All" | ProjectCategory;

export default function ProjectBrowser({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const categories = useMemo<Filter[]>(() => ["All", ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (category !== "All" && project.category !== category) return false;
      if (!needle) return true;
      return `${project.title} ${project.tagline} ${project.summary} ${project.stack.join(" ")}`.toLowerCase().includes(needle);
    });
  }, [projects, category, query]);

  const featured = filtered.filter((project) => project.featured);
  const earlier = filtered.filter((project) => !project.featured);

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`min-h-10 rounded-full border px-4 text-sm font-medium transition-colors ${
                category === item
                  ? "border-accent bg-accent text-accent-ink"
                  : "border-line-strong text-muted hover:border-accent hover:text-fg"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <label className="relative block md:w-72">
          <span className="sr-only">Search projects or technologies</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects or tools"
            className="h-11 w-full rounded-lg border border-line-strong bg-surface pl-10 pr-10 text-[0.9375rem] text-fg placeholder:text-subtle focus:border-accent focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-md text-subtle hover:text-fg"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "project" : "projects"} shown
      </p>

      {filtered.length === 0 && (
        <div className="card p-10 text-center">
          <p className="text-lg font-medium">No projects match your filters.</p>
          <button
            type="button"
            className="btn btn-ghost mt-5"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}

      {featured.length > 0 && (
        <section aria-labelledby="featured-heading">
          <h2 id="featured-heading" className="mb-5 text-xl font-semibold">
            Featured
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}

      {earlier.length > 0 && (
        <section aria-labelledby="earlier-heading" className="mt-14">
          <h2 id="earlier-heading" className="mb-5 text-xl font-semibold">
            Earlier work
          </h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {earlier.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
