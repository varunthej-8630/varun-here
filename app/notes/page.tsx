import Link from "next/link";
import type { Metadata } from "next";
import { formatDate, getBlogPosts } from "app/lib/posts";
import { metaData } from "app/lib/config";
import { getNotesPageSchema } from "app/lib/schema";
import { JsonLd } from "app/components/json-ld";

export const metadata: Metadata = {
  title: "Notes From the Build",
  description:
    "Engineering notes, reflections, and essays by Parimi Varun Thej (Varunthej) on computer vision, embedded hardware, CUSTOS, and Homies Digital Solutions Pvt. Ltd.",
  alternates: {
    canonical: "/notes",
  },
  openGraph: {
    title: "Notes From the Build",
    description:
      "Engineering notes, reflections, and essays by Parimi Varun Thej (Varunthej) on computer vision, embedded hardware, CUSTOS, and Homies Digital Solutions Pvt. Ltd.",
    url: `${metaData.baseUrl}/notes`,
    type: "website",
    images: [`${metaData.baseUrl}/og?title=${encodeURIComponent("Notes From the Build — Parimi Varun Thej")}`],
  },
};

export default function NotesPage() {
  const allPosts = getBlogPosts();
  const sortedPosts = allPosts.sort((a, b) => {
    if (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)) {
      return -1;
    }
    return 1;
  });

  return (
    <article className="py-6 space-y-10">
      <JsonLd data={getNotesPageSchema()} />
      <div>
        <Link
          href="/"
          className="font-mono text-xs text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors flex items-center gap-1 w-fit"
        >
          <span>←</span> Back to Overview
        </Link>
      </div>

      <header className="space-y-3 border-b border-neutral-200/80 dark:border-neutral-800/80 pb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          EDITORIAL &amp; WRITING
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
          Notes From the Build
        </h1>
        <p className="font-mono text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
          Thoughts on building hardware, AI vision pipelines, and founder execution.
        </p>
      </header>

      <div className="space-y-4">
        {sortedPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/notes/${post.slug}`}
            className="group block p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/30 hover:border-neutral-300 dark:hover:border-neutral-700 transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 mb-2">
              <h2 className="text-lg font-bold text-neutral-950 dark:text-white group-hover:underline underline-offset-4 decoration-neutral-400">
                {post.metadata.title}
              </h2>
              <time className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-nums shrink-0">
                {formatDate(post.metadata.publishedAt, false)}
              </time>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {post.metadata.summary}
            </p>
            {post.metadata.tags && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {post.metadata.tags.split(",").map((tag) => (
                  <span
                    key={tag.trim()}
                    className="font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-200/60 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                  >
                    #{tag.trim()}
                  </span>
                ))}
              </div>
            )}
          </Link>
        ))}
      </div>
    </article>
  );
}
