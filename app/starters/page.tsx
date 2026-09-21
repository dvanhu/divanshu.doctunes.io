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
  cloneCmd: string;
  featured?: boolean;
}

const STARTERS: StarterKit[] = [
  {
    id: "doctunes-standard",
    title: "DocTunes 100% Static Documentation Kit",
    category: "docs",
    description:
      "The complete static documentation starter kit with 20 pre-rendered pages, XML sitemap indexing, and dual light/dark themes.",
    tags: ["Next.js", "Static Export", "TypeScript", "Tailwind v4"],
    stars: 1420,
    cloneCmd: "npx create-doctunes-app@latest my-static-docs",
    featured: true,
  },
  {
    id: "ai-agent-docs",
    title: "AI Agent & LLM Knowledge Portal",
    category: "ai",
    description:
      "Documentation template for AI agents, prompt registries, markdown streaming guides, and token economics.",
    tags: ["Static Docs", "AI Prompts", "OpenAI", "Lucide"],
    stars: 980,
    cloneCmd: "npx create-doctunes-app@latest --template ai-agent",
    featured: true,
  },
  {
    id: "fastapi-rest-docs",
    title: "REST & OpenAPI Developer Hub",
    category: "microservice",
    description:
      "High-speed API documentation template bridging OpenAPI specs with interactive client SDK examples and test routes.",
    tags: ["OpenAPI", "REST", "Static Specs", "Interactive"],
    stars: 650,
    cloneCmd: "npx create-doctunes-app@latest --template api-hub",
  },
  {
    id: "multi-tenant-saas",
    title: "SaaS Product & Help Center Starter",
    category: "fullstack",
    description:
      "Clean help center with searchable FAQs, status banners, feedback collection widgets, and customer onboarding guides.",
    tags: ["Help Center", "FAQ", "Static Knowledge", "Search"],
    stars: 820,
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
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-slate-200 font-semibold">Starter Templates</span>
      </div>

      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 text-xs font-semibold">
          <Boxes className="w-3.5 h-3.5" />
          <span>Starter Boilerplates</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Production Starter Kits
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Clone pre-configured, production-ready static documentation templates tailored for APIs, AI products, and developer tools.
        </p>
      </div>

      {/* Starters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {STARTERS.map((item) => (
          <div
            key={item.id}
            className="p-8 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {item.category}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>{item.stars}</span>
                </div>
              </div>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{item.title}</h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-800 dark:text-slate-200">
                <span className="truncate pr-2">{item.cloneCmd}</span>
                <button
                  onClick={() => copyCommand(item.cloneCmd, item.id)}
                  className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors shrink-0 cursor-pointer"
                  title="Copy command"
                >
                  {copiedId === item.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between pt-1">
                <Link
                  href="/docs/quickstart"
                  className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                >
                  <span>Quickstart Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/playground"
                  className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                >
                  Test in Playground
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
