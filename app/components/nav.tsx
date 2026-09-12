"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeSwitch } from "./theme-switch";
import { useState } from "react";

const navItems = [
  { path: "/#work", label: "WORK" },
  { path: "/custos", label: "CUSTOS" },
  { path: "/homies", label: "HOMIES" },
  { path: "/#the-lab", label: "THE LAB" },
  { path: "/#journey", label: "JOURNEY" },
  { path: "/notes", label: "NOTES" },
  { path: "/#contact", label: "CONTACT" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full mb-12 sm:mb-16 pt-2 pb-4 border-b border-neutral-200/60 dark:border-neutral-800/60">
      <div className="w-full flex items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-2 font-mono text-sm tracking-widest font-bold uppercase text-neutral-900 dark:text-neutral-100 hover:opacity-80 transition-opacity"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-neutral-900 dark:bg-neutral-100 group-hover:scale-125 transition-transform" />
          VARUN THEJ
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map(({ path, label }) => {
            const isActive = pathname === path;
            return (
              <Link
                key={path}
                href={path}
                className={`font-mono text-xs tracking-wider transition-colors hover:text-neutral-950 dark:hover:text-white ${
                  isActive
                    ? "text-neutral-950 dark:text-white font-semibold underline underline-offset-4 decoration-neutral-400"
                    : "text-neutral-500 dark:text-neutral-400"
                }`}
              >
                {label}
              </Link>
            );
          })}
          <div className="pl-2 border-l border-neutral-200 dark:border-neutral-800">
            <ThemeSwitch />
          </div>
        </nav>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-3">
          <ThemeSwitch />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white focus:outline-none"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <nav className="md:hidden pt-4 pb-2 border-t border-neutral-100 dark:border-neutral-800/80 mt-3 grid grid-cols-2 gap-2">
          {navItems.map(({ path, label }) => (
            <Link
              key={path}
              href={path}
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 px-2 font-mono text-xs tracking-wider text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/50 rounded transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
