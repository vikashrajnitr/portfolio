import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start px-5 pb-24 pt-40">
      <p className="font-mono text-sm text-danger">error 404: route not found</p>
      <h1 className="mt-3 text-4xl font-bold text-fg">This packet got dropped.</h1>
      <p className="mt-4 text-muted">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/" className="mt-8 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-bg">
        Back home
      </Link>
    </div>
  );
}
