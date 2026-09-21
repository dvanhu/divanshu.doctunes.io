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
    { id: "getting-started", title: "Hero Assembly Manual 📖", icon: Book },
    { id: "quickstart", title: "Suit Up: 3-Min Quickstart ⚡", icon: Zap, href: "/docs/quickstart" },
    { id: "architecture", title: "Batcomputer Architecture 🦇", icon: Layers, href: "/docs/architecture" },
    { id: "cli", title: "Mjolnir CLI Generators 🔨", icon: Terminal, href: "/docs/cli" },
    { id: "configuration", title: "Infinity Stone Config 💎", icon: Sliders, href: "/docs/configuration" },
    { id: "deployment", title: "Helicarrier Multi-Cloud ☁️", icon: Cloud, href: "/docs/deployment" },
    { id: "security", title: "Wakandan Security Shield 🛡️", icon: Shield, href: "/docs/security" },
    { id: "api-reference", title: "J.A.R.V.I.S. API Specs 🤖", icon: Code2, href: "/api-reference" },
  ];

  const filteredSections = sections.filter((s) =>
    s.title.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 sticky top-24 space-y-4">
          <div className="collab-card p-4 bg-slate-950/90 border border-slate-800">
            {/* Search Input */}
            <div className="relative mb-4">
              <Search className="w-4 h-4 text-amber-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Search Hero Manuals..."
                className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 font-bold focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400 px-2 mb-2 flex items-center justify-between">
              <span>Multiverse Tech Index</span>
              <span className="marvel-badge text-[8px] py-0.2 px-1">MARVEL × DC</span>
            </div>

            <nav className="space-y-1.5">
              {filteredSections.map((sec) => {
                const isActive = activeSection === sec.id;

                if (sec.href) {
                  return (
                    <Link
                      key={sec.id}
                      href={sec.href}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-white hover:border-amber-500 hover:bg-slate-800 transition-all"
                    >
                      <span>{sec.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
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
                    className={`w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-all text-left cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-red-600 to-amber-600 text-white border-amber-400 shadow-md shadow-red-600/20"
                        : "bg-slate-900/60 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white"
                    }`}
                  >
                    <span>{sec.title}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 pt-4 border-t border-slate-800">
              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-red-950/60 to-slate-900 border border-red-500/30 text-xs text-slate-300 space-y-1">
                <span className="font-extrabold flex items-center gap-1.5 text-amber-300">
                  ⚡ Stark Tech Assembly
                </span>
                <p className="text-[11px] text-slate-400">
                  &ldquo;Sometimes you gotta run before you can walk.&rdquo; — Tony Stark
                </p>
                <Link
                  href="/docs/quickstart"
                  className="inline-block mt-2 font-bold text-[11px] text-red-400 hover:underline"
                >
                  Suit Up with Quickstart →
                </Link>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="lg:col-span-9 space-y-10">
          {/* Section: Getting Started */}
          <section
            id="getting-started"
            className="collab-card p-6 sm:p-8 bg-slate-950/90 border border-slate-800 space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center text-3xl shadow-lg">
                🤖
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white">
                  Hero Academy & Assembly Manual
                </h1>
                <p className="text-xs font-bold text-amber-400 mt-0.5">
                  100% Static Marvel & DC Multiverse Architecture
                </p>
              </div>
            </div>

            <p className="text-sm font-medium text-slate-300 leading-relaxed">
              Welcome to the official Multiverse Documentation Platform. Built on pure static Next.js export, pre-rendered with zero runtime servers, full XML sitemaps, and equipped with Stark Tech & Wayne Enterprises tools.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/docs/quickstart"
                className="marvel-card p-5 rounded-2xl flex items-center justify-between"
              >
                <div>
                  <h3 className="font-extrabold text-sm text-white">
                    Suit Up Quickstart 🚀
                  </h3>
                  <p className="text-xs text-slate-400">Run and export in under 3 minutes</p>
                </div>
                <ArrowRight className="w-4 h-4 text-red-400" />
              </Link>

              <Link
                href="/docs/architecture"
                className="dc-card p-5 rounded-2xl flex items-center justify-between"
              >
                <div>
                  <h3 className="font-extrabold text-sm text-white">
                    Batcomputer Architecture 🦇
                  </h3>
                  <p className="text-xs text-slate-400">Quantum static edge delivery</p>
                </div>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </Link>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-base font-extrabold text-white">Bootstrap Command ⚡</h3>
              <CodeBlock
                language="bash"
                code={`npx create-doctunes-app@latest my-hero-docs
cd my-hero-docs
npm install
npm run dev`}
              />
            </div>
          </section>

          {/* Sub-guides Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="marvel-card p-6 rounded-2xl space-y-3">
              <div className="flex items-center gap-2 text-white font-extrabold text-base">
                <span className="text-2xl">🔨</span>
                <span>Mjolnir CLI Generators</span>
              </div>
              <p className="text-xs font-medium text-slate-400 leading-relaxed">
                Thor&apos;s hammer build scripts, local serving tools, and automated GitHub Actions CI/CD workflows.
              </p>
              <Link
                href="/docs/cli"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-400 hover:underline pt-1"
              >
                Inspect CLI Tools →
              </Link>
            </div>

            <div className="dc-card p-6 rounded-2xl space-y-3">
              <div className="flex items-center gap-2 text-white font-extrabold text-base">
                <span className="text-2xl">💎</span>
                <span>Infinity Stone Config</span>
              </div>
              <p className="text-xs font-medium text-slate-400 leading-relaxed">
                Tune your canonical domain, metadata schemas, and 100% static export parameters.
              </p>
              <Link
                href="/docs/configuration"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-400 hover:underline pt-1"
              >
                Inspect Configuration →
              </Link>
            </div>

            <div className="dc-card p-6 rounded-2xl space-y-3">
              <div className="flex items-center gap-2 text-white font-extrabold text-base">
                <span className="text-2xl">☁️</span>
                <span>Helicarrier & Watchtower Deploy</span>
              </div>
              <p className="text-xs font-medium text-slate-400 leading-relaxed">
                Deploy static bundles directly to GitHub Pages, Cloudflare Pages, S3, or Vercel.
              </p>
              <Link
                href="/docs/deployment"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-400 hover:underline pt-1"
              >
                Inspect Deployment →
              </Link>
            </div>

            <div className="doom-card p-6 rounded-2xl space-y-3">
              <div className="flex items-center gap-2 text-white font-extrabold text-base">
                <span className="text-2xl">🛡️</span>
                <span>Wakandan Vibranium Security</span>
              </div>
              <p className="text-xs font-medium text-slate-400 leading-relaxed">
                HTTP security headers, Content Security Policy, and zero SSR attack exposure.
              </p>
              <Link
                href="/docs/security"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-400 hover:underline pt-1"
              >
                Inspect Security Protocol →
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
