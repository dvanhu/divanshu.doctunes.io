"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Terminal,
  Globe2,
  Cpu,
  Layers,
  CheckCircle,
  Copy,
  Check,
  ShieldCheck,
  Zap,
  BookOpen,
  ChevronRight,
  ExternalLink,
  Code2,
  FileCheck,
  Search,
  FolderTree,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";

export default function HomePage() {
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [activeTab, setActiveTab] = useState<"static" | "config" | "sitemap">("static");

  const copyCommand = () => {
    navigator.clipboard.writeText("npx create-doctunes-app@latest my-static-docs");
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 2000);
  };

  const codeSnippets = {
    static: `// 100% Pure Static Export Build Command
// npm run build

// Output directory structure in out/
📁 out/
├── 📄 index.html          (Home Page)
├── 📄 docs.html           (Docs Hub)
├── 📄 api-reference.html  (API Reference)
├── 📄 playground.html     (Interactive Playground)
├── 📄 pricing.html        (Pricing Plans)
├── 📄 sitemap.xml         (20-Page Indexed Sitemap)
└── 📁 _next/static/       (Optimized JS & CSS)`,
    config: `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",        // 100% pure static generation
  images: {
    unoptimized: true,     // Static asset delivery
  },
  trailingSlash: false,
};

export default nextConfig;`,
    sitemap: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://divanshu.doctunes.io/</loc>
    <lastmod>2026-09-21</lastmod>
    <priority>1.0</priority>
  </url>
  <!-- 20 Complete Static Pages Indexed -->
</urlset>`,
  };

  const featureCards = [
    {
      title: "100% Pure Static Output",
      desc: "Zero runtime Node.js/Python server required. Deploy straight to GitHub Pages, Cloudflare, S3, or Vercel.",
      icon: Cpu,
      color: "from-indigo-500 to-blue-500",
      href: "/docs/architecture",
    },
    {
      title: "20 Pre-Rendered Pages",
      desc: "Full comprehensive docs, API specifications, changelog, blog, FAQ, and legal policies included out of the box.",
      icon: Layers,
      color: "from-cyan-500 to-teal-500",
      href: "/docs",
    },
    {
      title: "Automated XML Sitemap",
      desc: "Pre-indexed sitemap.xml with full hreflang multilingual alternates across 80+ international locales.",
      icon: Globe2,
      color: "from-amber-500 to-orange-500",
      href: "/sitemap.xml",
    },
    {
      title: "Dual Theme Engine",
      desc: "Seamless light and dark mode with persistent user preference, tailored contrast, and zero layout shift.",
      icon: Sparkles,
      color: "from-violet-500 to-purple-500",
      href: "/docs/configuration",
    },
    {
      title: "Interactive Code Blocks",
      desc: "Built-in syntax highlighting, multi-tab switcher, one-click copy, and collapsible code snippets.",
      icon: Code2,
      color: "from-emerald-500 to-green-500",
      href: "/playground",
    },
    {
      title: "Enterprise Hardened",
      desc: "Zero SSR injection or memory leak vulnerabilities. Sub-20ms global edge delivery with strict CSP compliance.",
      icon: ShieldCheck,
      color: "from-rose-500 to-pink-500",
      href: "/docs/security",
    },
  ];

  const pagesCatalog = [
    { title: "Home Page", path: "/", cat: "Core" },
    { title: "Docs Hub", path: "/docs", cat: "Documentation" },
    { title: "Quickstart", path: "/docs/quickstart", cat: "Documentation" },
    { title: "Architecture", path: "/docs/architecture", cat: "Documentation" },
    { title: "CLI Tools", path: "/docs/cli", cat: "Documentation" },
    { title: "Configuration", path: "/docs/configuration", cat: "Documentation" },
    { title: "Deployment", path: "/docs/deployment", cat: "Documentation" },
    { title: "Security Guide", path: "/docs/security", cat: "Documentation" },
    { title: "API Reference", path: "/api-reference", cat: "Specs" },
    { title: "Playground", path: "/playground", cat: "Tools" },
    { title: "Pricing Plans", path: "/pricing", cat: "Product" },
    { title: "Showcase", path: "/showcase", cat: "Product" },
    { title: "Starter Templates", path: "/starters", cat: "Product" },
    { title: "Engineering Blog", path: "/blog", cat: "Resources" },
    { title: "Changelog", path: "/changelog", cat: "Resources" },
    { title: "Integrations", path: "/integrations", cat: "Resources" },
    { title: "FAQ & Knowledge", path: "/faq", cat: "Resources" },
    { title: "About Team", path: "/about", cat: "Company" },
    { title: "Contact Support", path: "/contact", cat: "Company" },
    { title: "Privacy Policy", path: "/privacy", cat: "Legal" },
  ];

  return (
    <div className="relative overflow-hidden transition-colors">
      {/* Background ambient glowing gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-[200px] left-1/4 w-[500px] h-[500px] bg-indigo-500/10 dark:bg-indigo-600/20 rounded-full blur-[120px]" />
        <div className="absolute -top-[150px] right-1/4 w-[450px] h-[450px] bg-cyan-500/10 dark:bg-cyan-600/15 rounded-full blur-[120px]" />
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Release Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">100% Static Verified</span>
              <span className="text-slate-400 dark:text-slate-600">•</span>
              <span>20 Indexed Pages</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              The Ultimate{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                Static Documentation
              </span>{" "}
              Platform.
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Pre-rendered at build time with 20 comprehensive pages, dual Light & Dark theme engine, complete XML sitemap indexing, and zero runtime server overhead.
            </p>

            {/* Action Bar & Quick CLI */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start">
                <Link
                  href="/docs/quickstart"
                  className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/25 transition-all active:scale-95 w-full sm:w-auto"
                >
                  <Rocket className="w-4 h-4" />
                  <span>Start with Quickstart</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/playground"
                  className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-all w-full sm:w-auto shadow-sm"
                >
                  <Code2 className="w-4 h-4 text-indigo-500" />
                  <span>Interactive Playground</span>
                </Link>
              </div>

              {/* Copy command box */}
              <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 max-w-md w-full justify-between">
                <div className="flex items-center gap-2 truncate">
                  <Terminal className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  <span className="truncate">npx create-doctunes-app@latest</span>
                </div>
                <button
                  onClick={copyCommand}
                  className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                  title="Copy command"
                >
                  {copiedInstall ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Feature Pills */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Zero Server Dependencies</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Full XML Sitemap</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Instant CDN Caching</span>
              </div>
            </div>
          </div>

          {/* Right Live Code Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xl p-2 backdrop-blur-xl">
              {/* Tab Selector */}
              <div className="flex items-center justify-between pb-2 px-2 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setActiveTab("static")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      activeTab === "static"
                        ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30"
                        : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
                    }`}
                  >
                    Build Output
                  </button>
                  <button
                    onClick={() => setActiveTab("config")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      activeTab === "config"
                        ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30"
                        : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
                    }`}
                  >
                    next.config.ts
                  </button>
                  <button
                    onClick={() => setActiveTab("sitemap")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      activeTab === "sitemap"
                        ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30"
                        : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
                    }`}
                  >
                    sitemap.xml
                  </button>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-bold text-slate-500">Static Mode</span>
                </div>
              </div>

              <div className="-my-2">
                <CodeBlock
                  code={codeSnippets[activeTab]}
                  language={activeTab === "config" ? "typescript" : "text"}
                  title={activeTab === "config" ? "next.config.ts" : activeTab === "sitemap" ? "public/sitemap.xml" : "Static Export Tree"}
                  showLineNumbers
                />
              </div>

              {/* Status Pill */}
              <div className="mt-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Globe2 className="w-4 h-4 text-cyan-500" />
                  <span className="text-slate-600 dark:text-slate-300">Production URL:</span>
                  <span className="font-mono text-indigo-600 dark:text-cyan-300 text-[11px]">
                    divanshu.doctunes.io
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                  20 Pages Pre-rendered
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200 dark:border-slate-800/80">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Engineered for Precision
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Everything Required for Modern Static Portals
          </p>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Deliver ultra-fast developer documentation with zero backend operational overhead.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureCards.map((feat) => {
            const Icon = feat.icon;
            return (
              <Link
                key={feat.title}
                href={feat.href}
                className="group p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-indigo-500/50 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${feat.color} p-0.5 shadow-md group-hover:scale-105 transition-transform`}>
                    <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[10px] flex items-center justify-center">
                      <Icon className="w-6 h-6 text-slate-900 dark:text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 20 Pages Directory Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200 dark:border-slate-800/80">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Complete Sitemap Index
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              All 20 Pre-Rendered Static Pages
            </h2>
          </div>
          <a
            href="/sitemap.xml"
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white shadow-sm"
          >
            <FileCheck className="w-4 h-4 text-emerald-500" />
            <span>View Raw sitemap.xml</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pagesCatalog.map((p, idx) => (
            <Link
              key={p.path}
              href={p.path}
              className="p-4 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-sm transition-all group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  Page #{idx + 1} • {p.cat}
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {p.title}
              </h3>
              <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1 truncate">
                {p.path}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-r from-indigo-900 via-violet-950 to-slate-950 text-white border border-indigo-800/40 shadow-2xl relative overflow-hidden text-center sm:text-left">
          <div className="relative z-10 max-w-2xl space-y-4">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Ready to deploy your static documentation?
            </h2>
            <p className="text-indigo-200 text-sm sm:text-base leading-relaxed">
              Explore our starter kits or clone the repository to ship fast, static, internationalized documentation portals.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
              <Link
                href="/starters"
                className="px-6 py-3.5 rounded-xl bg-white text-slate-950 font-bold text-sm hover:bg-slate-100 shadow-lg transition-all w-full sm:w-auto text-center"
              >
                Browse Starters
              </Link>
              <Link
                href="/docs/quickstart"
                className="px-6 py-3.5 rounded-xl bg-indigo-800/80 hover:bg-indigo-700 text-white font-semibold text-sm border border-indigo-600/50 transition-all w-full sm:w-auto text-center"
              >
                Quickstart Setup Guide
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Rocket(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 9v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}
