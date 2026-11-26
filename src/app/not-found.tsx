import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-surface-light px-6">
      <div className="text-center">
        <p className="font-display text-6xl font-bold text-gradient mb-4">404</p>
        <h1 className="font-display text-2xl font-bold text-ink-dark mb-3">Page not found</h1>
        <p className="text-ink-muted mb-8">The page you are looking for does not exist or has moved.</p>
        <Link
          href="/"
          className="inline-block px-8 py-3 bg-gradient-to-r from-accent-cyan to-accent-violet text-white font-bold rounded-xl hover:shadow-lg transition-all"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
