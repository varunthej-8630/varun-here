import Image from "next/image";
import Link from "next/link";
import { personIdentity, ventures } from "app/lib/config";

export function BuilderIntro() {
  return (
    <section id="work" className="py-14 sm:py-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="space-y-3 mb-10">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          02 / THE BUILDER
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
          About Parimi Varun Thej
        </h2>
        <div className="space-y-3 text-base text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
          <p>{personIdentity.biography[0]}</p>
          <p>{personIdentity.biography[1]}</p>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Graduated in Electronics &amp; Communication Engineering (2022–2026, CGPA 7.44) from {personIdentity.alumniOf.name}, bridging computer vision, IoT, FPGA/embedded systems, full-stack web, and business execution.
          </p>
        </div>
      </div>

      {/* Dual Ventures Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Venture 1: CUSTOS */}
        <Link
          href={ventures.custos.href}
          className="group relative p-6 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/40 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-neutral-200/70 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-semibold">
                {ventures.custos.role}
              </span>
              <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                RTIH INCUBATED
              </span>
            </div>
            <h3 className="text-xl font-bold tracking-tight text-neutral-950 dark:text-white group-hover:underline underline-offset-4 decoration-neutral-400">
              {ventures.custos.name}
            </h3>
            <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 mt-1 mb-3">
              {ventures.custos.tagline}
            </p>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {ventures.custos.description}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-200/60 dark:border-neutral-800/60 flex items-center justify-between font-mono text-xs text-neutral-500 group-hover:text-neutral-950 dark:group-hover:text-white transition-colors">
            <span>Explore Architecture</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </Link>

        {/* Venture 2: Homies Digital Solutions PVT LTD */}
        <Link
          href={ventures.homies.href}
          className="group relative p-6 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/40 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-neutral-200/70 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-semibold">
                {ventures.homies.role}
              </span>
              <div className="h-6 rounded bg-white flex items-center justify-center px-1.5 py-0.5 border border-neutral-200 dark:border-neutral-700">
                <Image
                  src="/homies-logo.png"
                  alt="Homies Digital Solutions PVT LTD"
                  width={60}
                  height={20}
                  className="h-4 w-auto object-contain"
                />
              </div>
            </div>
            <h3 className="text-xl font-bold tracking-tight text-neutral-950 dark:text-white group-hover:underline underline-offset-4 decoration-neutral-400">
              {ventures.homies.name}
            </h3>
            <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 mt-1 mb-3">
              {ventures.homies.tagline}
            </p>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {ventures.homies.description}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-200/60 dark:border-neutral-800/60 flex items-center justify-between font-mono text-xs text-neutral-500 group-hover:text-neutral-950 dark:group-hover:text-white transition-colors">
            <span>Explore Agency</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </Link>
      </div>
    </section>
  );
}
