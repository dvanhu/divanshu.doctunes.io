"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Book, Code2, Globe, FileText, ArrowRight, X } from "lucide-react";

interface SearchResult {
  title: string;
  category: string;
  url: string;
  description: string;
  icon: React.ElementType;
}

const SEARCH_ITEMS: SearchResult[] = [
  {
    title: "Quick Start Guide",
    category: "Documentation",
    url: "/docs#getting-started",
    description: "Learn how to setup and deploy your documentation project in minutes.",
    icon: Book,
  },
  {
    title: "Multi-language Middleware & Sub-Proxy",
    category: "Architecture",
    url: "/docs#middleware",
    description: "Understand sub-directory path rewrites and internationalized proxying.",
    icon: Globe,
  },
  {
    title: "API Reference & Configuration",
    category: "API Reference",
    url: "/docs#api-reference",
    description: "Explore all routing options, header flags, and middleware settings.",
    icon: Code2,
  },
  {
    title: "Interactive Route Playground",
    category: "Tools",
    url: "/playground",
    description: "Simulate locale routes, proxy redirects, and inspect request headers.",
    icon: Code2,
  },
  {
    title: "Starter Kits & Templates",
    category: "Starters",
    url: "/starters",
    description: "Production-ready templates for Next.js, Vite, React, and Python.",
    icon: FileText,
  },
  {
    title: "Enterprise Pricing & Plans",
    category: "Pricing",
    url: "/pricing",
    description: "Explore developer tier, team plan, and enterprise scale SLAs.",
    icon: FileText,
  },
  {
    title: "Community Showcase",
    category: "Showcase",
    url: "/showcase",
    description: "Discover real-world applications and docs built by developers worldwide.",
    icon: Globe,
  },
];

export default function SearchModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggle
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = SEARCH_ITEMS.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 gap-3">
          <Search className="w-5 h-5 text-indigo-400 shrink-0" />
          <input
            type="text"
            placeholder="Search docs, starters, playground, API reference..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none text-base"
          />
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1.5">
          {filtered.length === 0 ? (
            <div className="text-center py-10 text-slate-500">
              No results found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={idx}
                  href={item.url}
                  onClick={onClose}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-indigo-600/10 hover:border-indigo-500/30 border border-transparent transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-800 text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-200 group-hover:text-white">
                          {item.title}
                        </span>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-t border-slate-800/80 text-[11px] text-slate-500">
          <span>Navigate with arrows or click to open</span>
          <div className="flex items-center gap-2">
            <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-slate-400">
              ESC
            </kbd>
            <span>to close</span>
          </div>
        </div>
      </div>
    </div>
  );
}
