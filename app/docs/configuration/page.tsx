"use client";

import React from "react";
import Link from "next/link";
import {
  Sliders,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  FileCode,
  Globe,
  Settings,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";

export default function ConfigurationPage() {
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
        <span className="text-slate-900 dark:text-slate-200 font-semibold">Configuration</span>
      </div>

      {/* Hero */}
      <div className="mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 text-xs font-semibold">
          <Settings className="w-3.5 h-3.5" />
          <span>System Settings</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Configuration & Environment Variables
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Customize site metadata, sitemap canonical URLs, dark/light theme tokens, and static generation rules.
        </p>
      </div>

      {/* Configuration Tables */}
      <div className="space-y-10">
        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Next.js Config Options</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Key fields located in <code className="text-indigo-600 dark:text-indigo-400 font-mono">next.config.ts</code>:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
              <thead className="border-b border-slate-200 dark:border-slate-800 font-bold text-slate-900 dark:text-white">
                <tr>
                  <th className="py-2.5 pr-4">Property</th>
                  <th className="py-2.5 pr-4">Type</th>
                  <th className="py-2.5 pr-4">Default</th>
                  <th className="py-2.5">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-mono">
                <tr>
                  <td className="py-2.5 pr-4 text-indigo-600 dark:text-indigo-400">output</td>
                  <td className="py-2.5 pr-4 font-sans text-slate-500">string</td>
                  <td className="py-2.5 pr-4">"export"</td>
                  <td className="py-2.5 font-sans">Enables pure static HTML generation in <code className="font-mono">out/</code>.</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-indigo-600 dark:text-indigo-400">images.unoptimized</td>
                  <td className="py-2.5 pr-4 font-sans text-slate-500">boolean</td>
                  <td className="py-2.5 pr-4">true</td>
                  <td className="py-2.5 font-sans">Ensures image tags do not require a Node.js image optimization server.</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-indigo-600 dark:text-indigo-400">trailingSlash</td>
                  <td className="py-2.5 pr-4 font-sans text-slate-500">boolean</td>
                  <td className="py-2.5 pr-4">false</td>
                  <td className="py-2.5 font-sans">Controls whether URLs append trailing slashes on export.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Site Metadata & Canonical URL</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Set your target production domain in <code className="text-indigo-600 dark:text-indigo-400 font-mono">app/layout.tsx</code> and <code className="text-indigo-600 dark:text-indigo-400 font-mono">app/sitemap.ts</code>:
          </p>
          <CodeBlock
            language="typescript"
            code={`export const metadata: Metadata = {
  metadataBase: new URL("https://divanshu.doctunes.io"),
  title: {
    default: "DocTunes Starter Kit",
    template: "%s | DocTunes Starter Kit",
  },
  description: "Modern 100% static documentation platform",
};`}
          />
        </section>
      </div>

      {/* Navigation Footer */}
      <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/docs/cli"
          className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white"
        >
          <span>← Back to CLI Tools</span>
        </Link>
        <Link
          href="/docs/deployment"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-md transition-all"
        >
          <span>Next: Deployment Guide</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
