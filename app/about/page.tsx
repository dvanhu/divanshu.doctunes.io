"use client";

import React from "react";
import Link from "next/link";
import {
  Users,
  ChevronRight,
  ArrowRight,
  Heart,
  Target,
  Sparkles,
  Zap,
  Globe,
  Shield,
} from "lucide-react";

export default function AboutPage() {
  const team = [
    {
      name: "DocTunes Core Team",
      role: "Engineering & DevRel",
      desc: "Passionate about static documentation tooling, accessibility, and high-performance frontend architecture.",
    },
    {
      name: "Open Source Community",
      role: "Contributors & Designers",
      desc: "Hundreds of developers contributing modern theme presets, multilingual translations, and integrations.",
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
        <span className="text-slate-900 dark:text-slate-200 font-semibold">About</span>
      </div>

      {/* Hero */}
      <div className="mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 text-xs font-semibold">
          <Users className="w-3.5 h-3.5" />
          <span>Our Mission</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          About DocTunes Starter Kit
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          We built DocTunes to give developers and engineering organizations the fastest, most aesthetic, 100% static documentation experience on the web.
        </p>
      </div>

      {/* Values Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Zap className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Speed First</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            By compiling to pure static HTML, our pages load instantly with perfect 100 Lighthouse performance scores.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
            <Globe className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Global Reach</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Built-in internationalized SEO tags, structured schemas, and automated multi-lingual indexing.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Heart className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Developer Joy</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Beautiful dual-theme ergonomics, reactive playgrounds, and straightforward customization.
          </p>
        </div>
      </div>
    </div>
  );
}
