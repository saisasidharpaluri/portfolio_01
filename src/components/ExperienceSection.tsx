import { MapPin } from "lucide-react";
import { experience } from "@/data/about";
import SectionHeading from "./SectionHeading";
import Tag from "./Tag";

export default function ExperienceSection() {
  return (
    <section id="experience" className="container-page py-16" aria-labelledby="experience-title">
      <SectionHeading eyebrow="Experience" title="Shipping AI to edge devices" titleId="experience-title" />
      {experience.map((job) => (
        <article key={job.company} className="card p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold">{job.role}</h3>
              <p className="mt-1 text-accent">{job.company}</p>
            </div>
            <div className="text-sm text-subtle sm:text-right">
              <p className="font-mono">{job.period}</p>
              <p className="mt-1 flex items-center gap-1.5 sm:justify-end">
                <MapPin className="h-3.5 w-3.5" /> {job.location}
              </p>
            </div>
          </div>

          <ul className="mt-6 grid gap-4 sm:grid-cols-3" aria-label="Key results">
            {job.metrics.map((metric) => (
              <li key={metric.label} className="rounded-xl border border-line bg-surface-2 px-4 py-3">
                <p className="font-mono text-2xl font-semibold">{metric.value}</p>
                <p className="text-sm text-muted">{metric.label}</p>
              </li>
            ))}
          </ul>

          <ul className="prose-list mt-6 space-y-3">
            {job.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-2">
            {job.stack.map((item) => (
              <li key={item}>
                <Tag>{item}</Tag>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}
