import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-28 text-center">
      <p className="eyebrow mb-3">404</p>
      <h1 className="text-4xl font-semibold tracking-tight">This page doesn&apos;t exist</h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-muted">The link may be broken or the page may have moved.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Go home
        </Link>
        <Link href="/projects" className="btn btn-ghost">
          See projects
        </Link>
      </div>
    </div>
  );
}
