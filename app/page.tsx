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
  Flame,
  Shield,
  Star,
  Swords,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";
import { HERO_ROSTER, Hero } from "@/components/HeroData";
import {
  ArcReactorIcon,
  BatSignalIcon,
  SupermanShieldIcon,
  CapShieldIcon,
  FlashLightningIcon,
  DoomMaskIcon,
  ThorMjolnirIcon,
} from "@/components/HeroBadges";

export default function HomePage() {
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [selectedHero, setSelectedHero] = useState<Hero>(HERO_ROSTER[0]);
  const [activeTab, setActiveTab] = useState<"stark" | "wayne" | "sitemap">("stark");

  const copyCommand = () => {
    navigator.clipboard.writeText("npx create-doctunes-app@latest my-hero-docs");
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 2000);
  };

  const codeSnippets = {
    stark: `// ⚡ STARK INDUSTRIES QUANTUM STATIC COMPILER
// Target: Mark 85 Multi-Cloud Architecture
// Output: 100% Pre-rendered Pure HTML

📁 out/
├── 📄 index.html          (Avengers & Justice League Hub)
├── 📄 docs.html           (Stark Tech & Batcomputer Manuals)
├── 📄 api-reference.html  (J.A.R.V.I.S. & Cyborg Schemas)
├── 📄 playground.html     (Danger Room & Speed Force Arena)
├── 📄 pricing.html        (S.H.I.E.L.D. Cadet to Cosmic Titan)
├── 📄 sitemap.xml         (20-Page Multiverse Indexed Map)
└── 📁 _next/static/       (Vibranium-Powered Client Assets)`,
    wayne: `// 🦇 WAYNE ENTERPRISES SECURE STATIC CONFIGURATION
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",      // 🛡️ 100% Pure Static Output
  images: {
    unoptimized: true,   // ⚡ Edge Asset Caching
  },
  trailingSlash: false,
};

export default nextConfig;`,
    sitemap: `<?xml version="1.0" encoding="UTF-8"?>
<!-- 🗺️ Standard XML Document Tree for All 20 Multiverse Pages -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://divanshu.doctunes.io/</loc>
    <lastmod>2026-09-21</lastmod>
    <priority>1.0</priority>
  </url>
  <!-- 20 Pre-Rendered Superhero Pages -->
</urlset>`,
  };

  const pagesCatalog = [
    { title: "Multiverse Central Command", path: "/", universe: "All", cat: "Core" },
    { title: "Hero Academy Clubhouse", path: "/docs", universe: "Marvel", cat: "Docs" },
    { title: "Suit Up: 3-Min Assembly", path: "/docs/quickstart", universe: "Marvel", cat: "Docs" },
    { title: "Batcomputer Architecture", path: "/docs/architecture", universe: "DC", cat: "Docs" },
    { title: "Mjolnir CLI Generators", path: "/docs/cli", universe: "Marvel", cat: "Docs" },
    { title: "Infinity Stone Config", path: "/docs/configuration", universe: "Marvel", cat: "Docs" },
    { title: "Helicarrier & Watchtower Deploy", path: "/docs/deployment", universe: "DC", cat: "Docs" },
    { title: "Wakandan Vibranium Security", path: "/docs/security", universe: "Marvel", cat: "Docs" },
    { title: "J.A.R.V.I.S. & Cyborg Schemas", path: "/api-reference", universe: "Both", cat: "Specs" },
    { title: "Danger Room Battle Arena", path: "/playground", universe: "Both", cat: "Tools" },
    { title: "Hero Membership Tiers", path: "/pricing", universe: "Both", cat: "Product" },
    { title: "Hall of Heroes & Armor Gallery", path: "/showcase", universe: "Both", cat: "Product" },
    { title: "Hero Suit Schematics", path: "/starters", universe: "Both", cat: "Product" },
    { title: "Daily Bugle & Gotham Gazette", path: "/blog", universe: "Both", cat: "Stories" },
    { title: "Multiverse Timeline Events", path: "/changelog", universe: "Both", cat: "Updates" },
    { title: "S.H.I.E.L.D. Integrations", path: "/integrations", universe: "Marvel", cat: "Extensions" },
    { title: "Oracle Knowledge Base", path: "/faq", universe: "DC", cat: "Help" },
    { title: "The Hero Initiative Manifesto", path: "/about", universe: "Both", cat: "Team" },
    { title: "Bat-Signal & Comms Hotline", path: "/contact", universe: "DC", cat: "Support" },
    { title: "Sokovia Accords & Privacy Code", path: "/privacy", universe: "Both", cat: "Legal" },
  ];

  return (
    <div className="relative overflow-hidden transition-colors">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-16 sm:pb-24">
        {/* Multiverse Banner Header */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/50 text-amber-300 font-extrabold text-xs shadow-lg shadow-amber-500/10">
            <span className="marvel-badge">MARVEL</span>
            <span className="text-white font-black">✕</span>
            <span className="dc-badge">DC</span>
            <span className="text-slate-400">•</span>
            <span>OFFICIAL MULTIVERSE COLLABORATION</span>
            <span className="text-slate-400">•</span>
            <span className="text-emerald-400 font-black">AVENGERS: DOOMSDAY 2026</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.05]">
            The Ultimate{" "}
            <span className="bg-gradient-to-r from-red-500 via-amber-400 to-blue-500 bg-clip-text text-transparent">
              Superhero Static Docs
            </span>{" "}
            Platform.
          </h1>

          <p className="text-base sm:text-xl text-slate-300 font-medium max-w-3xl mx-auto leading-relaxed">
            Engineered with Stark Tech and Wayne Enterprises precision. 20 pre-rendered static pages, legendary superhero dialogues, and zero server downtime.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/docs/quickstart"
              className="px-6 py-4 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-black text-sm shadow-xl shadow-red-600/30 hover:scale-105 transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Zap className="w-4 h-4 text-amber-200 fill-amber-200" />
              <span>Suit Up with Quickstart 🚀</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/playground"
              className="px-6 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-white border border-slate-700 hover:border-amber-400 font-extrabold text-sm shadow-lg transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Swords className="w-4 h-4 text-amber-400" />
              <span>Danger Room Battle Arena ⚡</span>
            </Link>
          </div>

          {/* CLI Box */}
          <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-700 max-w-lg mx-auto flex items-center justify-between gap-3 shadow-xl">
            <div className="flex items-center gap-2.5 truncate font-mono text-xs font-bold text-amber-300">
              <Terminal className="w-4 h-4 text-red-500 shrink-0" />
              <span className="truncate">npx create-doctunes-app@latest my-hero-docs</span>
            </div>
            <button
              onClick={copyCommand}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-white transition-all cursor-pointer shrink-0"
            >
              {copiedInstall ? "Copied! ⚡" : "Copy 📋"}
            </button>
          </div>
        </div>
      </section>

      {/* Featured Avengers: Doomsday & Dark Knight Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Hero Selection Grid */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                <Flame className="w-5 h-5 text-red-500" />
                <span>Multiverse Hero Roster & Quotes</span>
              </h2>
              <span className="text-xs font-bold text-slate-400">Click a Hero to Inspect</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {HERO_ROSTER.map((hero) => {
                const isSelected = selectedHero.id === hero.id;
                return (
                  <button
                    key={hero.id}
                    onClick={() => setSelectedHero(hero)}
                    className={`p-3 rounded-2xl border transition-all text-center flex flex-col items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? "bg-slate-800 border-amber-400 shadow-lg shadow-amber-500/20 scale-105"
                        : "bg-slate-900/70 border-slate-800 hover:border-slate-600 hover:bg-slate-800/60"
                    }`}
                  >
                    <span className="text-3xl">{hero.avatar}</span>
                    <span className="text-xs font-extrabold text-white truncate max-w-full">
                      {hero.name}
                    </span>
                    <span
                      className={
                        hero.universe === "Marvel"
                          ? "marvel-badge text-[9px] px-1 py-0.2"
                          : hero.universe === "DC"
                          ? "dc-badge text-[9px] px-1 py-0.2"
                          : "doom-badge text-[9px] px-1 py-0.2"
                      }
                    >
                      {hero.universe}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Hero Showcase Card */}
            <div className={`p-6 rounded-3xl border shadow-2xl transition-all ${
              selectedHero.universe === "Marvel" ? "marvel-card" : selectedHero.id === "doctor-doom" ? "doom-card" : "dc-card"
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-700/60 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center text-3xl shadow-lg">
                    {selectedHero.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-2xl font-black text-white">{selectedHero.name}</h3>
                      <span className={selectedHero.badgeClass}>{selectedHero.universe}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-400">Alter Ego: {selectedHero.alterEgo}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[11px] uppercase tracking-wider text-amber-400 font-extrabold">Origin Canon</span>
                  <p className="text-xs font-bold text-slate-300">{selectedHero.source}</p>
                </div>
              </div>

              {/* Iconic Quote Speech Box */}
              <div className="mt-4 p-4 rounded-2xl bg-slate-950/80 border border-amber-500/40 relative">
                <span className="text-xs font-extrabold text-amber-400 block mb-1">
                  💬 Iconic Dialogue:
                </span>
                <blockquote className="text-base sm:text-lg font-black text-white italic">
                  &ldquo;{selectedHero.quote}&rdquo;
                </blockquote>
              </div>

              {/* Powers & Battle Stats */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Arsenal & Powers</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedHero.powers.map((p) => (
                      <span key={p} className="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-900 border border-slate-700 text-slate-200">
                        ⚡ {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Power Matrix</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                      <span className="text-slate-400">Strength:</span>
                      <span className="text-red-400">{selectedHero.stats.strength}%</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                      <span className="text-slate-400">Speed:</span>
                      <span className="text-amber-400">{selectedHero.stats.speed}%</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                      <span className="text-slate-400">Intellect:</span>
                      <span className="text-blue-400">{selectedHero.stats.intelligence}%</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800">
                      <span className="text-slate-400">Tech:</span>
                      <span className="text-emerald-400">{selectedHero.stats.tech}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Live Tech & Static Output Box */}
          <div className="lg:col-span-5 space-y-4">
            <div className="collab-card p-5 bg-slate-950/90">
              {/* Tab Selector */}
              <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-800">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setActiveTab("stark")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                      activeTab === "stark"
                        ? "bg-red-600 text-white shadow-md shadow-red-600/30"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Stark Tree 🤖
                  </button>
                  <button
                    onClick={() => setActiveTab("wayne")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                      activeTab === "wayne"
                        ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Wayne Config 🦇
                  </button>
                  <button
                    onClick={() => setActiveTab("sitemap")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                      activeTab === "sitemap"
                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Sitemap XML 🗺️
                  </button>
                </div>
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  100% STATIC
                </span>
              </div>

              <div className="-my-2">
                <CodeBlock
                  code={codeSnippets[activeTab]}
                  language={activeTab === "wayne" ? "typescript" : "text"}
                  title={activeTab === "wayne" ? "next.config.ts" : activeTab === "sitemap" ? "public/sitemap.xml" : "Stark Output Tree"}
                  showLineNumbers
                />
              </div>

              {/* Status Bar */}
              <div className="mt-3 p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs font-bold">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Globe2 className="w-4 h-4 text-cyan-400" />
                  <span>Production Host:</span>
                  <span className="font-mono text-amber-300">divanshu.doctunes.io</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px]">
                  20 Pages Live
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 20 Multiverse Pages Directory Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-amber-500/30 text-amber-300 text-xs font-extrabold mb-2">
              <Shield className="w-3.5 h-3.5" />
              <span>Full Multiverse Sitemap Index</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              All 20 Pre-Rendered Superhero Pages
            </h2>
          </div>
          <a
            href="/sitemap.xml"
            target="_blank"
            className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400 text-xs font-extrabold text-white flex items-center gap-2 shadow-lg transition-all"
          >
            <FileCheck className="w-4 h-4 text-emerald-400" />
            <span>View Raw sitemap.xml</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pagesCatalog.map((p, idx) => (
            <Link
              key={p.path}
              href={p.path}
              className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-400 hover:bg-slate-800/80 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    Page #{idx + 1} • {p.cat}
                  </span>
                  <span
                    className={
                      p.universe === "Marvel"
                        ? "marvel-badge text-[9px] px-1.5 py-0.2"
                        : p.universe === "DC"
                        ? "dc-badge text-[9px] px-1.5 py-0.2"
                        : "doom-badge text-[9px] px-1.5 py-0.2"
                    }
                  >
                    {p.universe}
                  </span>
                </div>
                <h3 className="text-sm font-black text-white group-hover:text-amber-300 transition-colors pt-1">
                  {p.title}
                </h3>
              </div>
              <p className="text-[11px] font-mono text-slate-400 mt-2 truncate">
                {p.path}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
