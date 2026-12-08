import Image from "next/image";
import Link from "next/link";
import { FaGlobe, FaLinkedinIn } from "react-icons/fa6";
import { TbMailFilled } from "react-icons/tb";
import { ventures } from "app/lib/config";

export function HomiesShowcase() {
  const domains = [
    {
      title: "AI, IoT & Robotics Builds",
      desc: "Custom AI models, computer vision pipelines, embedded IoT prototypes, and robotics systems.",
    },
    {
      title: "Commercial Web & Branding",
      desc: "High-converting commercial websites and brand systems built in Next.js/TypeScript (6+ delivered in 2026).",
    },
    {
      title: "Scoping, Proposals & Delivery",
      desc: "Leading scoping, proposals, client communication, and delivery alongside per-project contract contributors.",
    },
    {
      title: "90+ Working Prototypes (2026)",
      desc: "Turning ideas into market-ready demos and deliverables for students, founders, and businesses.",
    },
  ];

  return (
    <section id="homies" className="py-14 sm:py-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            04 / THE AGENCY
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white mt-1">
            Homies Digital Solutions PVT LTD
          </h2>
          <p className="font-mono text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            {ventures.homies.tagline}
          </p>
        </div>

        <Link
          href="/homies"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded border border-neutral-300 dark:border-neutral-700 font-mono text-xs font-semibold text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors w-fit"
        >
          EXPLORE HOMIES DIGITAL SOLUTIONS →
        </Link>
      </div>

      <div className="p-6 sm:p-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 space-y-6">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
            <div className="shrink-0 w-fit h-14 sm:h-16 px-3 py-2 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-700 bg-white flex items-center justify-center shadow-sm">
              <Image
                src="/homies-logo.png"
                alt="Homies Digital Solutions PVT LTD Logo"
                width={150}
                height={50}
                className="h-full w-auto object-contain"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-base text-neutral-700 dark:text-neutral-200 leading-relaxed">
                {ventures.homies.description}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="font-mono text-xs px-3 py-1.5 rounded border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-700 dark:text-neutral-300">
              Role: <span className="font-bold text-neutral-950 dark:text-white">Founder &amp; Technical Lead</span>
            </div>
            <div className="font-mono text-xs px-3 py-1.5 rounded border border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
              90+ Prototypes &amp; 6+ Commercial Websites (2026)
            </div>
          </div>
        </div>

        {/* Studio quick links bar */}
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs pt-2 border-t border-neutral-200/60 dark:border-neutral-800/60">
          <a
            href={ventures.homies.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
          >
            <FaGlobe className="w-3.5 h-3.5" />
            <span>homiesstudio.com</span>
          </a>
          <span>·</span>
          <a
            href={ventures.homies.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
          >
            <FaLinkedinIn className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>
          <span>·</span>
          <a
            href={ventures.homies.email}
            className="inline-flex items-center gap-1.5 text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
          >
            <TbMailFilled className="w-3.5 h-3.5" />
            <span>{ventures.homies.emailAddress}</span>
          </a>
        </div>

        {/* 4 Capabilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {domains.map((item) => (
            <div
              key={item.title}
              className="p-4 rounded-lg border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-neutral-950/60"
            >
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 mb-1">
                {item.title}
              </h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
