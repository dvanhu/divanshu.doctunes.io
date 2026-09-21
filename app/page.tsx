"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Terminal,
  Globe2,
  FileCheck,
  Shield,
  Zap,
  Volume2,
  ExternalLink,
  BookOpen,
  Film,
  Sparkles,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";
import { HERO_ROSTER, Hero } from "@/components/HeroData";
import {
  MarvelLogo,
  DcLogo,
  BatSignalIcon,
  SpiderManMaskIcon,
} from "@/components/HeroBadges";

export default function HomePage() {
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [selectedUniverse, setSelectedUniverse] = useState<"All" | "Marvel" | "DC">("All");
  const [selectedHero, setSelectedHero] = useState<Hero>(HERO_ROSTER[0]);
  const [activeTab, setActiveTab] = useState<"stark" | "wayne" | "sitemap">("stark");
  const [speakingHeroId, setSpeakingHeroId] = useState<string | null>(null);

  const copyCommand = () => {
    navigator.clipboard.writeText("npx create-doctunes-app@latest my-hero-docs");
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 2000);
  };

  const playHeroQuote = (hero: Hero) => {
    setSpeakingHeroId(hero.id);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(hero.quote);
      utterance.pitch = hero.universe === "Marvel" ? 0.95 : 0.85;
      utterance.rate = 0.95;
      utterance.onend = () => setSpeakingHeroId(null);
      utterance.onerror = () => setSpeakingHeroId(null);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setSpeakingHeroId(null), 1500);
    }
  };

  const filteredHeroes = HERO_ROSTER.filter(
    (h) => selectedUniverse === "All" || h.universe === selectedUniverse
  );

  const featuredPosters = [
    {
      id: "batman-day",
      title: "BATMAN DAY: CAPED CRUSADER",
      universe: "DC",
      badge: "DC COMICS • OFFICIAL",
      tagline: "A day for all Batman fans. The Dark Knight's legendary Gotham archives and official reading guides.",
      buttonText: "Check Out Reading Guide",
      link: "/docs/architecture",
      headerBg: "bg-slate-900 text-amber-400",
      accentBorder: "border-amber-400",
      icon: "🦇",
    },
    {
      id: "doomsday",
      title: "AVENGERS: DOOMSDAY",
      universe: "Marvel",
      badge: "MARVEL STUDIOS • 2026",
      tagline: "Robert Downey Jr. as Victor Von Doom. The Multiverse will collapse in Secret Wars.",
      buttonText: "Explore Doomsday Specs",
      link: "/docs/quickstart",
      headerBg: "bg-[#064e3b] text-emerald-300",
      accentBorder: "border-emerald-500",
      icon: "👑",
    },
    {
      id: "spiderman",
      title: "SPIDER-MAN: BRAND NEW DAY",
      universe: "Marvel",
      badge: "MARVEL STUDIOS • CINEMATIC",
      tagline: "Swinging through the multiverse. With great power comes great responsibility.",
      buttonText: "View Spider Arsenal",
      link: "/showcase",
      headerBg: "bg-[#e62429] text-white",
      accentBorder: "border-red-500",
      icon: "🕷️",
    },
    {
      id: "superman",
      title: "SUPERMAN: MAN OF TOMORROW",
      universe: "DC",
      badge: "DC STUDIOS • CANON",
      tagline: "Look up in the sky! Truth, Justice, and a Better Tomorrow across all timelines.",
      buttonText: "Kryptonian Archives",
      link: "/docs",
      headerBg: "bg-[#004f9f] text-white",
      accentBorder: "border-blue-500",
      icon: "🦸‍♂️",
    },
    {
      id: "deadpool-wolverine",
      title: "DEADPOOL & WOLVERINE",
      universe: "Marvel",
      badge: "MARVEL STUDIOS • RATED R",
      tagline: "Maximum effort across all timelines and cinematic multiverse incursions.",
      buttonText: "Danger Room Arena",
      link: "/playground",
      headerBg: "bg-[#881337] text-rose-200",
      accentBorder: "border-rose-400",
      icon: "⚔️",
    },
    {
      id: "lanterns",
      title: "LANTERNS: GREEN LANTERN CORPS",
      universe: "DC",
      badge: "DC STUDIOS • HBO MAX",
      tagline: "In brightest day, in blackest night, no evil shall escape our sight.",
      buttonText: "Corps Protocols",
      link: "/starters",
      headerBg: "bg-[#065f46] text-emerald-200",
      accentBorder: "border-teal-400",
      icon: "🟢",
    },
  ];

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
    <div className="bg-[#f8fafc] text-slate-900 min-h-screen">
      {/* 1. HERO SECTION (EXACT DC.COM & MARVEL.COM CINEMATIC CROSSOVER) */}
      <section className="relative w-full bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Main Dual Showcase Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Left Box: EXACT DC.COM BATMAN DAY BANNER */}
            <div className="relative rounded-2xl p-8 sm:p-12 bg-gradient-to-br from-[#111827] via-[#1f2937] to-[#0f172a] text-white shadow-xl flex flex-col justify-between overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-15 group-hover:opacity-25 transition-opacity">
                <BatSignalIcon className="w-56 h-56 text-amber-400" />
              </div>

              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2">
                  <DcLogo className="h-6 w-6" />
                  <span className="text-xs font-black tracking-widest text-amber-400 uppercase">
                    BATMAN DAY
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black tracking-tight uppercase leading-tight">
                  A DAY FOR ALL <br />
                  <span className="text-amber-400">BATMAN FANS</span>
                </h1>

                <p className="text-sm sm:text-base text-slate-200 font-medium max-w-md leading-relaxed">
                  Whether you&apos;re a Wednesday warrior, a fan of the films or someone new to the Caped Crusader, there&apos;s a Batman comic and documentation reading guide for you.
                </p>
              </div>

              <div className="relative z-10 pt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/docs/architecture"
                  className="px-6 py-3.5 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-black text-xs uppercase tracking-wider shadow-md hover:scale-105 transition-all flex items-center gap-2"
                >
                  <span>CHECK OUT OUR READING GUIDE</span>
                  <ArrowRight className="w-4 h-4 text-slate-950" />
                </Link>
                <Link
                  href="/docs"
                  className="px-5 py-3.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 font-bold text-xs uppercase tracking-wider transition-all"
                >
                  <span>GOTHAM ARCHIVES</span>
                </Link>
              </div>
            </div>

            {/* Right Box: EXACT MARVEL.COM MCU MOVIES BANNER */}
            <div className="relative rounded-2xl p-8 sm:p-12 bg-gradient-to-br from-[#1e1b4b] via-[#31102b] to-[#180a0a] text-white shadow-xl flex flex-col justify-between overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-15 group-hover:opacity-25 transition-opacity">
                <SpiderManMaskIcon className="w-56 h-56 text-red-500" />
              </div>

              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2">
                  <MarvelLogo className="h-6" />
                  <span className="text-xs font-black tracking-widest text-red-400 uppercase">
                    MARVEL STUDIOS • MCU
                  </span>
                </div>

                <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase leading-tight">
                  JOURNEY INTO THE <br />
                  <span className="text-red-500">MIGHTY MCU</span>
                </h2>

                <p className="text-sm sm:text-base text-slate-200 font-medium max-w-md leading-relaxed">
                  Journey into the cosmic depths of the mighty Marvel Cinematic Universe! Featuring Doctor Doom in *Avengers: Doomsday* (2026) and Stark Industries static docs.
                </p>
              </div>

              <div className="relative z-10 pt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/docs/quickstart"
                  className="px-6 py-3.5 rounded-full bg-[#e62429] hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider shadow-md hover:scale-105 transition-all flex items-center gap-2"
                >
                  <Zap className="w-4 h-4 text-amber-200 fill-amber-200" />
                  <span>EXPLORE MARVEL GUIDES</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/starters"
                  className="px-5 py-3.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 font-bold text-xs uppercase tracking-wider transition-all"
                >
                  <span>HERO SUIT SCHEMATICS</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Quick CLI Bar */}
          <div className="mt-8 p-3 rounded-xl bg-slate-100 border border-slate-200 max-w-xl mx-auto flex items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-2.5 truncate font-mono text-xs font-bold text-slate-800">
              <Terminal className="w-4 h-4 text-[#e62429] shrink-0" />
              <span className="truncate">npx create-doctunes-app@latest my-hero-docs</span>
            </div>
            <button
              onClick={copyCommand}
              className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-xs font-black text-slate-800 transition-all cursor-pointer shadow-2xs"
            >
              {copiedInstall ? "Copied! ⚡" : "Copy 📋"}
            </button>
          </div>
        </div>
      </section>

      {/* 2. FEATURED POSTER CARDS (EXACT MARVEL.COM/MOVIES & DC.COM CARDS CAROUSEL) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Film className="w-4 h-4 text-[#e62429]" />
              <span className="text-xs font-black tracking-widest text-slate-500 uppercase">
                CINEMATIC SLATE &amp; COMIC COLLECTIONS
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight uppercase">
              FEATURED MOVIES &amp; HERO MANUALS
            </h2>
          </div>

          {/* Universe Filter Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200">
            {(["All", "Marvel", "DC"] as const).map((uni) => (
              <button
                key={uni}
                onClick={() => setSelectedUniverse(uni)}
                className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase transition-all cursor-pointer ${
                  selectedUniverse === uni
                    ? uni === "Marvel"
                      ? "bg-[#e62429] text-white shadow-xs"
                      : uni === "DC"
                      ? "bg-[#004f9f] text-white shadow-xs"
                      : "bg-slate-900 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {uni === "All" ? "⚡ ALL COLLAB" : uni}
              </button>
            ))}
          </div>
        </div>

        {/* Poster Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredPosters
            .filter((p) => selectedUniverse === "All" || p.universe === selectedUniverse)
            .map((poster) => (
              <div
                key={poster.id}
                className="hero-card overflow-hidden flex flex-col justify-between border border-slate-200 group"
              >
                {/* Colored Top Header Banner (Authentic Poster Header) */}
                <div className={`p-4 ${poster.headerBg} flex items-center justify-between`}>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-black/40 text-white border border-white/20">
                    {poster.badge}
                  </span>
                  <span className="text-2xl">{poster.icon}</span>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-2 group-hover:text-blue-700 transition-colors">
                      {poster.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                      {poster.tagline}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <Link
                      href={poster.link}
                      className="w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-200 font-extrabold text-xs uppercase tracking-wider flex items-center justify-between transition-all"
                    >
                      <span>{poster.buttonText}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* 3. HERO ROSTER & ICONIC QUOTES SOUNDBOARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Hero Selection Grid */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-black tracking-widest text-[#e62429] uppercase">
                  CHARACTER VAULT &amp; SOUNDBOARD
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight">
                  MULTIVERSE HEROES &amp; FAMOUS DIALOGUES
                </h2>
              </div>
              <span className="text-xs font-bold text-slate-500">Click to Play 🎙️</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {filteredHeroes.map((hero) => {
                const isSelected = selectedHero.id === hero.id;
                const isSpeaking = speakingHeroId === hero.id;
                return (
                  <button
                    key={hero.id}
                    onClick={() => {
                      setSelectedHero(hero);
                      playHeroQuote(hero);
                    }}
                    className={`p-3 rounded-xl border transition-all text-center flex flex-col items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? "bg-white border-blue-600 shadow-md ring-2 ring-blue-500/20 scale-105"
                        : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    } ${isSpeaking ? "ring-2 ring-red-500 animate-pulse" : ""}`}
                  >
                    <span className="text-3xl">{hero.avatar}</span>
                    <span className="text-xs font-black text-slate-900 truncate max-w-full">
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
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-3xl shadow-xs">
                    {selectedHero.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-2xl font-black text-slate-900">{selectedHero.name}</h3>
                      <span className={selectedHero.badgeClass}>{selectedHero.universe}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-500">Alter Ego: {selectedHero.alterEgo}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => playHeroQuote(selectedHero)}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase flex items-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 text-amber-300" />
                    <span>Play Quote</span>
                  </button>
                  <div className="text-right hidden sm:block">
                    <span className="text-[11px] uppercase tracking-wider text-slate-500 font-extrabold">Origin Canon</span>
                    <p className="text-xs font-bold text-slate-800">{selectedHero.source}</p>
                  </div>
                </div>
              </div>

              {/* Iconic Quote Box */}
              <div className="mt-4 p-4 rounded-xl bg-amber-50/80 border-l-4 border-amber-500">
                <span className="text-xs font-black text-amber-800 block mb-1 uppercase tracking-wider">
                  💬 Iconic Dialogue:
                </span>
                <blockquote className="text-base sm:text-lg font-black text-slate-900 italic">
                  &ldquo;{selectedHero.quote}&rdquo;
                </blockquote>
              </div>

              {/* Powers & Battle Stats */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">Arsenal &amp; Powers</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedHero.powers.map((p) => (
                      <span key={p} className="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 border border-slate-200 text-slate-800">
                        ⚡ {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">Power Matrix</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="text-slate-500">Strength:</span>
                      <span className="text-red-600 font-black">{selectedHero.stats.strength}%</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="text-slate-500">Speed:</span>
                      <span className="text-amber-600 font-black">{selectedHero.stats.speed}%</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="text-slate-500">Intellect:</span>
                      <span className="text-blue-600 font-black">{selectedHero.stats.intelligence}%</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="text-slate-500">Tech:</span>
                      <span className="text-emerald-600 font-black">{selectedHero.stats.tech}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Live Tech & Static Output Box */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-md">
              {/* Tab Selector */}
              <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-200">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setActiveTab("stark")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                      activeTab === "stark"
                        ? "bg-[#e62429] text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-950"
                    }`}
                  >
                    Stark Tree 🤖
                  </button>
                  <button
                    onClick={() => setActiveTab("wayne")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                      activeTab === "wayne"
                        ? "bg-[#004f9f] text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-950"
                    }`}
                  >
                    Wayne Config 🦇
                  </button>
                  <button
                    onClick={() => setActiveTab("sitemap")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                      activeTab === "sitemap"
                        ? "bg-slate-900 text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-950"
                    }`}
                  >
                    Sitemap XML 🗺️
                  </button>
                </div>
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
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
              <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs font-bold">
                <div className="flex items-center gap-1.5 text-slate-700">
                  <Globe2 className="w-4 h-4 text-blue-600" />
                  <span>Production Host:</span>
                  <span className="font-mono text-red-600">divanshu.doctunes.io</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px]">
                  20 Pages Live
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ALL 20 MULTIVERSE PAGES DIRECTORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-slate-200">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-extrabold mb-2">
              <Shield className="w-3.5 h-3.5 text-red-600" />
              <span>Full Multiverse Sitemap Index</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight uppercase">
              ALL 20 PRE-RENDERED SUPERHERO PAGES
            </h2>
          </div>
          <a
            href="/sitemap.xml"
            target="_blank"
            className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-red-500 text-xs font-extrabold text-slate-900 flex items-center gap-2 shadow-xs hover:shadow-md transition-all"
          >
            <FileCheck className="w-4 h-4 text-emerald-600" />
            <span>View Raw sitemap.xml</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pagesCatalog.map((p, idx) => (
            <Link
              key={p.path}
              href={p.path}
              className="p-5 rounded-xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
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
                <h3 className="text-sm font-black text-slate-900 group-hover:text-blue-700 transition-colors pt-1">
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
