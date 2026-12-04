import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText, MapPin } from "lucide-react";
import { heroStats, profile } from "@/data/profile";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <section className="container-page pb-16 pt-14 sm:pt-20" aria-labelledby="hero-title">
      <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div>
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.availability}
          </p>

          <h1 id="hero-title" className="text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted text-pretty">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-primary">
              View projects <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/resume" className="btn btn-ghost">
              <FileText className="h-4 w-4" /> Resume
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <SocialLinks />
            <p className="flex items-center gap-1.5 text-sm text-subtle">
              <MapPin className="h-4 w-4" /> {profile.location}
            </p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
            <Image
              src="/my_photo_2.jpeg"
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 384px, 90vw"
              className="object-cover object-[center_30%]"
            />
          </div>
        </div>
      </div>

      <ul className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4" aria-label="Highlights">
        {heroStats.map((stat) => (
          <li key={stat.label} className="bg-surface p-5 sm:p-6">
            <p className="font-mono text-3xl font-semibold text-accent sm:text-4xl">{stat.value}</p>
            <p className="mt-1 text-[0.9375rem] text-fg/90">{stat.label}</p>
            <p className="mt-2 text-[0.8125rem] leading-snug text-subtle">{stat.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
