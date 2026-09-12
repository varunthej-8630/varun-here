import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 — Not Found",
  description: "The requested page was not found.",
};

export default function NotFound() {
  return (
    <section className="py-16 text-center space-y-4">
      <span className="font-mono text-xs uppercase tracking-widest text-neutral-500">
        ERROR 404
      </span>
      <h1 className="text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
        Page Not Found
      </h1>
      <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md mx-auto">
        The system path you are attempting to access does not exist or has been relocated.
      </p>
      <div className="pt-4">
        <Link
          href="/"
          className="inline-flex items-center px-4 py-2 rounded bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-mono text-xs font-semibold hover:opacity-90 transition-opacity"
        >
          RETURN HOME →
        </Link>
      </div>
    </section>
  );
}
