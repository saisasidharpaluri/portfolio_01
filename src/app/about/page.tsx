import type { Metadata } from "next";
import Link from "next/link";
import { Award, GraduationCap, Users } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import SkillsGrid from "@/components/SkillsGrid";
import SocialLinks from "@/components/SocialLinks";
import { achievements, certifications, education, leadership } from "@/data/about";

export const metadata: Metadata = {
  title: "About",
  description: "Education, skills, achievements, and leadership of Sai Sasidhar Paluri, a final-year CSE student at IIITM Gwalior.",
};

export default function AboutPage() {
  return (
    <div className="container-page pb-8 pt-14 sm:pt-20">
      <SectionHeading
        as="h1"
        eyebrow="About"
        title="Engineer first, curious about everything in the stack"
        description="I'm a final-year computer science student who likes making AI systems faster, safer, and easier to run in production, from GPU kernels and batching to the interface people actually use."
      />

      <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]" aria-labelledby="education-heading">
        <div className="card p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <GraduationCap className="h-5 w-5 text-accent" />
            <h2 id="education-heading" className="text-xl font-semibold">
              Education
            </h2>
          </div>
          <h3 className="mt-5 text-lg font-medium">{education.school}</h3>
          <p className="text-muted">{education.degree}</p>
          <p className="mt-1 font-mono text-sm text-subtle">
            {education.period} · {education.location}
          </p>
          <h4 className="mb-3 mt-6 text-sm font-semibold uppercase tracking-wider text-subtle">Relevant coursework</h4>
          <ul className="flex flex-wrap gap-2">
            {education.coursework.map((course) => (
              <li key={course} className="rounded-md border border-line bg-surface-2 px-2.5 py-1 text-sm text-muted">
                {course}
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Award className="h-5 w-5 text-accent" />
            <h2 className="text-xl font-semibold">Certifications</h2>
          </div>
          <ul className="prose-list mt-5 space-y-3">
            {certifications.map((certification) => (
              <li key={certification}>{certification}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-16" aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="mb-6 text-2xl font-semibold">
          Technical skills
        </h2>
        <SkillsGrid />
      </section>

      <section className="mt-16" aria-labelledby="achievements-heading">
        <h2 id="achievements-heading" className="mb-6 text-2xl font-semibold">
          Achievements
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item) => (
            <li key={item.label} className="card p-6">
              <p className="font-mono text-3xl font-semibold text-accent">{item.value}</p>
              <p className="mt-2 font-medium">{item.label}</p>
              <p className="mt-1 text-sm text-subtle">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16" aria-labelledby="leadership-heading">
        <div className="mb-6 flex items-center gap-3">
          <Users className="h-5 w-5 text-accent" />
          <h2 id="leadership-heading" className="text-2xl font-semibold">
            Leadership &amp; sports
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {leadership.map((group) => (
            <div key={group.title} className="card p-6">
              <h3 className="text-lg font-semibold">{group.title}</h3>
              <ul className="prose-list mt-4 space-y-3">
                {group.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="card mt-16 flex flex-col gap-6 p-8 sm:flex-row sm:items-center sm:justify-between" aria-labelledby="elsewhere-heading">
        <div>
          <h2 id="elsewhere-heading" className="text-xl font-semibold">
            Find me elsewhere
          </h2>
          <p className="mt-1 text-muted">
            Code on GitHub, contest history on LeetCode and CodeChef, or{" "}
            <Link href="/#contact" className="text-accent underline-offset-4 hover:underline">
              get in touch
            </Link>
            .
          </p>
        </div>
        <SocialLinks withLabels />
      </section>
    </div>
  );
}
