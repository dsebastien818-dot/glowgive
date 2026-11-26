"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-surface-light px-6">
      <div className="text-center">
        <h1 className="font-display text-2xl font-bold text-ink-dark mb-3">Something went wrong</h1>
        <p className="text-ink-muted mb-8">An unexpected error occurred. Please try again.</p>
        <button
          type="button"
          onClick={reset}
          className="px-8 py-3 bg-gradient-to-r from-accent-cyan to-accent-violet text-white font-bold rounded-xl hover:shadow-lg transition-all"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
