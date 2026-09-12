import { toolboxCategories } from "app/lib/toolbox-data";

export function ToolboxShowcase() {
  return (
    <section className="py-14 sm:py-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="space-y-2 mb-10">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          08 / THE TOOLBOX
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
          Technical Map
        </h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-xl">
          A compact index of technologies, hardware platforms, EDA tools, and protocols I work with.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {toolboxCategories.map((cat) => (
          <div
            key={cat.name}
            className="p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/30"
          >
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 mb-3 pb-2 border-b border-neutral-200/60 dark:border-neutral-800/60">
              {cat.name}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className="font-mono text-[11px] px-2 py-1 rounded bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800/80 text-neutral-700 dark:text-neutral-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
