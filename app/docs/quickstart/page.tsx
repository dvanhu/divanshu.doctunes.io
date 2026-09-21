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
  FolderTree,
  FileCode2,
  Rocket,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";

export default function QuickstartPage() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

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
        <span className="text-slate-900 dark:text-slate-200 font-semibold">Quickstart Guide</span>
      </div>

      {/* Hero */}
      <div className="mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
          <Zap className="w-3.5 h-3.5" />
          <span>Setup in Under 3 Minutes</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Quickstart: 100% Static Documentation Setup
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Learn how to bootstrap, customize, and build your fully static documentation platform using Next.js static export with pre-rendered pages and instant SEO sitemaps.
        </p>
      </div>

      {/* Steps Container */}
      <div className="space-y-10">
        {/* Step 1 */}
        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
              1
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Clone and Install Dependencies</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Initialize the starter template and install the core toolchain using npm or pnpm.
              </p>
            </div>
          </div>

          <div className="mt-4">
            <CodeBlock
              language="bash"
              code={`# Clone the repository
git clone https://github.com/dvanhu/documentation-starter-kit.git my-docs-hub
cd my-docs-hub

# Install packages
npm install`}
            />
          </div>
        </section>

        {/* Step 2 */}
        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
              2
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Launch the Local Development Server</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Run the development server with instant fast refresh and theme previewing.
              </p>
            </div>
          </div>

          <div className="mt-4">
            <CodeBlock
              language="bash"
              code={`npm run dev`}
            />
          </div>
          <div className="mt-4 p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center gap-3 text-xs text-slate-700 dark:text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Open <code className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-900 font-mono">http://localhost:3000</code> in your browser to view all 20 pages.</span>
          </div>
        </section>

        {/* Step 3 */}
        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
              3
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Export 100% Static HTML & Assets</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Next.js compiles all routes into pure HTML and assets in the <code className="text-indigo-600 dark:text-indigo-400 font-mono">out/</code> directory.
              </p>
            </div>
          </div>

          <div className="mt-4">
            <CodeBlock
              language="bash"
              code={`npm run build`}
            />
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
              <h3 className="font-semibold text-xs uppercase tracking-wider text-slate-500 mb-2">Build Output Structure</h3>
              <ul className="space-y-1 font-mono text-xs text-slate-700 dark:text-slate-300">
                <li>📁 out/</li>
                <li>├── 📄 index.html</li>
                <li>├── 📄 docs.html</li>
                <li>├── 📄 sitemap.xml</li>
                <li>├── 📄 robots.txt</li>
                <li>└── 📁 _next/static/</li>
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 flex flex-col justify-center">
              <h3 className="font-semibold text-xs uppercase tracking-wider text-slate-500 mb-1">Static Hosting Ready</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Deploy output to GitHub Pages, Cloudflare Pages, AWS S3, Vercel Static, or Netlify without server runtimes.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Navigation Footer */}
      <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/docs"
          className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white"
        >
          <BookOpen className="w-4 h-4" />
          <span>Documentation Hub</span>
        </Link>
        <Link
          href="/docs/architecture"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-md transition-all"
        >
          <span>Next: System Architecture</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
