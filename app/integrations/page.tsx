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
      name: "GitHub Actions",
      category: "CI/CD",
      desc: "Automatically compile and publish static documentation on every pull request or merge to main.",
      icon: GitBranch,
    },
    {
      name: "Algolia DocSearch",
      category: "Search",
      desc: "Integrate powerful indexed full-text instant search across all your documentation pages.",
      icon: Search,
    },
    {
      name: "Cloudflare Pages & Workers",
      category: "Edge Hosting",
      desc: "Deploy static pages to Cloudflare's ultra-fast network with automatic HTTPS and cache purge.",
      icon: Cloud,
    },
    {
      name: "Vercel Platform",
      category: "Hosting",
      desc: "Zero-configuration static export deployment with preview deployments for every branch.",
      icon: Zap,
    },
    {
      name: "Sentry Performance",
      category: "Monitoring",
      desc: "Monitor client-side errors, Web Vitals, and page load performance in real time.",
      icon: Activity,
    },
    {
      name: "Google Analytics 4 & Tag Manager",
      category: "Analytics",
      desc: "Track user journeys, top-viewed documentation guides, and search queries with privacy controls.",
      icon: Shield,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-slate-200 font-semibold">Integrations</span>
      </div>

      {/* Hero */}
      <div className="mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 text-xs font-semibold">
          <Boxes className="w-3.5 h-3.5" />
          <span>Ecosystem & Extensions</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Tools & Cloud Integrations
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Connect your static documentation site with leading CI/CD pipelines, search providers, analytics, and edge CDNs.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {integrations.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.name}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    {item.category}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.name}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Static Compatible
                </span>
                <Link
                  href="/docs/deployment"
                  className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                >
                  Setup Guide <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
