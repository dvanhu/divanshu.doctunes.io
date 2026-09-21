"use client";

import React from "react";
import Link from "next/link";
import {
  Boxes,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Search,
  Activity,
  Cloud,
  Zap,
  Shield,
} from "lucide-react";

export default function IntegrationsPage() {
  const integrations = [
    {
      name: "GitHub Actions 🐙",
      category: "CI/CD",
      desc: "Automatically compile and deploy your static cartoon documentation on every commit.",
      emoji: "🚀",
    },
    {
      name: "Algolia Search 🔍",
      category: "Search",
      desc: "Integrate lightning-fast full-text search across all 20 static pages.",
      emoji: "⚡",
    },
    {
      name: "Cloudflare Pages ☁️",
      category: "Edge CDN",
      desc: "Deploy static pages to Cloudflare's ultra-fast global edge network with zero config.",
      emoji: "🌐",
    },
    {
      name: "Vercel Static 📐",
      category: "Hosting",
      desc: "Instant static deployment with live branch previews and automated SSL certificates.",
      emoji: "🎪",
    },
    {
      name: "Sentry Performance 📊",
      category: "Monitoring",
      desc: "Track client-side performance, Core Web Vitals, and errors in real-time.",
      emoji: "🧸",
    },
    {
      name: "Google Analytics 4 📈",
      category: "Analytics",
      desc: "Understand reader navigation paths and top-performing guides with privacy compliance.",
      emoji: "🎯",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-400 mb-6">
        <Link href="/" className="hover:text-pink-600 dark:hover:text-white transition-colors">
          Home 🎪
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-amber-300 font-black">Integrations 🔌</span>
      </div>

      {/* Hero */}
      <div className="mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-300 text-slate-950 border-2 border-slate-900 font-black text-xs shadow-[2px_2px_0px_#0f172a]">
          <span>🔌 Ecosystem Connections</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          Cloud Tools & Integrations! 🎈
        </h1>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-medium max-w-3xl leading-relaxed">
          Connect your static documentation site with top CI/CD pipelines, search providers, analytics, and edge CDNs.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {integrations.map((item) => (
          <div
            key={item.name}
            className="cartoon-card p-6 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-3xl">{item.emoji}</span>
                <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-amber-200 text-slate-900 border border-slate-900">
                  {item.category}
                </span>
              </div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">{item.name}</h3>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                {item.desc}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t-2 border-slate-900 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">
                ✓ Static Ready
              </span>
              <Link
                href="/docs/deployment"
                className="text-xs font-black text-pink-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
              >
                Setup Guide →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
