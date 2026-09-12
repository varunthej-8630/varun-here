"use client";

import { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { TbMailFilled, TbCheck, TbCopy } from "react-icons/tb";
import { metaData, socialLinks } from "app/lib/config";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(metaData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-14 sm:py-20">
      <div className="space-y-3 mb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          11 / LET&apos;S BUILD
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
          BUILD SOMETHING?
        </h2>
        <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-2xl">
          I&apos;m interested in difficult problems, ambitious ideas, and things that sit somewhere between hardware, software and the real world.
        </p>
      </div>

      <div className="p-6 sm:p-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-neutral-500 block mb-1">
              DIRECT INBOX
            </span>
            <span className="font-mono text-sm sm:text-base font-bold text-neutral-950 dark:text-white">
              {metaData.email}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-neutral-300 dark:border-neutral-700 font-mono text-xs text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              {copied ? (
                <>
                  <TbCheck className="w-4 h-4 text-emerald-500" />
                  <span>COPIED</span>
                </>
              ) : (
                <>
                  <TbCopy className="w-4 h-4" />
                  <span>COPY EMAIL</span>
                </>
              )}
            </button>

            <a
              href={socialLinks.email}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-mono text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <TbMailFilled className="w-3.5 h-3.5" />
              <span>SEND EMAIL</span>
            </a>
          </div>
        </div>

        <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-600 dark:text-neutral-400">
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-neutral-950 dark:hover:text-white transition-colors"
          >
            <FaLinkedinIn className="w-3.5 h-3.5" />
            <span>LINKEDIN</span>
          </a>
          <span>·</span>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-neutral-950 dark:hover:text-white transition-colors"
          >
            <FaGithub className="w-3.5 h-3.5" />
            <span>GITHUB</span>
          </a>
          <span>·</span>
          <span>LOCATION: GUNTUR, INDIA</span>
        </div>
      </div>
    </section>
  );
}
