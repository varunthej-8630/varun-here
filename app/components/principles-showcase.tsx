import { builderPrinciples } from "app/lib/principles-data";

export function PrinciplesShowcase() {
  return (
    <section className="py-14 sm:py-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="space-y-2 mb-10">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          07 / HOW I BUILD
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
          Operating Principles
        </h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-xl">
          Guidelines derived from building hardware, software, and systems independently under real-world constraints.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {builderPrinciples.map((item) => (
          <div
            key={item.number}
            className="p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/30 space-y-2"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500 font-semibold">
                {item.number}
              </span>
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-950 dark:text-white">
                {item.title}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed pt-1">
              &ldquo;{item.statement}&rdquo;
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
