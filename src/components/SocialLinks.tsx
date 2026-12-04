import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { CodechefIcon, GithubIcon, LeetcodeIcon, LinkedinIcon } from "./Icons";

const items = [
  { label: "GitHub", href: profile.links.github, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.links.linkedin, Icon: LinkedinIcon },
  { label: "LeetCode", href: profile.links.leetcode, Icon: LeetcodeIcon },
  { label: "CodeChef", href: profile.links.codechef, Icon: CodechefIcon },
];

export default function SocialLinks({ withLabels = false }: { withLabels?: boolean }) {
  const linkClass =
    "inline-flex items-center gap-2 rounded-lg border border-line p-2.5 text-muted transition-colors hover:border-accent hover:text-accent";
  return (
    <ul className="flex flex-wrap items-center gap-2.5">
      {items.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noreferrer noopener" aria-label={label} className={`${linkClass} ${withLabels ? "px-3.5" : ""}`}>
            <Icon className="h-5 w-5" />
            {withLabels && <span className="text-sm font-medium">{label}</span>}
          </a>
        </li>
      ))}
      <li>
        <a href={`mailto:${profile.email}`} aria-label="Email" className={`${linkClass} ${withLabels ? "px-3.5" : ""}`}>
          <Mail className="h-5 w-5" />
          {withLabels && <span className="text-sm font-medium">Email</span>}
        </a>
      </li>
    </ul>
  );
}
