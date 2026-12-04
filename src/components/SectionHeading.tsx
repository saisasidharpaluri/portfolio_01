type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
  action?: React.ReactNode;
  titleId?: string;
};

export default function SectionHeading({ eyebrow, title, description, as: Tag = "h2", action, titleId }: Props) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow mb-3">{eyebrow}</p>
        <Tag id={titleId} className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</Tag>
        {description && <p className="mt-4 text-lg text-muted text-pretty">{description}</p>}
      </div>
      {action}
    </div>
  );
}
