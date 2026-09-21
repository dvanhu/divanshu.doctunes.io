"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Boxes,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  Star,
  ExternalLink,
  Code2,
  Terminal,
  Zap,
  Globe,
  Cpu,
  ChevronRight,
} from "lucide-react";

interface StarterKit {
  id: string;
  title: string;
  category: "docs" | "fullstack" | "ai" | "microservice";
  description: string;
  tags: string[];
  stars: number;
  emoji: string;
  cloneCmd: string;
  featured?: boolean;
}

const STARTERS: StarterKit[] = [
  {
    id: "doctunes-standard",
    title: "ToonTunes Complete Documentation Toybox 🎪",
    category: "docs",
    description:
      "The cheerful 100% static documentation starter kit with 20 pre-rendered pages, sitemaps, and sunny dual themes.",
    tags: ["Next.js", "Static Export", "TypeScript", "Tailwind v4", "Cartoons"],
    stars: 1420,
    emoji: "🚀",
    cloneCmd: "npx create-doctunes-app@latest my-fun-docs",
    featured: true,
  },
  {
    id: "ai-agent-docs",
    title: "Pixel Panda AI & LLM Knowledge Clubhouse 🐼",
    category: "ai",
    description:
      "Playful documentation template for AI agents, prompt registries, markdown streaming, and token analytics.",
    tags: ["Static Docs", "AI Prompts", "OpenAI", "Lucide"],
    stars: 980,
    emoji: "🐼",
    cloneCmd: "npx create-doctunes-app@latest --template ai-panda",
    featured: true,
  },
  {
    id: "fastapi-rest-docs",
    title: "Rocket API & OpenAPI Developer Hub ⚡",
    category: "microservice",
    description:
      "High-speed API documentation template bridging OpenAPI schemas with interactive client SDK builders.",
    tags: ["OpenAPI", "REST", "Static Specs", "Interactive"],
    stars: 650,
    emoji: "⚡",
    cloneCmd: "npx create-doctunes-app@latest --template api-hub",
  },
  {
    id: "multi-tenant-saas",
    title: "Joyful SaaS Product & Help Center 🍭",
    category: "fullstack",
    description:
      "Cheerful customer help center with searchable FAQs, status banners, feedback collection, and onboarding cards.",
    tags: ["Help Center", "FAQ", "Static Knowledge", "Search"],
    stars: 820,
    emoji: "🍭",
    cloneCmd: "npx create-doctunes-app@latest --template help-center",
  },
];

export default function StartersPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyCommand = (cmd: string, id: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-400 mb-6">
        <Link href="/" className="hover:text-pink-600 dark:hover:text-white transition-colors">
          Home 🎪
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-amber-300 font-black">Starter Templates 📦</span>
      </div>

      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-300 text-slate-950 border-2 border-slate-900 font-black text-xs shadow-[2px_2px_0px_#0f172a]">
          <span>📦 Starter Toybox</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          Production-Ready Starter Kits! 🎈
        </h1>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
          Clone pre-configured, fun static documentation templates tailored for APIs, AI products, and SaaS developer tools.
        </p>
      </div>

      {/* Starters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {STARTERS.map((item) => (
          <div
            key={item.id}
            className="cartoon-card p-8 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-amber-200 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a]">
                  {item.category}
                </span>
                <div className="flex items-center gap-1.5 text-xs font-black text-slate-900 dark:text-white px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border-2 border-slate-900">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span>{item.stars}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-3xl">{item.emoji}</span>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">{item.title}</h2>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-amber-50 dark:bg-slate-800 text-slate-900 dark:text-slate-200 border border-slate-900"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t-2 border-slate-900 space-y-3">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-amber-50 dark:bg-slate-950 border-2 border-slate-900 font-mono text-xs font-bold text-slate-900 dark:text-slate-200">
                <span className="truncate pr-2">{item.cloneCmd}</span>
                <button
                  onClick={() => copyCommand(item.cloneCmd, item.id)}
                  className="cartoon-btn-yellow px-2.5 py-1 text-xs shrink-0 cursor-pointer"
                  title="Copy command"
                >
                  {copiedId === item.id ? "Copied! 🎉" : "Copy 📋"}
                </button>
              </div>

              <div className="flex items-center justify-between pt-1">
                <Link
                  href="/docs/quickstart"
                  className="text-xs font-black text-pink-600 dark:text-pink-400 hover:underline flex items-center gap-1"
                >
                  <span>Quickstart Guide ⚡</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/playground"
                  className="text-xs font-bold text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                >
                  Try Playground 🎮
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
