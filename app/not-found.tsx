import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#f7f7f4] px-4 pb-16 pt-28 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
        Error 404
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
        The requested page, document, or resource could not be located. It may have
        been moved, renamed, or is temporarily unavailable.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center rounded-lg bg-slate-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
        >
          Return to Home
        </Link>
        <Link
          href="/knowledge-hub"
          className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-300 px-6 text-sm font-semibold text-slate-900 transition-colors hover:bg-white"
        >
          Search Knowledge Hub
        </Link>
      </div>
    </main>
  );
}
