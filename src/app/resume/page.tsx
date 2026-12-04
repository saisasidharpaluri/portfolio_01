import type { Metadata } from "next";
import { ArrowDownToLine, ExternalLink, FileText } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Tag from "@/components/Tag";
import { resumes } from "@/data/about";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Resume",
  description: "Download role-specific resumes for AI engineering, AI inference engineering, and software engineering roles.",
};

export default function ResumePage() {
  return (
    <div className="container-page pb-8 pt-14 sm:pt-20">
      <SectionHeading
        as="h1"
        eyebrow="Resume"
        title="Choose the resume that fits the role"
        description="Three versions of the same background, each emphasising different projects and skills. Available as PDF."
      />

      <ul className="grid gap-5 md:grid-cols-3">
        {resumes.map((resume) => (
          <li key={resume.file} className="card flex flex-col p-6">
            <FileText className="h-6 w-6 text-accent" />
            <h2 className="mt-4 text-xl font-semibold">{resume.title}</h2>
            <p className="mt-2 text-muted">{resume.focus}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {resume.tags.map((tag) => (
                <li key={tag}>
                  <Tag>{tag}</Tag>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              <a href={resume.file} download className="btn btn-primary">
                <ArrowDownToLine className="h-4 w-4" /> Download
              </a>
              <a href={resume.file} target="_blank" rel="noreferrer noopener" className="btn btn-ghost">
                <ExternalLink className="h-4 w-4" /> View
              </a>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-muted">
        Need a different format? Email{" "}
        <a href={`mailto:${profile.email}`} className="font-medium text-accent underline-offset-4 hover:underline">
          {profile.email}
        </a>
        .
      </p>
    </div>
  );
}
