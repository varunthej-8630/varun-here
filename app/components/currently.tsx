import Link from "next/link";

export function Currently() {
  return (
    <section className="py-14 sm:py-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="space-y-2 mb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          10 / CURRENT FOCUS
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
          Still building.
        </h2>
      </div>

      <div className="p-6 sm:p-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/40 space-y-4">
        <p className="text-base sm:text-lg text-neutral-800 dark:text-neutral-200 leading-relaxed max-w-3xl">
          Building Stage 2 of CUSTOS (under RTIH) while scaling Homies Digital Solutions Pvt. Ltd. — turning technical ideas into pitches, deployed products, and real client outcomes.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-neutral-200/60 dark:border-neutral-800/60">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-neutral-900 dark:text-neutral-100">
              PRIMARY FOCUS:
            </span>
            <span className="font-mono text-xs px-2.5 py-1 rounded bg-neutral-200/70 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200">
              CUSTOS Stage 2 &amp; Homies Digital Solutions
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-neutral-500 dark:text-neutral-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>STATUS: ACTIVE ITERATION</span>
          </div>
        </div>
      </div>
    </section>
  );
}
