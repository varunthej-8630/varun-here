import type { Metadata } from "next";
import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
import { custosPipeline, custosEvolutionStages } from "app/lib/custos-data";
import { metaData } from "app/lib/config";
import { getCustosPageSchema } from "app/lib/schema";
import { JsonLd } from "app/components/json-ld";

export const metadata: Metadata = {
  title: "CUSTOS — AI Security & Surveillance Intelligence",
  description:
    "CUSTOS is an AI-powered surveillance and security intelligence initiative founded by Parimi Varun Thej (Varunthej), bringing computer vision, multi-object tracking, and behavioral risk scoring to existing camera infrastructure.",
  alternates: {
    canonical: "/custos",
  },
  openGraph: {
    title: "CUSTOS — AI Security & Surveillance Intelligence",
    description:
      "Technical case study of CUSTOS, an AI-powered surveillance and security intelligence system founded by Parimi Varun Thej (Varunthej).",
    url: `${metaData.baseUrl}/custos`,
    type: "website",
    images: [`${metaData.baseUrl}/og?title=${encodeURIComponent("CUSTOS — AI Security Intelligence")}`],
  },
  twitter: {
    card: "summary_large_image",
    title: "CUSTOS — AI Security & Surveillance Intelligence",
    description:
      "Technical case study of CUSTOS, founded by Parimi Varun Thej (Varunthej).",
    images: [`${metaData.baseUrl}/og?title=${encodeURIComponent("CUSTOS — AI Security Intelligence")}`],
  },
};

export default function CustosPage() {
  return (
    <article className="py-6 space-y-14 sm:space-y-16">
      <JsonLd data={getCustosPageSchema()} />
      {/* Top back navigation */}
      <div>
        <Link
          href="/"
          className="font-mono text-xs text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors flex items-center gap-1 w-fit"
        >
          <span>←</span> Back to Overview
        </Link>
      </div>

      {/* Hero */}
      <header className="space-y-4 border-b border-neutral-200/80 dark:border-neutral-800/80 pb-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs px-2.5 py-1 rounded bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-bold">
            RTIH INCUBATED STARTUP
          </span>
          <span className="font-mono text-xs px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            Jan 2025 – Present
          </span>
          <a
            href="https://custos-hub.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs px-2.5 py-1 rounded border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white transition-colors"
          >
            custos-hub.vercel.app ↗
          </a>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
          CUSTOS
        </h1>
        <p className="font-mono text-base sm:text-lg text-neutral-600 dark:text-neutral-300">
          Security systems that don&apos;t just see — they understand.
        </p>

        <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-3xl pt-2">
          CUSTOS is a 5-stage AI-powered surveillance platform founded and developed by{" "}
          <Link href="/" className="underline underline-offset-4 decoration-neutral-400 hover:text-neutral-950 dark:hover:text-white">
            Parimi Varun Thej (Varunthej)
          </Link>{" "}
          and incubated under RTIH (Research &amp; Technology Innovation Hub). Built to upgrade any existing CCTV setup without replacing hardware, Stage 1 (Anomaly Detection Engine) is complete with live web monitoring via Cloudflare Tunnel, and Stage 2 is currently in progress.
        </p>
      </header>

      {/* 01 — THE PROBLEM */}
      <section className="space-y-4">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          01 / THE PROBLEM
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
          The Blind Spot of Modern Surveillance
        </h2>
        <div className="p-6 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/30 space-y-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
          <p>
            Billions of CCTV cameras operate worldwide, yet the vast majority are purely retrospective: they record forensic footage used only <em>after</em> a crime or security breach occurs.
          </p>
          <p>
            Human security operators cannot continuously monitor dozens of video walls without attention fatigue setting in after 20 minutes. Upgrading physical cameras to proprietary enterprise AI hardware is cost-prohibitive for most institutions.
          </p>
          <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 border-t border-neutral-200 dark:border-neutral-800 pt-3">
            CORE CHALLENGE: How can we turn commodity video streams into intelligent, proactive monitoring systems at the edge without expensive hardware replacement?
          </p>
        </div>
      </section>

      {/* 02 — THE IDEA */}
      <section className="space-y-4">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          02 / THE IDEA
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
          The First Note &amp; Architectural Foundation
        </h2>
        <div className="p-6 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/30 space-y-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
          <p>
            CUSTOS originated from initial experiments with hardware FPGA video capture and edge microcontrollers (Smart Security Surveillance). The initial realization was clear: computer vision algorithms must decouple from the camera hardware.
          </p>
          <p>
            By capturing RTSP streams over local network infrastructure and running lightweight, quantized inference models on edge compute, we can deliver real-time intelligence directly on existing camera investments.
          </p>
        </div>
      </section>

      {/* 03 & 04 — HOW IT WORKS (Verified Architecture) */}
      <section className="space-y-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            03 &amp; 04 / VERIFIED ARCHITECTURE
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white mt-1">
            End-to-End Processing Pipeline
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {custosPipeline.map((step) => (
            <div
              key={step.step}
              className="p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 space-y-2"
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-bold text-neutral-900 dark:text-neutral-100">
                  STEP {step.step} · {step.name}
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400">
                  {step.tech}
                </span>
              </div>
              <p className="font-mono text-xs text-neutral-500">
                {step.role}
              </p>
              <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 05 to 10 — DEEP DIVE TECHNICAL CAPABILITIES */}
      <section className="space-y-6">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          05 – 10 / TECHNICAL CAPABILITIES
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
          Core Engine Modules
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Module 1: Detection */}
          <div className="p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
            <h3 className="font-mono text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
              05. Object Detection (YOLO / CV)
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Optimized YOLOv8 inference identifying pedestrians, vehicles, and anomalous objects with frame-level spatial confidence bounding boxes.
            </p>
          </div>

          {/* Module 2: Tracking */}
          <div className="p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
            <h3 className="font-mono text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
              06. Multi-Object Tracking
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Persistent entity association across frames via Kalman filter velocity prediction and centroid association, maintaining continuous track identities.
            </p>
          </div>

          {/* Module 3: Behavioral Risk */}
          <div className="p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
            <h3 className="font-mono text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
              07. Dynamic Risk Scoring
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Multi-factor risk weighting evaluating dwell duration, restricted proximity, erratic speed shifts, and crowd clustering into a normalized 0–100 threat score.
            </p>
          </div>

          {/* Module 4: Zone Monitoring */}
          <div className="p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
            <h3 className="font-mono text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
              08. Zone Perimeter Monitoring
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Configurable polygon boundaries separating green (public), yellow (monitored), and red (prohibited) perimeters with instant tripwire calculation.
            </p>
          </div>

          {/* Module 5: Alerts */}
          <div className="p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
            <h3 className="font-mono text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
              09. Real-Time Alert Engine
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Sub-second event triggering with automatic video frame cropping, metadata payload packaging, and asynchronous dispatch to operator endpoints.
            </p>
          </div>

          {/* Module 6: Live Dashboard */}
          <div className="p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
            <h3 className="font-mono text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
              10. Live Operator Dashboard
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Low-latency control dashboard rendering live video feeds, real-time bounding overlays, threat level indicators, and event audit history.
            </p>
          </div>
        </div>
      </section>

      {/* 11 — EVOLUTION (Development History) */}
      <section className="space-y-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            11 / DEVELOPMENT HISTORY
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white mt-1">
            System Evolution
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
            CUSTOS has evolved through structured development phases rather than isolated products.
          </p>
        </div>

        <div className="space-y-4">
          {custosEvolutionStages.map((stage) => (
            <div
              key={stage.stage}
              className="p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="font-bold text-neutral-900 dark:text-neutral-100">
                  {stage.stage} — {stage.title}
                </span>
                <span className="text-neutral-500 text-[11px]">
                  {stage.focus}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {stage.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {stage.deliverables.map((d) => (
                  <span
                    key={d}
                    className="font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                  >
                    ✓ {d}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 12 — VALIDATION & MILESTONES */}
      <section className="space-y-4">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          12 / VALIDATION &amp; MILESTONES
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
          Recognition &amp; Ecosystem Engagement
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/30">
            <span className="font-mono text-[10px] text-neutral-500 block mb-1">
              INTERNATIONAL GRAND FINALE · TEAM IC26P03311
            </span>
            <h4 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-1">
              IEEE YESIST12 2026 (Indonesia)
            </h4>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Selected among 2,000+ global entries (after KL University prelims, Apr 2026) under Innovation Challenge (UN SDG 11) to represent India at BSI Convention Centre, Jakarta (2–3 Oct 2026, Hybrid).
            </p>
          </div>

          <div className="p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/30">
            <span className="font-mono text-[10px] text-neutral-500 block mb-1">
              SHORTLISTED IDEA PRESENTATION · CO-PI
            </span>
            <h4 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-1">
              C-DAC Bangalore ISC02
            </h4>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Shortlisted (Nov–Dec 2025) with PI Dr. N V R Vikram G for Edge-AI Human Activity Recognition (YOLOv8-Pose + ST-GCN + Markov Engine) achieving &lt; 200 ms MQTT alerts on &lt; 15W edge gateways.
            </p>
          </div>

          <div className="p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/30">
            <span className="font-mono text-[10px] text-neutral-500 block mb-1">
              INCUBATION &amp; STARTUP PITCHES
            </span>
            <h4 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-1">
              RTIH · T-Hub · SAP &amp; MSME
            </h4>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Incubated under RTIH (Research &amp; Technology Innovation Hub); pitched CUSTOS at SAP and MSME innovation programs and met NEC Corporation at T-Hub, Hyderabad.
            </p>
          </div>
        </div>
      </section>

      {/* 13 — STILL BUILDING */}
      <section className="space-y-4">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          13 / CURRENT STATUS
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
          Still Building.
        </h2>
        <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/40 space-y-3">
          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            Stage 1 (Anomaly Detection Engine) is complete in Python with YOLO detection, tracking, behavioural risk scoring, custom zones, and live web access via Cloudflare Tunnel. Currently building Stage 2 (stabilized tracking, smart alert cooldown filtering, and Guard Mode), while advancing the full 5-stage roadmap: Detection → Tracking → Advanced AI → Eldercare → Core Hub.
          </p>
          <div className="flex items-center gap-2 font-mono text-xs text-neutral-600 dark:text-neutral-400 pt-2 border-t border-neutral-200 dark:border-neutral-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Next Target: Stage 2 Guard Mode &amp; INT8 TensorRT edge deployment.</span>
          </div>
        </div>
      </section>

      {/* 14 — GITHUB REPOSITORIES */}
      <section className="space-y-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-neutral-950 dark:text-white">
              Explore CUSTOS Repositories
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
              Review codebases, stage commits, and computer vision implementation details.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://custos-hub.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-neutral-300 dark:border-neutral-700 font-mono text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors w-fit"
            >
              <span>CUSTOS-HUB.VERCEL.APP ↗</span>
            </a>
            <a
              href="https://github.com/varunthej-8630/CUSTOS---2.8-v-"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-mono text-xs font-semibold hover:opacity-90 transition-opacity w-fit"
            >
              <FaGithub className="w-4 h-4" />
              <span>VIEW ON GITHUB →</span>
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
