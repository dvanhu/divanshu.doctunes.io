"use client";

import React from "react";
import Link from "next/link";
import {
  FileText,
  ChevronRight,
  ArrowRight,
  Calendar,
  Clock,
  Sparkles,
  Tag,
} from "lucide-react";

export default function BlogPage() {
  const posts = [
    {
      id: "why-static-docs-win",
      title: "Why 100% Static Documentation Sites Outperform Server-Rendered Hubs",
      excerpt: "Analyzing TTFB, security vulnerability matrices, and CDN caching economics for enterprise documentation architecture.",
      date: "September 20, 2026",
      readTime: "5 min read",
      category: "Architecture",
      gradient: "from-indigo-600 to-violet-600",
    },
    {
      id: "modern-sitemap-generation",
      title: "Mastering Next.js Static Sitemap Generation & Multilingual SEO",
      excerpt: "How to configure XML sitemaps, hreflang alternates, and canonical tags for 80+ international locales.",
      date: "September 18, 2026",
      readTime: "7 min read",
      category: "SEO & i18n",
      gradient: "from-cyan-600 to-blue-600",
    },
    {
      id: "dark-light-mode-best-practices",
      title: "Designing Seamless Dark & Light Mode Themes in Tailwind CSS v4",
      excerpt: "Eliminating flash of incorrect theme (FOUC), leveraging CSS variables, and building accessible color contrast.",
      date: "September 15, 2026",
      readTime: "4 min read",
      category: "Design System",
      gradient: "from-emerald-600 to-teal-600",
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
        <span className="text-slate-900 dark:text-slate-200 font-semibold">Engineering Blog</span>
      </div>

      {/* Hero */}
      <div className="mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 text-xs font-semibold">
          <FileText className="w-3.5 h-3.5" />
          <span>Articles & Research</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          DocTunes Engineering & Technical Blog
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Deep dives into modern static site generation, developer ergonomics, internationalization pipelines, and frontend performance.
        </p>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {posts.map((post) => (
          <article
            key={post.id}
            className="group p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className={`h-2.5 w-16 rounded-full bg-gradient-to-r ${post.gradient}`} />
              <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {post.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime}
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {post.title}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                {post.category}
              </span>
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Read Article <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
