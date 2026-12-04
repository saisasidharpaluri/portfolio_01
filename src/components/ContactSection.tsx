import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import CopyEmail from "./CopyEmail";
import SocialLinks from "./SocialLinks";

export default function ContactSection() {
  return (
    <section id="contact" className="container-page py-16" aria-labelledby="contact-title">
      <div className="card relative overflow-hidden p-8 sm:p-12">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <p className="eyebrow mb-3">Contact</p>
        <h2 id="contact-title" className="max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Hiring for AI or software roles? Let&apos;s talk.
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          I&apos;m graduating in 2027 and looking for internships and full-time roles in AI engineering, inference systems, and backend development.
          Email is the fastest way to reach me.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            <Mail className="h-4 w-4" /> {profile.email}
          </a>
          <CopyEmail email={profile.email} />
        </div>
        <div className="mt-8">
          <SocialLinks withLabels />
        </div>
      </div>
    </section>
  );
}
