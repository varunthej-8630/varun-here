"use client";

import Link from "next/link";
import { useState } from "react";
import { custosPipeline } from "app/lib/custos-data";

export function CustosShowcase() {
  const [activeStep, setActiveStep] = useState(0);

  const coreAreas = [
    "Computer Vision",
    "Edge Intelligence",
    "Real-Time Monitoring",
    "Multi-Object Tracking",
    "Behavioral Risk Scoring",
    "Zone Perimeter Defense",
  ];

  return (
    <section id="custos" className="py-14 sm:py-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              03 / THE FLAGSHIP
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              RTIH INCUBATED · STAGE 2
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
            CUSTOS
          </h2>
          <p className="font-mono text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Security systems that don&apos;t just see — they understand.
          </p>
        </div>

        <Link
          href="/custos"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded border border-neutral-300 dark:border-neutral-700 font-mono text-xs font-semibold text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors w-fit"
        >
          EXPLORE CUSTOS CASE STUDY →
        </Link>
      </div>

      {/* Flagship Description Box */}
      <div className="p-6 sm:p-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 space-y-6">
        <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-200 leading-relaxed max-w-3xl">
          CUSTOS is a 5-stage AI-powered surveillance startup founded by Parimi Varun Thej (Varunthej) and incubated under RTIH (Research &amp; Technology Innovation Hub) — upgrading any existing CCTV setup without replacing hardware. Stage 1 (Anomaly Detection Engine) is complete with live web access via Cloudflare Tunnel, Stage 2 is in active development, and the platform has been pitched at SAP, MSME, and to NEC Corporation at T-Hub, Hyderabad.
        </p>

        {/* Core Areas Pills */}
        <div className="flex flex-wrap gap-2 pt-1">
          {coreAreas.map((area) => (
            <span
              key={area}
              className="px-2.5 py-1 rounded bg-neutral-200/60 dark:bg-neutral-800 font-mono text-[11px] text-neutral-800 dark:text-neutral-300"
            >
              {area}
            </span>
          ))}
        </div>

        {/* Interactive Architecture Pipeline */}
        <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              SYSTEM ARCHITECTURE PIPELINE
            </span>
            <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500">
              Click node to inspect
            </span>
          </div>

          {/* Pipeline Nodes Flow */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {custosPipeline.map((step, idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={step.step}
                  onClick={() => setActiveStep(idx)}
                  className={`p-2.5 rounded-lg border text-left transition-all relative ${
                    isSelected
                      ? "border-neutral-900 dark:border-neutral-100 bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 shadow-sm"
                      : "border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-neutral-950/40 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] opacity-70 mb-1">
                    <span>{step.step}</span>
                    {idx < custosPipeline.length - 1 && (
                      <span className="hidden lg:inline text-neutral-400">→</span>
                    )}
                  </div>
                  <div className="font-mono text-xs font-bold truncate">
                    {step.name}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed View of Active Step */}
          <div className="mt-4 p-4 rounded-lg border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-neutral-950 font-mono text-xs space-y-1.5">
            <div className="flex items-center justify-between text-neutral-500">
              <span>
                STAGE {custosPipeline[activeStep].step} — {custosPipeline[activeStep].role}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                {custosPipeline[activeStep].tech}
              </span>
            </div>
            <p className="font-sans text-sm text-neutral-800 dark:text-neutral-200 pt-1">
              {custosPipeline[activeStep].detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
