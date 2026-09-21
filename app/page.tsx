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
  Film,
  Volume2,
  Tv,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";
import { HERO_ROSTER, Hero } from "@/components/HeroData";
import {
  MarvelLogo,
  DcLogo,
  ArcReactorIcon,
  BatSignalIcon,
  SupermanShieldIcon,
  CapShieldIcon,
  FlashLightningIcon,
  DoomMaskIcon,
  ThorMjolnirIcon,
  SpiderManMaskIcon,
} from "@/components/HeroBadges";

export default function HomePage() {
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [selectedUniverse, setSelectedUniverse] = useState<"All" | "Marvel" | "DC" | "Cosmic">("All");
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
    (h) => selectedUniverse === "All" || h.universe === selectedUniverse || (selectedUniverse === "Cosmic" && h.id === "doctor-doom")
  );

  const featuredPosters = [
    {
      id: "doomsday",
      title: "Avengers: Doomsday",
      universe: "Marvel",
      badge: "MARVEL STUDIOS • 2026",
      tagline: "Robert Downey Jr. returns as Victor Von Doom. The Multiverse will collapse.",
      buttonText: "Explore Doomsday Specs",
      link: "/docs/quickstart",
      bgClass: "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200/80 dark:border-emerald-800/60 hover:border-emerald-400",
      accent: "text-emerald-700 dark:text-emerald-400",
      icon: "👑",
    },
    {
      id: "batman-day",
      title: "Batman Day: Caped Crusader",
      universe: "DC",
      badge: "DC COMICS • OFFICIAL",
      tagline: "A day for all Batman fans. The Dark Knight's legendary Gotham archives and reading guides.",
      buttonText: "Check Out Reading Guide",
      link: "/docs/architecture",
      bgClass: "bg-amber-50/50 dark:bg-amber-950/20 border-amber-200/80 dark:border-amber-800/60 hover:border-amber-400",
      accent: "text-amber-700 dark:text-amber-400",
      icon: "🦇",
    },
    {
      id: "spiderman",
      title: "Spider-Man: Brand New Day",
      universe: "Marvel",
      badge: "MARVEL STUDIOS • CINEMATIC",
      tagline: "Swinging through the multiverse. With great power comes great responsibility.",
      buttonText: "View Spider Arsenal",
      link: "/showcase",
      bgClass: "bg-red-50/50 dark:bg-red-950/20 border-red-200/80 dark:border-red-800/60 hover:border-red-400",
      accent: "text-red-700 dark:text-red-400",
      icon: "🕷️",
    },
    {
      id: "superman",
      title: "Superman: Man of Tomorrow",
      universe: "DC",
      badge: "DC STUDIOS • CANON",
      tagline: "Look up in the sky! Truth, Justice, and a Better Tomorrow across all timelines.",
      buttonText: "Kryptonian Archives",
      link: "/docs",
      bgClass: "bg-blue-50/50 dark:bg-blue-950/20 border-blue-200/80 dark:border-blue-800/60 hover:border-blue-400",
      accent: "text-blue-700 dark:text-blue-400",
      icon: "🦸‍♂️",
    },
    {
      id: "deadpool-wolverine",
      title: "Deadpool & Wolverine",
      universe: "Marvel",
      badge: "MARVEL STUDIOS • RATED R",
      tagline: "Maximum effort across all timelines and cinematic multiverse incursions.",
      buttonText: "Danger Room Arena",
      link: "/playground",
      bgClass: "bg-rose-50/50 dark:bg-rose-950/20 border-rose-200/80 dark:border-rose-800/60 hover:border-rose-400",
      accent: "text-rose-700 dark:text-rose-400",
      icon: "⚔️",
    },
    {
      id: "lanterns",
      title: "Lanterns: Green Lantern Corps",
      universe: "DC",
      badge: "DC STUDIOS • HBO MAX",
      tagline: "In brightest day, in blackest night, no evil shall escape our sight.",
      buttonText: "Corps Protocols",
      link: "/starters",
      bgClass: "bg-teal-50/50 dark:bg-teal-950/20 border-teal-200/80 dark:border-teal-800/60 hover:border-teal-400",
      accent: "text-teal-700 dark:text-teal-400",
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
    <div className="relative overflow-hidden transition-colors">
      {/* 1. HERO SPLIT SECTION (CLEAN BRIGHT DC.COM × MARVEL.COM COLLABORATION) */}
      <section className="relative w-full border-b border-slate-200/80 dark:border-slate-800 bg-gradient-to-b from-white via-slate-50/50 to-white dark:from-[#090d16] dark:via-slate-900/40 dark:to-[#090d16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          {/* Main Dual Crossover Header Badge */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm">
              <MarvelLogo className="h-5 sm:h-6" />
              <span className="text-slate-400 dark:text-amber-400 font-black text-xs">✕</span>
              <DcLogo className="h-5 sm:h-6" />
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <span className="text-slate-800 dark:text-white font-extrabold text-xs uppercase tracking-wider">
                Official Multiverse Collaboration
              </span>
            </div>
          </div>

          {/* Hero Banner Showcase (Split Clean Graphic) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Left Box: DC COMICS & BATMAN DAY SPOTLIGHT */}
            <div className="relative rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-amber-50/90 via-white to-slate-50 dark:from-[#181308] dark:via-[#0f1422] dark:to-black border border-amber-200/80 dark:border-amber-500/30 shadow-lg shadow-amber-500/5 dark:shadow-none flex flex-col justify-between overflow-hidden group transition-all">
              <div className="absolute top-0 right-0 p-8 opacity-5 dark:opacity-10 group-hover:opacity-10 transition-opacity">
                <BatSignalIcon className="w-64 h-64 text-amber-500" />
              </div>

              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2">
                  <DcLogo className="h-5" />
                  <span className="text-xs font-black tracking-wider text-amber-600 dark:text-amber-400 uppercase">
                    BATMAN DAY • DC UNIVERSE
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                  A Day for All <br />
                  <span className="text-amber-600 dark:text-amber-400">Batman Fans</span>
                </h1>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium max-w-md leading-relaxed">
                  Whether you&apos;re a Wednesday comic warrior, a fan of the films, or someone new to the Caped Crusader, there&apos;s a Batman comic and static doc guide for you.
                </p>
              </div>

              <div className="relative z-10 pt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/docs/architecture"
                  className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <span>Check Out Reading Guide</span>
                  <ArrowRight className="w-4 h-4 text-amber-300" />
                </Link>
                <Link
                  href="/docs"
                  className="px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-extrabold text-xs uppercase tracking-wider transition-all"
                >
                  <span>Gotham Archives</span>
                </Link>
              </div>
            </div>

            {/* Right Box: MARVEL STUDIOS & AVENGERS DOOMSDAY SPOTLIGHT */}
            <div className="relative rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-red-50/90 via-white to-slate-50 dark:from-[#180808] dark:via-[#0a1020] dark:to-black border border-red-200/80 dark:border-red-500/30 shadow-lg shadow-red-500/5 dark:shadow-none flex flex-col justify-between overflow-hidden group transition-all">
              <div className="absolute top-0 right-0 p-8 opacity-5 dark:opacity-10 group-hover:opacity-10 transition-opacity">
                <SpiderManMaskIcon className="w-64 h-64 text-red-500" />
              </div>

              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2">
                  <MarvelLogo className="h-5" />
                  <span className="text-xs font-black tracking-wider text-red-600 dark:text-red-400 uppercase">
                    MARVEL STUDIOS • MCU &amp; COMICS
                  </span>
                </div>

                <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                  Journey into the <br />
                  <span className="text-red-600 dark:text-red-500">Mighty MCU</span>
                </h2>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium max-w-md leading-relaxed">
                  Journey into the cosmic depths of the mighty Marvel Cinematic Universe! Featuring Doctor Doom in *Avengers: Doomsday* (2026) and Stark Industries static speed.
                </p>
              </div>

              <div className="relative z-10 pt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/docs/quickstart"
                  className="px-6 py-3.5 rounded-xl bg-[#e62429] hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider shadow-md shadow-red-600/20 transition-all flex items-center gap-2"
                >
                  <Zap className="w-4 h-4 text-amber-200 fill-amber-200" />
                  <span>Stream MCU Guides</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/starters"
                  className="px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-extrabold text-xs uppercase tracking-wider transition-all"
                >
                  <span>Hero Suit Schematics</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Quick CLI Bar */}
          <div className="mt-8 p-3 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 max-w-xl mx-auto flex items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-2.5 truncate font-mono text-xs font-bold text-slate-700 dark:text-amber-300">
              <Terminal className="w-4 h-4 text-red-600 shrink-0" />
              <span className="truncate">npx create-doctunes-app@latest my-hero-docs</span>
            </div>
            <button
              onClick={copyCommand}
              className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600 text-xs font-extrabold text-slate-800 dark:text-white transition-all cursor-pointer shrink-0"
            >
              {copiedInstall ? "Copied! ⚡" : "Copy 📋"}
            </button>
          </div>
        </div>
      </section>

      {/* 2. FEATURED CINEMATIC POSTERS & COMIC CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Film className="w-4 h-4 text-red-600" />
              <span className="text-xs font-black tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                Cinematic Slate &amp; Comic Collections
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Featured Movies &amp; Hero Manuals
            </h2>
          </div>

          {/* Universe Filter Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {(["All", "Marvel", "DC", "Cosmic"] as const).map((uni) => (
              <button
                key={uni}
                onClick={() => setSelectedUniverse(uni)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all cursor-pointer ${
                  selectedUniverse === uni
                    ? uni === "Marvel"
                      ? "bg-red-600 text-white shadow-xs"
                      : uni === "DC"
                      ? "bg-blue-600 text-white shadow-xs"
                      : uni === "Cosmic"
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                {uni === "All" ? "⚡ ALL COLLAB" : uni}
              </button>
            ))}
          </div>
        </div>

        {/* Poster Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredPosters
            .filter((p) => selectedUniverse === "All" || p.universe === selectedUniverse || (selectedUniverse === "Cosmic" && p.id === "doomsday"))
            .map((poster) => (
              <div
                key={poster.id}
                className={`p-6 rounded-3xl bg-white dark:bg-slate-900/90 border ${poster.bgClass} shadow-md hover:shadow-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                      {poster.badge}
                    </span>
                    <span className="text-2xl">{poster.icon}</span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
                    {poster.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                    {poster.tagline}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <Link
                    href={poster.link}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 font-extrabold text-xs uppercase tracking-wider flex items-center justify-between transition-all group"
                  >
                    <span>{poster.buttonText}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-red-600 dark:text-amber-400 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* 3. HERO ROSTER, ICONIC QUOTES & SOUNDBOARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-slate-200/80 dark:border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Hero Selection Grid */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-black tracking-wider text-red-600 uppercase">
                  Character Vault &amp; Soundboard
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                  Multiverse Heroes &amp; Famous Dialogues
                </h2>
              </div>
              <span className="text-xs font-bold text-slate-500">Click to Play Quote 🎙️</span>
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
                    className={`p-3 rounded-2xl border transition-all text-center flex flex-col items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? "bg-white dark:bg-slate-800 border-red-500 dark:border-amber-400 shadow-md scale-105"
                        : "bg-white/80 dark:bg-slate-900/70 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600"
                    } ${isSpeaking ? "ring-2 ring-red-500 animate-pulse" : ""}`}
                  >
                    <span className="text-3xl">{hero.avatar}</span>
                    <span className="text-xs font-black text-slate-900 dark:text-white truncate max-w-full">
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
            <div className={`p-6 rounded-3xl border shadow-lg transition-all ${
              selectedHero.universe === "Marvel" ? "marvel-card" : selectedHero.id === "doctor-doom" ? "doom-card" : "dc-card"
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-slate-700/60 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-3xl shadow-sm">
                    {selectedHero.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-2xl font-black text-slate-900 dark:text-white">{selectedHero.name}</h3>
                      <span className={selectedHero.badgeClass}>{selectedHero.universe}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Alter Ego: {selectedHero.alterEgo}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => playHeroQuote(selectedHero)}
                    className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs uppercase flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 text-amber-300" />
                    <span>Play Quote</span>
                  </button>
                  <div className="text-right hidden sm:block">
                    <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-amber-400 font-extrabold">Origin Canon</span>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{selectedHero.source}</p>
                  </div>
                </div>
              </div>

              {/* Iconic Quote Speech Box */}
              <div className="mt-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-amber-500/40 relative">
                <span className="text-xs font-black text-red-600 dark:text-amber-400 block mb-1">
                  💬 Iconic Dialogue:
                </span>
                <blockquote className="text-base sm:text-lg font-black text-slate-900 dark:text-white italic">
                  &ldquo;{selectedHero.quote}&rdquo;
                </blockquote>
              </div>

              {/* Powers & Battle Stats */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Arsenal &amp; Powers</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedHero.powers.map((p) => (
                      <span key={p} className="px-2.5 py-1 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-xs">
                        ⚡ {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Power Matrix</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                      <span className="text-slate-500">Strength:</span>
                      <span className="text-red-600 font-black">{selectedHero.stats.strength}%</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                      <span className="text-slate-500">Speed:</span>
                      <span className="text-amber-600 font-black">{selectedHero.stats.speed}%</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                      <span className="text-slate-500">Intellect:</span>
                      <span className="text-blue-600 font-black">{selectedHero.stats.intelligence}%</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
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
            <div className="collab-card p-5 bg-white dark:bg-slate-950/90">
              {/* Tab Selector */}
              <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setActiveTab("stark")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                      activeTab === "stark"
                        ? "bg-red-600 text-white shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-950"
                    }`}
                  >
                    Stark Tree 🤖
                  </button>
                  <button
                    onClick={() => setActiveTab("wayne")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                      activeTab === "wayne"
                        ? "bg-amber-500 text-slate-950 shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-950"
                    }`}
                  >
                    Wayne Config 🦇
                  </button>
                  <button
                    onClick={() => setActiveTab("sitemap")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                      activeTab === "sitemap"
                        ? "bg-blue-600 text-white shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-950"
                    }`}
                  >
                    Sitemap XML 🗺️
                  </button>
                </div>
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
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
              <div className="mt-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-bold">
                <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                  <Globe2 className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                  <span>Production Host:</span>
                  <span className="font-mono text-red-600 dark:text-amber-300">divanshu.doctunes.io</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 text-[10px]">
                  20 Pages Live
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ALL 20 MULTIVERSE PAGES DIRECTORY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200/80 dark:border-slate-800">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-amber-300 text-xs font-extrabold mb-2">
              <Shield className="w-3.5 h-3.5 text-red-600" />
              <span>Full Multiverse Sitemap Index</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              All 20 Pre-Rendered Superhero Pages
            </h2>
          </div>
          <a
            href="/sitemap.xml"
            target="_blank"
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-red-500 text-xs font-extrabold text-slate-900 dark:text-white flex items-center gap-2 shadow-xs hover:shadow-md transition-all"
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
              className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-red-400 dark:hover:border-amber-400 hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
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
                <h3 className="text-sm font-black text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-amber-300 transition-colors pt-1">
                  {p.title}
                </h3>
              </div>
              <p className="text-[11px] font-mono text-slate-400 dark:text-slate-500 mt-2 truncate">
                {p.path}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
