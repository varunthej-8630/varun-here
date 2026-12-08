import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaLinkedinIn, FaGlobe } from "react-icons/fa6";
import { TbMailFilled } from "react-icons/tb";
import { commercialWebsites, metaData, ventures } from "app/lib/config";
import { getHomiesPageSchema } from "app/lib/schema";
import { JsonLd } from "app/components/json-ld";

export const metadata: Metadata = {
  title: "Homies Digital Solutions PVT LTD",
  description:
    "Homies Digital Solutions Pvt. Ltd. is a technology company founded by Parimi Varun Thej (Varunthej), focused on digital product development, embedded systems, AI tools, and engineering solutions.",
  alternates: {
    canonical: "/homies",
  },
  openGraph: {
    title: "Homies Digital Solutions PVT LTD",
    description:
      "Homies Digital Solutions Pvt. Ltd., founded by Parimi Varun Thej (Varunthej), focuses on digital product development, embedded prototypes, and AI engineering solutions.",
    url: `${metaData.baseUrl}/homies`,
    type: "website",
    images: [`${metaData.baseUrl}/og?title=${encodeURIComponent("Homies Digital Solutions Pvt. Ltd.")}`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Homies Digital Solutions PVT LTD",
    description:
      "Technology company founded by Parimi Varun Thej (Varunthej) for digital product development and engineering solutions.",
    images: [`${metaData.baseUrl}/og?title=${encodeURIComponent("Homies Digital Solutions Pvt. Ltd.")}`],
  },
};

export default function HomiesPage() {
  const capabilities = [
    {
      title: "AI & Vision Systems",
      desc: "Custom inference pipelines, object detection models, spatial anomaly detection, and synthetic data tooling.",
    },
    {
      title: "Embedded Hardware & IoT",
      desc: "Microcontroller circuit design, sensor telemetry, wireless RF/GSM/Wi-Fi modules, and hardware firmware.",
    },
    {
      title: "Modern Web Platforms",
      desc: "Performant full-stack web applications, operator dashboards, and interactive interfaces built with Next.js & React.",
    },
    {
      title: "Rapid Prototyping & MVPs",
      desc: "Transforming napkin sketches and technical requirements into demonstrable, physical and digital working systems.",
    },
  ];

  return (
    <article className="py-6 space-y-14 sm:space-y-16">
      <JsonLd data={getHomiesPageSchema()} />
      {/* Top back navigation */}
      <div>
        <Link
          href="/"
          className="font-mono text-xs text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors flex items-center gap-1 w-fit"
        >
          <span>←</span> Back to Overview
        </Link>
      </div>

      {/* Hero with Logo */}
      <header className="space-y-6 border-b border-neutral-200/80 dark:border-neutral-800/80 pb-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs px-2.5 py-1 rounded bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-bold">
            TECH AGENCY · AI, IoT &amp; WEB
          </span>
          <span className="font-mono text-xs px-2.5 py-1 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200">
            Jan 2025 – Present
          </span>
          <span className="font-mono text-xs px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            90+ Prototypes &amp; 6+ Commercial Websites (2026)
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="shrink-0 h-16 sm:h-20 px-4 py-2.5 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-700 bg-white flex items-center justify-center shadow-md">
            <Image
              src="/homies-logo.png"
              alt="Homies Digital Solutions PVT LTD Logo"
              width={180}
              height={60}
              priority
              className="h-full w-auto object-contain"
            />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
              Homies Digital Solutions PVT LTD
            </h1>
            <p className="font-mono text-base text-neutral-600 dark:text-neutral-300 mt-1">
              {ventures.homies.tagline}
            </p>
          </div>
        </div>

        <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-3xl pt-1">
          Homies Digital Solutions PVT LTD (Homies Digital Solutions Pvt. Ltd.) is the tech agency founded by{" "}
          <Link href="/" className="underline underline-offset-4 decoration-neutral-400 hover:text-neutral-950 dark:hover:text-white">
            Parimi Varun Thej (Varun Thej / Varunthej)
          </Link>{" "}
          to turn ideas into market-ready products for students, founders, and businesses — delivering 90+ working prototypes and 6+ commercial websites in 2026 across AI, IoT, robotics, branding, and full-stack web.
        </p>

        {/* Studio quick contacts / links */}
        <div className="pt-2 flex flex-wrap items-center gap-3 font-mono text-xs">
          <a
            href={ventures.homies.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <FaGlobe className="w-3.5 h-3.5" />
            <span>homiesstudio.com</span>
          </a>
          <a
            href={ventures.homies.agencyPortal}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <FaGlobe className="w-3.5 h-3.5" />
            <span>h-om-iesstudio.vercel.app</span>
          </a>
          <a
            href={ventures.homies.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <FaLinkedinIn className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>
          <a
            href={ventures.homies.email}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <TbMailFilled className="w-3.5 h-3.5" />
            <span>{ventures.homies.emailAddress}</span>
          </a>
        </div>

        <div className="pt-2 font-mono text-xs text-neutral-600 dark:text-neutral-400">
          Position: <span className="font-bold text-neutral-950 dark:text-white">Founder &amp; Technical Lead</span>
        </div>
      </header>

      {/* Philosophy / Dual Identity */}
      <section className="space-y-4">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          01 / STUDIO PHILOSOPHY
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
          Why Homies Digital Solutions PVT LTD Exists
        </h2>
        <div className="p-6 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/30 space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
          <p>
            Building market-ready products requires scoping clearly, aligning budgets and timelines, and executing across firmware, computer vision, and full-stack web. Many students, founders, and businesses get stuck bridging technical complexity and shipping.
          </p>
          <p>
            Homies Digital Solutions PVT LTD bridges that gap. In 2026 alone, the agency delivered 90+ working prototypes and 6+ commercial websites, with me leading scoping, proposals, client communication, and delivery alongside per-project contract contributors.
          </p>

          <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-3 rounded bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
              <span className="font-bold text-neutral-900 dark:text-neutral-100 block mb-1">
                CUSTOS
              </span>
              <span className="text-neutral-500">
                My personal product &amp; startup journey in AI security intelligence.
              </span>
            </div>
            <div className="p-3 rounded bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
              <span className="font-bold text-neutral-900 dark:text-neutral-100 block mb-1">
                Homies Digital Solutions PVT LTD
              </span>
              <span className="text-neutral-500">
                Building technology and executing prototypes with other builders.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="space-y-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            02 / CORE CAPABILITIES
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white mt-1">
            What We Build
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className="p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 space-y-2"
            >
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-950 dark:text-white">
                {cap.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {cap.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Commercial Websites Delivered */}
      <section className="space-y-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            03 / DELIVERED WORK
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white mt-1">
            Selected Commercial Websites (2026)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {commercialWebsites.map((site) => (
            <a
              key={site.name}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors flex flex-col justify-between gap-3"
            >
              <div>
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-950 dark:text-white group-hover:underline underline-offset-4">
                  {site.name}
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1.5 leading-relaxed">
                  {site.subtitle}
                </p>
              </div>
              <span className="font-mono text-[11px] text-neutral-500 group-hover:text-neutral-950 dark:group-hover:text-white transition-colors">
                Visit Live Site ↗
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* How We Collaborate */}
      <section className="space-y-4">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          04 / COLLABORATION
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
          Working Together
        </h2>
        <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/40 space-y-3">
          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            Whether you are a student team preparing an ambitious hardware project, a founder validating an MVP, or an organization requiring custom embedded R&amp;D, Homies Digital Solutions PVT LTD delivers focused technical execution.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <a
              href={ventures.homies.email}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-mono text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <TbMailFilled className="w-4 h-4" />
              <span>DISCUSS A PROJECT →</span>
            </a>
            <a
              href={ventures.homies.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-neutral-300 dark:border-neutral-700 font-mono text-xs text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <FaGlobe className="w-4 h-4" />
              <span>HOMIESSTUDIO.COM</span>
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
