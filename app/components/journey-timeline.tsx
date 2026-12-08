import { journeyTimeline, achievements, educationInfo } from "app/lib/journey-data";

export function JourneyTimeline() {
  return (
    <section id="journey" className="py-14 sm:py-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="space-y-2 mb-10">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          06 / THE JOURNEY
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
          Evolution &amp; Milestones
        </h2>
        <div className="pt-2 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
          <span>HARDWARE</span>
          <span>→</span>
          <span>EMBEDDED</span>
          <span>→</span>
          <span>COMPUTER VISION</span>
          <span>→</span>
          <span>AI</span>
          <span>→</span>
          <span>PRODUCTS</span>
          <span>→</span>
          <span className="text-neutral-900 dark:text-neutral-100 font-semibold">STARTUPS</span>
        </div>
      </div>

      {/* Vertical Timeline */}
      <div className="relative border-l border-neutral-200 dark:border-neutral-800 ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-10">
        {journeyTimeline.map((item, index) => (
          <div key={index} className="relative group">
            {/* Timeline node dot */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3 h-3 rounded-full bg-white dark:bg-neutral-950 border-2 border-neutral-400 dark:border-neutral-600 group-hover:border-neutral-950 dark:group-hover:border-neutral-100 transition-colors" />

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100">
                  {item.year}
                </span>
                {item.period && (
                  <span className="font-mono text-[11px] text-neutral-500">
                    {item.period}
                  </span>
                )}
                {item.role && (
                  <span className="font-mono text-[11px] text-neutral-800 dark:text-neutral-300 font-medium">
                    · {item.role}
                  </span>
                )}
              </div>

              <h3 className="text-lg font-bold text-neutral-950 dark:text-white">
                {item.title}
              </h3>
              <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                {item.subtitle}
              </p>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed pt-1">
                {item.description}
              </p>

              {item.tags && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="mt-14 pt-8 border-t border-neutral-200/80 dark:border-neutral-800/80">
        <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-4">
          EDUCATION
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-lg border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/40 dark:bg-neutral-950/40">
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 mb-1">
              <span>{educationInfo.period}</span>
              <span>CGPA: {educationInfo.cgpa}</span>
            </div>
            <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
              {educationInfo.degree}
            </p>
            <p className="text-[11px] text-neutral-600 dark:text-neutral-400 mt-1 leading-normal">
              {educationInfo.institution}
            </p>
          </div>

          <div className="p-3.5 rounded-lg border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/40 dark:bg-neutral-950/40">
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 mb-1">
              <span>{educationInfo.intermediate.period}</span>
            </div>
            <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
              {educationInfo.intermediate.degree}
            </p>
            <p className="text-[11px] text-neutral-600 dark:text-neutral-400 mt-1 leading-normal">
              {educationInfo.intermediate.institution}
            </p>
          </div>
        </div>
      </div>

      {/* Verified Signals & Achievements */}
      <div className="mt-14 pt-8 border-t border-neutral-200/80 dark:border-neutral-800/80">
        <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-4">
          VERIFIED SIGNALS &amp; HONORS
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {achievements.map((ach, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-lg border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/40 dark:bg-neutral-950/40"
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 mb-1">
                <span>{ach.category}</span>
              </div>
              <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
                {ach.title}
              </p>
              <p className="text-[11px] text-neutral-600 dark:text-neutral-400 mt-1 leading-normal">
                {ach.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
