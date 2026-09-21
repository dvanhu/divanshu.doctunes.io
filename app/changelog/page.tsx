"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Calendar,
  GitCommit,
  Tag,
  Zap,
} from "lucide-react";

export default function ChangelogPage() {
  const releases = [
    {
      version: "v2.0.0 — Pure Static & Dual-Theme Release",
      date: "September 21, 2026",
      badge: "Latest Release",
      badgeColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
      changes: [
        { type: "Feature", text: "Complete transition to 100% static export (Next.js output: 'export')." },
        { type: "Feature", text: "Added persistent Dark and Light theme switcher with zero FOUC." },
        { type: "SEO", text: "Fixed and fully populated XML sitemap indexing all 20 pages." },
        { type: "Feature", text: "Added 14 new dedicated pages across guides, API specs, and resources." },
        { type: "Improvement", text: "Zero runtime server dependency; instant multi-cloud deployment." },
      ],
    },
    {
      version: "v1.4.0 — Multilingual Architecture Support",
      date: "August 15, 2026",
      badge: "Stable",
      badgeColor: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
      changes: [
        { type: "Feature", text: "Integrated automated translation proxy routing specs." },
        { type: "Feature", text: "Added interactive localization sandbox and playground." },
        { type: "SEO", text: "Generated hreflang tags across 80+ international locales." },
      ],
    },
    {
      version: "v1.0.0 — Initial Starter Kit Release",
      date: "July 01, 2026",
      badge: "Initial",
      badgeColor: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
      changes: [
        { type: "Feature", text: "Core documentation components, CodeBlock syntax highlighting, and responsive layout." },
        { type: "Feature", text: "Tailwind CSS modern design system with glassmorphic cards." },
      ],
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-slate-200 font-semibold">Changelog</span>
      </div>

      {/* Hero */}
      <div className="mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 text-xs font-semibold">
          <GitCommit className="w-3.5 h-3.5" />
          <span>Release Notes</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Platform Changelog & Version History
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Track updates, improvements, bug fixes, and new features shipped to the DocTunes starter kit platform.
        </p>
      </div>

      {/* Timeline */}
      <div className="space-y-10">
        {releases.map((rel) => (
          <div
            key={rel.version}
            className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">{rel.version}</h2>
                <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{rel.date}</span>
                </div>
              </div>
              <span className={`text-xs px-2.5 py-0.5 rounded-full border font-semibold ${rel.badgeColor}`}>
                {rel.badge}
              </span>
            </div>

            <ul className="space-y-2.5 pt-2">
              {rel.changes.map((change, i) => (
                <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 mt-0.5">
                    {change.type}
                  </span>
                  <span>{change.text}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
