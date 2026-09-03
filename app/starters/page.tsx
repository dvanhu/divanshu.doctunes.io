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
    title: "DocTunes Standard Documentation Hub",
    category: "docs",
    description:
      "The complete Next.js 15 documentation starter kit with MultiLipi 80+ locale sub-proxy middleware and dark mode UI.",
    tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "MultiLipi"],
    stars: 1420,
    cloneCmd: "npx create-doctunes-app@latest my-docs-hub",
    featured: true,
  },
  {
    id: "ai-agent-docs",
    title: "AI Agent & LLM Knowledge Base",
    category: "ai",
    description:
      "Interactive portal for AI models, prompt engineering libraries, streaming markdown outputs, and token usage analytics.",
    tags: ["Next.js", "AI SDK", "OpenAI", "Lucide"],
    stars: 980,
    cloneCmd: "npx create-doctunes-app@latest --template ai-agent",
    featured: true,
  },
  {
    id: "fastapi-rest-docs",
    title: "Python FastAPI Developer Portal",
    category: "microservice",
    description:
      "High-speed API documentation template bridging OpenAPI specs with interactive client SDK builders and rate limiter tests.",
    tags: ["FastAPI", "Python", "OpenAPI", "Edge"],
    stars: 640,
    cloneCmd: "git clone https://github.com/doctunes/fastapi-starter.git",
  },
  {
    id: "saas-starter-kit",
    title: "Enterprise Multi-Tenant SaaS Kit",
    category: "fullstack",
    description:
      "Full-stack authentication, billing tier integration, team RBAC, and localized landing pages with automated edge caching.",
    tags: ["Next.js 15", "PostgreSQL", "Stripe", "Prisma"],
    stars: 2150,
    cloneCmd: "npx create-doctunes-app@latest --template fullstack-saas",
    featured: true,
  },
  {
    id: "vite-react-docs",
    title: "Vite + React 19 Single Page Docs",
    category: "docs",
    description:
      "Ultra lightweight SPA documentation kit with client-side fuzzy search, instant HMR, and zero server requirements.",
    tags: ["Vite", "React 19", "Vanilla CSS", "SPA"],
    stars: 530,
    cloneCmd: "npm create vite@latest my-vite-docs -- --template react-ts",
  },
  {
    id: "cloudflare-edge-proxy",
    title: "Cloudflare Worker Sub-Proxy",
    category: "microservice",
    description:
      "Edge worker template for routing global traffic through MultiLipi sub-proxies with custom SSL certificates and CDN caching.",
    tags: ["Cloudflare Workers", "Wrangler", "Edge", "MultiLipi"],
    stars: 410,
    cloneCmd: "npm create cloudflare@latest -- --template doctunes-worker",
  },
];

export default function StartersPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    { id: "all", name: "All Starters" },
    { id: "docs", name: "Documentation & Hubs" },
    { id: "ai", name: "AI & Knowledge Bases" },
    { id: "fullstack", name: "Fullstack SaaS" },
    { id: "microservice", name: "Microservices & Edge" },
  ];

  const filteredStarters = STARTERS.filter((s) =>
    selectedCategory === "all" ? true : s.category === selectedCategory
  );

  const handleCopy = (cmd: string, id: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/20">
          <Boxes className="w-3.5 h-3.5 text-indigo-400" />
          <span>Production Ready Boilerplates</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Starter Kits & Templates
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          Jumpstart your next documentation site, AI knowledge base, or localized web application
          with our pre-configured open-source templates.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              selectedCategory === cat.id
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                : "bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Grid of Starters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStarters.map((starter) => (
          <div
            key={starter.id}
            className="flex flex-col justify-between p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/40 transition-all hover:shadow-xl hover:shadow-indigo-500/10 group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{starter.stars}</span>
                </div>
                {starter.featured && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    Featured
                  </span>
                )}
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                {starter.title}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed">
                {starter.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {starter.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Install Box & Actions */}
            <div className="pt-6 mt-6 border-t border-slate-800/80 space-y-3">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300">
                <div className="flex items-center gap-1.5 overflow-hidden text-ellipsis whitespace-nowrap">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="truncate">{starter.cloneCmd}</span>
                </div>
                <button
                  onClick={() => handleCopy(starter.cloneCmd, starter.id)}
                  className="p-1 hover:text-white text-slate-400 rounded hover:bg-slate-800 transition-colors ml-2 shrink-0"
                  title="Copy command"
                >
                  {copiedId === starter.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <Link
                  href="/docs#getting-started"
                  className="text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1"
                >
                  <span>View Documentation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/playground"
                  className="text-slate-400 hover:text-white flex items-center gap-1"
                >
                  <span>Test Route</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
