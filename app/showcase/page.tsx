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
  imageBg: string;
  languages: number;
  stars: number;
}

const PROJECTS: ShowcaseItem[] = [
  {
    id: "doctunes-cloud",
    name: "DocTunes Cloud Studio",
    category: "Developer Tools",
    description: "Multi-language API reference and static developer portal running with zero runtime servers.",
    url: "https://divanshu.doctunes.io",
    imageBg: "from-indigo-600 to-violet-900",
    languages: 84,
    stars: 520,
  },
  {
    id: "neural-mesh",
    name: "NeuralMesh AI Platform",
    category: "AI & Machine Learning",
    description: "Distributed agent framework docs localized for Japanese, German, and French developer teams.",
    url: "https://example.com/neuralmesh",
    imageBg: "from-cyan-600 to-blue-900",
    languages: 62,
    stars: 840,
  },
  {
    id: "hyper-cache",
    name: "HyperCache Distributed DB",
    category: "Infrastructure",
    description: "Global memory-first caching engine documentation and static configuration guides.",
    url: "https://example.com/hypercache",
    imageBg: "from-emerald-600 to-teal-950",
    languages: 45,
    stars: 310,
  },
  {
    id: "multilipi-hub",
    name: "MultiLipi Translation Engine",
    category: "Developer Tools",
    description: "Real-time edge translation proxy documentation and language matrix sandbox.",
    url: "https://multilipi.com",
    imageBg: "from-fuchsia-600 to-pink-950",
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
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-slate-200 font-semibold">Showcase</span>
      </div>

      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 text-xs font-semibold">
          <Layers className="w-3.5 h-3.5" />
          <span>Community Projects</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Built with DocTunes Static
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Explore static documentation portals built with DocTunes across AI, infrastructure, and developer tooling.
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedCat === cat
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800"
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
            className="group rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Graphic Banner */}
              <div className={`h-40 bg-gradient-to-tr ${proj.imageBg} p-6 flex items-end justify-between relative`}>
                <div className="flex items-center gap-2 text-white text-xs font-bold px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>{proj.stars} stars</span>
                </div>
                <div className="flex items-center gap-1 text-white text-xs font-bold px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md">
                  <Globe2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{proj.languages} locales</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {proj.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{proj.name}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {proj.description}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-100 dark:border-slate-800/80 mt-4">
              <span className="text-xs font-mono text-slate-400 truncate max-w-[200px]">
                {proj.url.replace("https://", "")}
              </span>
              <a
                href={proj.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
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
