"use client";

import React from "react";
import Link from "next/link";
import {
  Layers,
  Server,
  Globe,
  Zap,
  Shield,
  Cpu,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Database,
  FileCheck,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";

export default function ArchitecturePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/docs" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
          Docs
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-slate-200 font-semibold">Architecture</span>
      </div>

      {/* Hero */}
      <div className="mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 text-xs font-semibold">
          <Layers className="w-3.5 h-3.5" />
          <span>System Architecture</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Static Architecture & Edge Delivery Model
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Discover how the 100% static compilation model achieves zero-server runtime latency, infinite global scalability, and predictable high-security static asset delivery.
        </p>
      </div>

      {/* Architecture Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
            <Cpu className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2">Build-Time Pre-rendering</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            All 20 routes are statically evaluated into pure HTML, CSS, and JS bundles during compilation. Zero database or backend roundtrips at runtime.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-4">
            <Globe className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2">Global Edge CDN Distribution</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Static artifacts are cached across 300+ PoPs globally, delivering sub-20ms TTFB (Time to First Byte) everywhere in the world.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-violet-500/10 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-4">
            <Shield className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2">Zero Attack Surface</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Because there is no live server environment, SQL injection, server process hijacking, and runtime memory leaks are completely eliminated.
          </p>
        </div>
      </div>

      {/* Visual Diagram Representation */}
      <section className="mb-12 p-8 rounded-2xl bg-slate-900 text-white border border-slate-800 shadow-lg">
        <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <span>Static Data & Compilation Flow</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
          <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/60">
            <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">Source Code</div>
            <p className="text-sm font-semibold">20 TSX Routes</p>
            <span className="text-[11px] text-slate-400 mt-1 block">React 19 + Tailwind v4</span>
          </div>

          <div className="flex items-center justify-center">
            <ArrowRight className="w-6 h-6 text-slate-500 hidden md:block" />
            <div className="text-xs text-slate-500 md:hidden py-1">↓</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/60">
            <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">Compiler</div>
            <p className="text-sm font-semibold">Next.js Static Export</p>
            <span className="text-[11px] text-slate-400 mt-1 block">Output: 'export'</span>
          </div>

          <div className="flex items-center justify-center">
            <ArrowRight className="w-6 h-6 text-slate-500 hidden md:block" />
            <div className="text-xs text-slate-500 md:hidden py-1">↓</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/60">
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">Static Bundle</div>
            <p className="text-sm font-semibold">HTML + sitemap.xml</p>
            <span className="text-[11px] text-slate-400 mt-1 block">Fast CDN Ready</span>
          </div>
        </div>
      </section>

      {/* Code Snippet for Static Config */}
      <section className="mb-10 space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Configuration Declaration</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          The core configuration in <code className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-mono text-xs">next.config.ts</code> enforcing 100% static output:
        </p>
        <CodeBlock
          language="typescript"
          code={`import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: false,
};

export default nextConfig;`}
        />
      </section>

      {/* Navigation Footer */}
      <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/docs/quickstart"
          className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white"
        >
          <span>← Back to Quickstart</span>
        </Link>
        <Link
          href="/docs/cli"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-md transition-all"
        >
          <span>Next: CLI Tools</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
