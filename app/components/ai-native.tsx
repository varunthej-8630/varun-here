export function AiNative() {
  const tools = [
    {
      title: "Coding & Acceleration",
      desc: "Scaffolding architectures, automated testing, and synthesizing boilerplate to iterate in hours instead of days.",
    },
    {
      title: "Debugging & Synthesis",
      desc: "Root-cause analysis across tricky embedded C, Python vision pipelines, and system logs.",
    },
    {
      title: "Research & Exploration",
      desc: "Summarizing research literature, reviewing algorithm trade-offs, and comparing edge model architectures.",
    },
    {
      title: "Prompt Engineering & Content",
      desc: "Creating educational frameworks and content demonstrating practical, reliable prompt engineering for builders.",
    },
  ];

  return (
    <section className="py-14 sm:py-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="space-y-2 mb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          WORKFLOW PERSPECTIVE
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
          AI is part of how I build.
        </h2>
        <p className="font-mono text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
          &ldquo;I use AI to move faster — not to replace thinking.&rdquo;
        </p>
      </div>

      <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/40 space-y-6">
        <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-2xl">
          AI does not replace fundamentals — understanding memory, digital logic, and computer vision mathematics remains mandatory. Instead, I leverage modern generative models as force multipliers for execution, learning, and debugging.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {tools.map((t) => (
            <div
              key={t.title}
              className="p-3.5 rounded-lg border border-neutral-200/70 dark:border-neutral-800/70 bg-white dark:bg-neutral-950/60"
            >
              <h4 className="font-mono text-xs font-bold text-neutral-900 dark:text-neutral-100 mb-1">
                {t.title}
              </h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {t.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
