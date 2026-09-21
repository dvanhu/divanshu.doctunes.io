"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Book,
  Code2,
  Globe,
  Terminal,
  ShieldAlert,
  CheckCircle,
  Sparkles,
  Layers,
  Search,
  ExternalLink,
  Cpu,
  Zap,
  Copy,
  Check,
  Server,
  FileCode,
  ArrowRight,
  Shield,
  Sliders,
  Cloud,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState("getting-started");
  const [searchFilter, setSearchFilter] = useState("");

  const sections = [
    { id: "getting-started", title: "Getting Started", icon: Book },
    { id: "quickstart", title: "Quickstart Setup", icon: Zap, href: "/docs/quickstart" },
    { id: "architecture", title: "Architecture & Edge", icon: Layers, href: "/docs/architecture" },
    { id: "cli", title: "CLI & Scripts", icon: Terminal, href: "/docs/cli" },
    { id: "configuration", title: "Configuration Specs", icon: Sliders, href: "/docs/configuration" },
    { id: "deployment", title: "Multi-Cloud Deploy", icon: Cloud, href: "/docs/deployment" },
    { id: "security", title: "Security Guide", icon: Shield, href: "/docs/security" },
    { id: "api-reference", title: "API Reference", icon: Code2, href: "/api-reference" },
  ];

  const filteredSections = sections.filter((s) =>
    s.title.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 sticky top-24 space-y-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm backdrop-blur-md">
            {/* Search Input */}
            <div className="relative mb-4">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Filter topics..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-2 mb-2">
              Documentation Index
            </div>

            <nav className="space-y-1">
              {filteredSections.map((sec) => {
                const Icon = sec.icon;
                const isActive = activeSection === sec.id;

                if (sec.href) {
                  return (
                    <Link
                      key={sec.id}
                      href={sec.href}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-3.5 h-3.5 text-slate-400" />
                        <span>{sec.title}</span>
                      </div>
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                    </Link>
                  );
                }

                return (
                  <button
                    key={sec.id}
                    onClick={() => {
                      setActiveSection(sec.id);
                      const el = document.getElementById(sec.id);
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all text-left cursor-pointer ${
                      isActive
                        ? "bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/20"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-slate-400"}`} />
                    <span>{sec.title}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/40 text-xs text-indigo-900 dark:text-indigo-300 space-y-1">
                <span className="font-bold flex items-center gap-1.5 text-indigo-700 dark:text-indigo-200">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-500" /> Dedicated Guides
                </span>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  Access individual pages for architecture, deployment, and security.
                </p>
                <Link
                  href="/docs/quickstart"
                  className="inline-block mt-2 font-semibold text-[11px] text-indigo-600 dark:text-cyan-400 hover:underline"
                >
                  Go to Quickstart →
                </Link>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="lg:col-span-9 space-y-12">
          {/* Section: Getting Started */}
          <section
            id="getting-started"
            className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <Book className="w-5 h-5" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Getting Started with DocTunes
              </h1>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              DocTunes is engineered as a zero-dependency, 100% static documentation starter kit. It combines Next.js static export with Tailwind CSS v4, dynamic Light & Dark themes, and pre-indexed XML sitemaps.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/docs/quickstart"
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition-all flex items-center justify-between group"
              >
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                    Quickstart Guide
                  </h3>
                  <p className="text-xs text-slate-500">Run and compile in 3 minutes</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/docs/architecture"
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition-all flex items-center justify-between group"
              >
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                    System Architecture
                  </h3>
                  <p className="text-xs text-slate-500">Static compilation & edge delivery</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Installation</h3>
              <CodeBlock
                language="bash"
                code={`npx create-doctunes-app@latest my-static-docs
cd my-static-docs
npm install
npm run dev`}
              />
            </div>
          </section>

          {/* Section: Sub-guides Index */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-base">
                <Terminal className="w-5 h-5" />
                <span>CLI & Tooling</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Build commands, development scripts, linting, and continuous static export workflows.
              </p>
              <Link
                href="/docs/cli"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline pt-2"
              >
                View CLI Docs <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-base">
                <Sliders className="w-5 h-5" />
                <span>Configuration</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Customize metadata headers, canonical domains, trailing slashes, and theme defaults.
              </p>
              <Link
                href="/docs/configuration"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline pt-2"
              >
                View Configuration Specs <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-base">
                <Cloud className="w-5 h-5" />
                <span>Multi-Cloud Deployment</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Step-by-step guides for GitHub Pages, Cloudflare Pages, AWS S3/CloudFront, and Vercel.
              </p>
              <Link
                href="/docs/deployment"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline pt-2"
              >
                View Deployment Guide <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-base">
                <Shield className="w-5 h-5" />
                <span>Security Hardening</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                HTTP response headers, CSP enforcement, zero SSR attack surface, and data privacy.
              </p>
              <Link
                href="/docs/security"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline pt-2"
              >
                View Security Guide <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
