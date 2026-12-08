import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
import { labProjects } from "app/lib/projects-data";

export function LabShowcase() {
  return (
    <section id="the-lab" className="py-14 sm:py-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            05 / THE LAB
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white mt-1">
            The Laboratory
          </h2>
          <p className="font-mono text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Before there was a product, there were experiments.
          </p>
        </div>

        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded border border-neutral-300 dark:border-neutral-700 font-mono text-xs font-semibold text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors w-fit"
        >
          VIEW ALL PROJECTS →
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {labProjects.map((project) => (
          <div
            key={project.id}
            className={`p-5 rounded-lg border transition-all flex flex-col justify-between ${
              project.isFlagship
                ? "border-neutral-400/80 dark:border-neutral-700 bg-neutral-100/50 dark:bg-neutral-900/60 md:col-span-2"
                : "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950/40 hover:border-neutral-300 dark:hover:border-neutral-700"
            }`}
          >
            <div>
              {/* Header line */}
              <div className="flex items-center justify-between gap-2 font-mono text-xs text-neutral-500 mb-2">
                <span className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-[11px] font-semibold text-neutral-800 dark:text-neutral-200">
                  {project.category}
                </span>
                <span className="tabular-nums">{project.year}</span>
              </div>

              <h3 className="text-lg font-bold tracking-tight text-neutral-950 dark:text-white">
                {project.title}
              </h3>
              <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 mb-2.5">
                {project.subtitle}
              </p>

              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {project.summary}
              </p>
            </div>

            {/* Footer with tech tags and links */}
            <div className="mt-5 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
                  >
                    Live ↗
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors"
                    aria-label={`${project.title} GitHub repository`}
                  >
                    <FaGithub className="w-3.5 h-3.5" />
                  </a>
                )}
                <Link
                  href={`/projects#${project.slug}`}
                  className="font-mono text-[11px] text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors flex items-center gap-1"
                >
                  Inspect details <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
