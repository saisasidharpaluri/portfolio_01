export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-[0.8125rem] leading-none text-muted">
      {children}
    </span>
  );
}
