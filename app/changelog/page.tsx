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
      version: "v2.5.0 — Sunshine Cartoon Theme & Sitemap XML Fix ☀️",
      date: "September 21, 2026",
      badge: "LATEST RELEASE 🎈",
      badgeColor: "bg-pink-400 text-slate-950",
      changes: [
        { type: "Theme", text: "Bright, cheerful cartoon theme with neo-brutalist tactile shadows." },
        { type: "Sitemap", text: "Fixed XML sitemap tree structure matching standard browser XML specifications." },
        { type: "Pages", text: "Upgraded all 20 static pages with joyful copy, stickers, and colorful illustrations." },
        { type: "Export", text: "100% pure static HTML compilation in out/ directory." },
      ],
    },
    {
      version: "v2.0.0 — 20 Static Pages & Dual Theme Engine 🚀",
      date: "September 20, 2026",
      badge: "STABLE",
      badgeColor: "bg-amber-300 text-slate-950",
      changes: [
        { type: "Feature", text: "Complete transition to Next.js static export (output: 'export')." },
        { type: "Theme", text: "Added persistent Light and Dark theme switcher." },
        { type: "Pages", text: "Generated 14 new dedicated sub-guides and resource pages." },
      ],
    },
    {
      version: "v1.0.0 — Initial Documentation Release 📦",
      date: "July 01, 2026",
      badge: "INITIAL",
      badgeColor: "bg-emerald-300 text-slate-950",
      changes: [
        { type: "Feature", text: "Interactive CodeBlock syntax highlighting and mobile-responsive navigation." },
      ],
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-400 mb-6">
        <Link href="/" className="hover:text-pink-600 dark:hover:text-white transition-colors">
          Home 🎪
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-amber-300 font-black">Release Changelog 🎯</span>
      </div>

      {/* Hero */}
      <div className="mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-300 text-slate-950 border-2 border-slate-900 font-black text-xs shadow-[2px_2px_0px_#0f172a]">
          <span>🎯 What's New</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          Changelog & Version History 🎈
        </h1>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-medium max-w-3xl leading-relaxed">
          Track updates, fixes, new themes, and static export features shipped to ToonTunes.
        </p>
      </div>

      {/* Timeline */}
      <div className="space-y-8">
        {releases.map((rel) => (
          <div
            key={rel.version}
            className="cartoon-card-static p-6 sm:p-8 bg-white dark:bg-slate-900 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-900 pb-4">
              <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">{rel.version}</h2>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mt-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{rel.date}</span>
                </div>
              </div>
              <span className={`text-xs font-black px-3 py-1 rounded-full border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] ${rel.badgeColor}`}>
                {rel.badge}
              </span>
            </div>

            <ul className="space-y-3 pt-2">
              {rel.changes.map((change, i) => (
                <li key={i} className="flex items-start gap-3 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-amber-200 text-slate-900 border border-slate-900 mt-0.5">
                    {change.type}
                  </span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{change.text}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
