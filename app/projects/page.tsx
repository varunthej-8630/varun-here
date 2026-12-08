import type { Metadata } from "next";
import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
import { labProjects } from "app/lib/projects-data";
import { metaData } from "app/lib/config";
import { getProjectsPageSchema } from "app/lib/schema";
import { JsonLd } from "app/components/json-ld";

export const metadata: Metadata = {
  title: "Engineering Projects & Lab",
  description:
    "Technical projects, embedded hardware systems, FPGA designs, IoT devices, computer vision models, and HCI prototypes built by Parimi Varun Thej (Varunthej).",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Engineering Projects & Lab",
    description:
      "Explore embedded systems, FPGA surveillance, IoT hardware, computer vision, and HCI prototypes built by Parimi Varun Thej.",
    url: `${metaData.baseUrl}/projects`,
    type: "website",
    images: [`${metaData.baseUrl}/og?title=${encodeURIComponent("Engineering Projects — Parimi Varun Thej")}`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Projects & Lab",
    description:
      "Embedded systems, FPGA, IoT, computer vision, and HCI prototypes built by Parimi Varun Thej.",
    images: [`${metaData.baseUrl}/og?title=${encodeURIComponent("Engineering Projects — Parimi Varun Thej")}`],
  },
};

export default function ProjectsPage() {
  return (
    <article className="py-6 space-y-12">
      <JsonLd data={getProjectsPageSchema(labProjects)} />
      {/* Back button */}
      <div>
        <Link
          href="/"
          className="font-mono text-xs text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors flex items-center gap-1 w-fit"
        >
          <span>←</span> Back to Overview
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-3 border-b border-neutral-200/80 dark:border-neutral-800/80 pb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          PROJECT ARCHIVE
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
          The Laboratory
        </h1>
        <p className="font-mono text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
          Before there was a product, there were experiments.
        </p>
        <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-2xl pt-1">
          A structured index of hardware prototypes, vision models, assistive devices, and digital systems built by{" "}
          <Link href="/" className="underline underline-offset-4 decoration-neutral-400 hover:text-neutral-950 dark:hover:text-white">
            Parimi Varun Thej (Varunthej)
          </Link>{" "}
          across 2023–2026.
        </p>
      </header>

      {/* Project Cards Detail List */}
      <div className="space-y-12">
        {labProjects.map((project, index) => (
          <section
            key={project.id}
            id={project.slug}
            className="p-6 sm:p-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/30 space-y-6 scroll-mt-20"
          >
            {/* Top metadata */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200/60 dark:border-neutral-800/60 pb-4">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-neutral-400 dark:text-neutral-500">
                  0{index + 1}
                </span>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-neutral-200/70 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-semibold">
                  {project.category}
                </span>
                {project.isFlagship && (
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    FLAGSHIP SUB-SYSTEM
                  </span>
                )}
              </div>
              <span className="font-mono text-xs text-neutral-500 tabular-nums">
                YEAR: {project.year}
              </span>
            </div>

            {/* Title & Purpose */}
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
                {project.title}
              </h2>
              <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                {project.subtitle}
              </p>
            </div>

            {/* Structured Breakdown: Problem, What I Built, How It Works, Learnings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800/80 space-y-1.5">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100">
                  PROBLEM STATEMENT
                </h3>
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800/80 space-y-1.5">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100">
                  WHAT I BUILT
                </h3>
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {project.whatIBuilt}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800/80 space-y-1.5">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100">
                  HOW IT WORKS
                </h3>
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {project.howItWorks}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800/80 space-y-1.5">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100">
                  KEY LEARNINGS
                </h3>
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {project.learnings}
                </p>
              </div>
            </div>

            {/* Footer with Tech Stack & Repository */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-neutral-200/60 dark:border-neutral-800/60">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[10px] text-neutral-500 mr-1">
                  TECH:
                </span>
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-200/60 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white transition-colors"
                  >
                    <span>LIVE SITE ↗</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white transition-colors"
                  >
                    <FaGithub className="w-3.5 h-3.5" />
                    <span>GITHUB REPO →</span>
                  </a>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
