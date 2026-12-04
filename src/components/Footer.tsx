import Link from "next/link";
import { navLinks, profile } from "@/data/profile";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-page flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-subtle">
            {profile.title} · {profile.location}
          </p>
          <p className="mt-4 text-sm text-subtle">© {new Date().getFullYear()} {profile.name}</p>
        </div>
        <div className="flex flex-col gap-5 md:items-end">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}
