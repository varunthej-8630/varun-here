import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { TbMailFilled } from "react-icons/tb";
import { socialLinks } from "app/lib/config";

export function Hero() {
  return (
    <section className="relative pt-4 pb-14 sm:pb-20 border-b border-neutral-200/80 dark:border-neutral-800/80">
      {/* Top identifier tag */}


      <div className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-8 md:gap-10">
        {/* Text Content */}
        <div className="space-y-4 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            PARIMI VARUN THEJ · AI &amp; CV ENGINEER · FOUNDER · IoT &amp; EMBEDDED
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-950 dark:text-white leading-[1.12]">
            Building intelligent systems where AI meets the physical world.
          </h1>

          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed pt-2">
            I&apos;m <strong className="font-semibold text-neutral-900 dark:text-white">Parimi Varun Thej</strong> (also known as <strong className="font-semibold text-neutral-900 dark:text-white">Varun Thej</strong> or <strong className="font-semibold text-neutral-900 dark:text-white">Varunthej</strong>) — an Electronics &amp; Communication Engineer (B.Tech, 2026) building <strong className="font-semibold text-neutral-900 dark:text-white">CUSTOS</strong>, leading <strong className="font-semibold text-neutral-900 dark:text-white">Homies Digital Solutions Pvt. Ltd.</strong> (90+ prototypes &amp; 6+ commercial websites in 2026), and an <strong className="font-semibold text-neutral-900 dark:text-white">IEEE YESIST12 2026 Grand Finalist</strong>.
          </p>

          {/* Action Buttons & Socials */}
          <div className="mt-8 flex flex-wrap items-center gap-4 pt-4">
            <Link
              href="#work"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-mono text-xs font-semibold tracking-wider hover:opacity-90 transition-opacity"
            >
              EXPLORE MY WORK ↓
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded border border-neutral-300 dark:border-neutral-700 bg-transparent text-neutral-800 dark:text-neutral-200 font-mono text-xs tracking-wider hover:bg-neutral-100 dark:hover:bg-neutral-800/60 transition-colors"
            >
              LET&apos;S CONNECT
            </Link>

            <div className="flex items-center gap-3 pl-2 sm:pl-4 border-l border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 text-base">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 hover:text-neutral-950 dark:hover:text-white transition-colors"
                aria-label="GitHub Profile"
              >
                <FaGithub />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 hover:text-neutral-950 dark:hover:text-white transition-colors"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedinIn />
              </a>
              <a
                href={socialLinks.email}
                className="p-1.5 hover:text-neutral-950 dark:hover:text-white transition-colors"
                aria-label="Direct Email"
              >
                <TbMailFilled />
              </a>
            </div>
          </div>
        </div>

        {/* Founder Portrait Photo */}
        <div className="shrink-0 self-start md:self-center">
          <div className="relative group">
            <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-2xl overflow-hidden border-2 border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 shadow-md">
              <Image
                src="/profile.png"
                alt="Parimi Varun Thej (Varunthej) — Founder, Engineer & Builder"
                width={176}
                height={176}
                priority
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            {/* Status indicator */}
            <div className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 font-mono text-[9px] font-bold tracking-wider border-2 border-white dark:border-neutral-950">
              BUILDING
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
