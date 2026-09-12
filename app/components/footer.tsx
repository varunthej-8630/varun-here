"use client";

import React from "react";
import { FaGithub, FaLinkedinIn, FaRss } from "react-icons/fa6";
import { TbMailFilled } from "react-icons/tb";
import { metaData, socialLinks } from "app/lib/config";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="w-full mt-24 pt-8 pb-12 border-t border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400">
      <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="font-mono font-semibold tracking-wider text-neutral-900 dark:text-neutral-100 uppercase">
            {metaData.name}
          </p>
          <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">
            FOUNDER · ENGINEER · BUILDER &nbsp;·&nbsp;{" "}
            <span className="font-mono text-neutral-800 dark:text-neutral-200">
              STILL BUILDING.
            </span>
          </p>
        </div>

        <div className="flex items-center gap-4 text-base">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
          <a
            href={socialLinks.email}
            className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            aria-label="Email"
          >
            <TbMailFilled />
          </a>
          <a
            href="/rss.xml"
            target="_self"
            className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            aria-label="RSS Feed"
          >
            <FaRss />
          </a>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between text-[11px] text-neutral-400 dark:text-neutral-500 border-t border-neutral-100 dark:border-neutral-800/60 pt-4">
        <p>© {YEAR} Parimi Varun Thej. Guntur, India.</p>
        <p className="font-mono">Built with Nextfolio · Next.js · React</p>
      </div>
    </footer>
  );
}
