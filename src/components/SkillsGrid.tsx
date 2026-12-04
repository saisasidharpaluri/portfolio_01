import { skillGroups } from "@/data/about";
import Tag from "./Tag";

export default function SkillsGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {skillGroups.map((group) => (
        <section key={group.title} className="card p-6" aria-labelledby={`skills-${group.title}`}>
          <h3 id={`skills-${group.title}`} className="mb-4 text-lg font-semibold">
            {group.title}
          </h3>
          <ul className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li key={item}>
                <Tag>{item}</Tag>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
