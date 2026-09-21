"use client";

import React from "react";
import Link from "next/link";
import {
  Terminal,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Zap,
  FolderPlus,
  RefreshCw,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";

export default function CliPage() {
  const commands = [
    {
      name: "npm run dev",
      desc: "Starts the local development server on port 3000 with hot reloading.",
      snippet: "npm run dev",
    },
    {
      name: "npm run build",
      desc: "Compiles all 20 pages into static HTML and builds out/ sitemap.xml.",
      snippet: "npm run build",
    },
    {
      name: "npm run lint",
      desc: "Executes ESLint across all TypeScript and React components.",
      snippet: "npm run lint",
    },
    {
      name: "npx serve out",
      desc: "Serves the static production out directory locally for verification.",
      snippet: "npx serve out -p 8080",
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
        <Link href="/docs" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
          Docs
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-slate-200 font-semibold">CLI Commands</span>
      </div>

      {/* Hero */}
      <div className="mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20 text-xs font-semibold">
          <Terminal className="w-3.5 h-3.5" />
          <span>CLI & Scripts</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Command Line Tools & Build Automation
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Everything you need to build, test, lint, and serve the DocTunes static documentation suite locally and in CI/CD pipelines.
        </p>
      </div>

      {/* Command List */}
      <div className="space-y-6 mb-12">
        {commands.map((cmd) => (
          <div
            key={cmd.name}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
                {cmd.name}
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                npm script
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">{cmd.desc}</p>
            <CodeBlock language="bash" code={cmd.snippet} />
          </div>
        ))}
      </div>

      {/* CI/CD Pipeline Section */}
      <section className="p-8 rounded-2xl bg-slate-900 text-white border border-slate-800 mb-12">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <span>GitHub Actions Static Deploy Workflow</span>
        </h2>
        <p className="text-xs text-slate-400 mb-4 leading-relaxed">
          Add this workflow to <code className="text-indigo-300">.github/workflows/deploy.yml</code> for automated static deployment to GitHub Pages or S3 on every push:
        </p>
        <CodeBlock
          language="yaml"
          code={`name: Deploy Static Documentation
on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: \${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./out`}
        />
      </section>

      {/* Navigation Footer */}
      <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/docs/architecture"
          className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white"
        >
          <span>← Back to Architecture</span>
        </Link>
        <Link
          href="/docs/configuration"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-md transition-all"
        >
          <span>Next: Configuration</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
