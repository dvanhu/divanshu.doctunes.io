"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Terminal,
  CheckCircle2,
  Copy,
  Check,
  Zap,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";

export default function QuickstartPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-400 mb-6">
        <Link href="/" className="hover:text-pink-600 dark:hover:text-white transition-colors">
          Home 🎪
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/docs" className="hover:text-pink-600 dark:hover:text-white transition-colors">
          Docs 📚
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-amber-300">Quickstart Rocket 🚀</span>
      </div>

      {/* Hero */}
      <div className="mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-300 text-slate-900 border-2 border-slate-900 font-black text-xs shadow-[2px_2px_0px_#0f172a]">
          <Zap className="w-3.5 h-3.5" />
          <span>Launch in Under 3 Minutes ⚡</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
          Quickstart: 100% Static Documentation Setup
        </h1>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-medium leading-relaxed max-w-3xl">
          Learn how to bootstrap, customize, and export your cheerful static documentation website in three simple steps.
        </p>
      </div>

      {/* Steps */}
      <div className="space-y-8">
        {/* Step 1 */}
        <section className="cartoon-card-static p-6 sm:p-8 bg-white dark:bg-slate-900 space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-9 h-9 rounded-2xl bg-pink-400 text-slate-950 border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] flex items-center justify-center font-black text-base shrink-0">
              1
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">Clone and Install Packages 📦</h2>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-0.5">
                Download the cheerful starter repository and install dependencies using npm.
              </p>
            </div>
          </div>

          <div className="mt-2">
            <CodeBlock
              language="bash"
              code={`# Clone the repository
git clone https://github.com/dvanhu/documentation-starter-kit.git my-fun-docs
cd my-fun-docs

# Install dependencies
npm install`}
            />
          </div>
        </section>

        {/* Step 2 */}
        <section className="cartoon-card-static p-6 sm:p-8 bg-white dark:bg-slate-900 space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-9 h-9 rounded-2xl bg-amber-300 text-slate-950 border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] flex items-center justify-center font-black text-base shrink-0">
              2
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">Launch the Local Fun Server 🎮</h2>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-0.5">
                Start the development server with instant fast refresh and cartoon theme preview.
              </p>
            </div>
          </div>

          <div className="mt-2">
            <CodeBlock language="bash" code={`npm run dev`} />
          </div>
          <div className="p-3.5 rounded-2xl bg-amber-100 dark:bg-slate-800 border-2 border-slate-900 flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white shadow-[2px_2px_0px_#0f172a]">
            <span>🎈 Open <code className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-950 border border-slate-900 font-mono">http://localhost:3000</code> to view all 20 pages!</span>
          </div>
        </section>

        {/* Step 3 */}
        <section className="cartoon-card-static p-6 sm:p-8 bg-white dark:bg-slate-900 space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-9 h-9 rounded-2xl bg-emerald-300 text-slate-950 border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] flex items-center justify-center font-black text-base shrink-0">
              3
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">Export 100% Pure Static HTML 🚀</h2>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-0.5">
                Next.js compiles all routes into pure HTML, CSS, and JS in the <code className="font-mono text-pink-600 dark:text-amber-300 font-black">out/</code> directory.
              </p>
            </div>
          </div>

          <div className="mt-2">
            <CodeBlock language="bash" code={`npm run build`} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-slate-950 border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a]">
              <h3 className="font-black text-xs uppercase tracking-wider text-slate-900 dark:text-amber-400 mb-2">Build Output Structure</h3>
              <ul className="space-y-1 font-mono text-xs font-bold text-slate-800 dark:text-slate-200">
                <li>📁 out/</li>
                <li>├── 📄 index.html</li>
                <li>├── 📄 docs.html</li>
                <li>├── 📄 sitemap.xml</li>
                <li>├── 📄 sitemap-0.xml</li>
                <li>└── 📁 _next/static/</li>
              </ul>
            </div>
            <div className="p-4 rounded-2xl bg-pink-50 dark:bg-slate-950 border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] flex flex-col justify-center">
              <h3 className="font-black text-xs uppercase tracking-wider text-slate-900 dark:text-pink-400 mb-1">Ready for Multi-Cloud</h3>
              <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Deploy output to GitHub Pages, Cloudflare Pages, S3, Netlify, or Vercel with zero runtime server configuration.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Navigation Footer */}
      <div className="mt-10 pt-6 border-t-2 border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/docs"
          className="flex items-center gap-2 text-xs font-black text-slate-700 dark:text-slate-300 hover:text-pink-600"
        >
          <BookOpen className="w-4 h-4" />
          <span>Documentation Clubhouse</span>
        </Link>
        <Link
          href="/docs/architecture"
          className="cartoon-btn-pink px-4 py-2.5 text-xs flex items-center gap-1.5"
        >
          <span>Next: Architecture Blueprint 🏗️</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
