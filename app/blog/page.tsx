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
      title: "Why 100% Static Docs Outperform Server-Rendered Hubs! 🚀",
      excerpt: "Analyzing TTFB speeds, security vulnerability matrices, and zero-server caching economics for modern developer teams.",
      date: "September 21, 2026",
      readTime: "5 min read",
      category: "Speed & Performance",
      emoji: "⚡",
      badgeColor: "bg-amber-300",
    },
    {
      id: "modern-sitemap-generation",
      title: "Mastering Next.js Static XML Sitemaps & Multilingual SEO 🗺️",
      excerpt: "How to configure standard XML sitemaps and ensure proper document tree rendering in Chrome and Edge.",
      date: "September 18, 2026",
      readTime: "7 min read",
      category: "SEO & Sitemaps",
      emoji: "🌐",
      badgeColor: "bg-pink-300",
    },
    {
      id: "cartoon-design-systems",
      title: "Designing Joyful Cartoon Neo-Brutalist Themes in Tailwind v4 🎨",
      excerpt: "How to combine cheerful pastel color palettes, tactile drop shadows, and playful mascots for high-conversion documentation.",
      date: "September 15, 2026",
      readTime: "4 min read",
      category: "Design System",
      emoji: "🎨",
      badgeColor: "bg-emerald-300",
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
        <span className="text-slate-900 dark:text-amber-300 font-black">Cartoon Blog ✍️</span>
      </div>

      {/* Hero */}
      <div className="mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-300 text-slate-950 border-2 border-slate-900 font-black text-xs shadow-[2px_2px_0px_#0f172a]">
          <span>✍️ Stories & Insights</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          ToonTunes Engineering Blog! 🎈
        </h1>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-medium max-w-3xl leading-relaxed">
          Deep dives into modern static site generation, joyful frontend design, XML sitemaps, and zero-server infrastructure.
        </p>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {posts.map((post) => (
          <article
            key={post.id}
            className="cartoon-card p-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-black px-3 py-1 rounded-full border-2 border-slate-900 text-slate-950 ${post.badgeColor} shadow-[2px_2px_0px_#0f172a]`}>
                  {post.category}
                </span>
                <span className="text-2xl">{post.emoji}</span>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                <Calendar className="w-3.5 h-3.5" />
                <span>{post.date}</span>
                <span>•</span>
                <Clock className="w-3.5 h-3.5" />
                <span>{post.readTime}</span>
              </div>

              <h2 className="text-lg font-black text-slate-900 dark:text-white hover:text-pink-600 transition-colors">
                {post.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t-2 border-slate-900 flex items-center justify-between text-xs font-black text-pink-600 dark:text-pink-400">
              <span>Read Article</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
