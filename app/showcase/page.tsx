"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Layers,
  Sparkles,
  ExternalLink,
  PlusCircle,
  CheckCircle2,
  X,
  Globe2,
  ArrowRight,
  Star,
  ChevronRight,
} from "lucide-react";

interface ShowcaseItem {
  id: string;
  name: string;
  category: string;
  description: string;
  url: string;
  emoji: string;
  bgColor: string;
  languages: number;
  stars: number;
}

const PROJECTS: ShowcaseItem[] = [
  {
    id: "doctunes-cloud",
    name: "DocTunes Audio Studio 🎙️",
    category: "Developer Tools",
    description: "Multi-language real-time speech and documentation portal running 100% statically.",
    url: "https://divanshu.doctunes.io",
    emoji: "🚀",
    bgColor: "bg-amber-300",
    languages: 84,
    stars: 520,
  },
  {
    id: "neural-mesh",
    name: "Pixel Panda AI 🐼",
    category: "AI & Machine Learning",
    description: "Distributed AI agent knowledge base localized for global indie developer teams.",
    url: "https://example.com/neuralmesh",
    emoji: "🐼",
    bgColor: "bg-pink-300",
    languages: 62,
    stars: 840,
  },
  {
    id: "hyper-cache",
    name: "HyperTurbo Rocket DB 🚀",
    category: "Infrastructure",
    description: "In-memory database configuration manual with playful query simulators.",
    url: "https://example.com/hypercache",
    emoji: "⚡",
    bgColor: "bg-cyan-300",
    languages: 45,
    stars: 310,
  },
  {
    id: "multilipi-hub",
    name: "Magic Translator Hub 🪄",
    category: "Developer Tools",
    description: "Real-time edge translation proxy documentation and language matrix sandbox.",
    url: "https://multilipi.com",
    emoji: "🎪",
    bgColor: "bg-purple-300",
    languages: 88,
    stars: 1200,
  },
];

export default function ShowcasePage() {
  const [selectedCat, setSelectedCat] = useState("All");

  const categories = ["All", "Developer Tools", "AI & Machine Learning", "Infrastructure"];

  const filtered =
    selectedCat === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCat);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-400 mb-6">
        <Link href="/" className="hover:text-pink-600 dark:hover:text-white transition-colors">
          Home 🎪
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-amber-300 font-black">Showcase Gallery 🎨</span>
      </div>

      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-300 text-slate-950 border-2 border-slate-900 font-black text-xs shadow-[2px_2px_0px_#0f172a]">
          <span>🎨 Community Art Gallery</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          Built with ToonTunes Static! 🎈
        </h1>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
          Take a peek at awesome documentation portals and apps built by developers worldwide.
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-4 py-2 rounded-2xl text-xs font-black border-2 border-slate-900 transition-all cursor-pointer ${
                selectedCat === cat
                  ? "bg-pink-400 text-white shadow-[3px_3px_0px_#0f172a] -translate-y-0.5"
                  : "bg-white dark:bg-slate-900 text-slate-900 dark:text-white hover:bg-amber-100 shadow-[2px_2px_0px_#0f172a]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {filtered.map((proj) => (
          <div
            key={proj.id}
            className="cartoon-card p-6 flex flex-col justify-between"
          >
            <div>
              {/* Graphic Banner */}
              <div className={`h-40 ${proj.bgColor} rounded-2xl border-2 border-slate-900 p-6 flex items-end justify-between relative shadow-[3px_3px_0px_#0f172a]`}>
                <span className="text-5xl">{proj.emoji}</span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 text-slate-950 text-xs font-black px-2.5 py-1 rounded-full bg-white border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a]">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span>{proj.stars} stars</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="pt-5 space-y-2">
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-200 text-slate-900 border border-slate-900">
                  {proj.category}
                </span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white pt-1">{proj.name}</h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                  {proj.description}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t-2 border-slate-900 dark:border-slate-800 flex items-center justify-between mt-4">
              <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 truncate max-w-[200px]">
                {proj.url.replace("https://", "")}
              </span>
              <a
                href={proj.url}
                target="_blank"
                rel="noreferrer"
                className="cartoon-btn-yellow px-3.5 py-1.5 text-xs flex items-center gap-1 font-black"
              >
                <span>Visit Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
