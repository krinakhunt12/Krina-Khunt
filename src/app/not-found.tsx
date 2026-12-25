import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="wrap min-h-screen pt-28">
      <h1 className="text-5xl">Page not found</h1>
      <p className="mt-4 mb-8 text-muted">That element isn&apos;t in the table. The link may be old.</p>
      <Link href="/" className="btn btn-primary">Go to the home page</Link>
    </main>
  );
}
