import Link from "next/link";
import { getBlogPosts, formatDate } from "app/lib/posts";

export function NotesPreview() {
  const allPosts = getBlogPosts();
  const sortedPosts = allPosts
    .sort((a, b) => {
      if (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)) {
        return -1;
      }
      return 1;
    })
    .slice(0, 4);

  return (
    <section id="notes" className="py-14 sm:py-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            09 / THE WRITING
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white mt-1">
            Notes From the Build
          </h2>
          <p className="font-mono text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Reflections on hardware, computer vision, startups, and execution.
          </p>
        </div>

        <Link
          href="/notes"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded border border-neutral-300 dark:border-neutral-700 font-mono text-xs font-semibold text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors w-fit"
        >
          ALL NOTES →
        </Link>
      </div>

      <div className="space-y-3">
        {sortedPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/notes/${post.slug}`}
            className="group block p-4 sm:p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-950/40 hover:border-neutral-300 dark:hover:border-neutral-700 transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 mb-1.5">
              <h3 className="text-base font-bold text-neutral-950 dark:text-white group-hover:underline underline-offset-4 decoration-neutral-400">
                {post.metadata.title}
              </h3>
              <time className="font-mono text-xs text-neutral-500 dark:text-neutral-400 shrink-0">
                {formatDate(post.metadata.publishedAt, false)}
              </time>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 line-clamp-2">
              {post.metadata.summary}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
