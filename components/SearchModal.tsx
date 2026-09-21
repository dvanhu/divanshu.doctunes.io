"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Book,
  Code2,
  Globe,
  FileText,
  ArrowRight,
  X,
  Zap,
  Layers,
  Terminal,
  Sliders,
  Cloud,
  Shield,
  HelpCircle,
  Users,
  Mail,
  Lock,
  GitCommit,
  Boxes,
  CreditCard,
} from "lucide-react";

interface SearchResult {
  title: string;
  category: string;
  url: string;
  description: string;
  icon: React.ElementType;
}

const SEARCH_ITEMS: SearchResult[] = [
  {
    title: "Home Overview",
    category: "Core",
    url: "/",
    description: "DocTunes starter kit overview, features, and 20 static pages index.",
    icon: Globe,
  },
  {
    title: "Documentation Hub",
    category: "Documentation",
    url: "/docs",
    description: "Core documentation index and guides catalog.",
    icon: Book,
  },
  {
    title: "Quickstart Guide",
    category: "Documentation",
    url: "/docs/quickstart",
    description: "Setup and build your static documentation portal in 3 minutes.",
    icon: Zap,
  },
  {
    title: "System Architecture",
    category: "Documentation",
    url: "/docs/architecture",
    description: "Static compilation model and edge asset delivery pipeline.",
    icon: Layers,
  },
  {
    title: "CLI Commands & Generators",
    category: "Documentation",
    url: "/docs/cli",
    description: "Command line tools, dev scripts, and GitHub Actions CI/CD workflows.",
    icon: Terminal,
  },
  {
    title: "Configuration Specs",
    category: "Documentation",
    url: "/docs/configuration",
    description: "Environment variables, metadata tags, and Next.js static settings.",
    icon: Sliders,
  },
  {
    title: "Multi-Cloud Deployment",
    category: "Documentation",
    url: "/docs/deployment",
    description: "Guides for GitHub Pages, Cloudflare Pages, S3, and Vercel Static.",
    icon: Cloud,
  },
  {
    title: "Security & Hardening",
    category: "Documentation",
    url: "/docs/security",
    description: "Security response headers, CSP enforcement, and zero SSR attack surface.",
    icon: Shield,
  },
  {
    title: "API Reference",
    category: "Specs",
    url: "/api-reference",
    description: "Complete REST schemas, payload structures, and response models.",
    icon: Code2,
  },
  {
    title: "Interactive Playground",
    category: "Tools",
    url: "/playground",
    description: "Simulate locale routes, proxy redirects, and inspect request headers.",
    icon: Code2,
  },
  {
    title: "Pricing Plans",
    category: "Product",
    url: "/pricing",
    description: "Transparent pricing comparison and feature breakdowns.",
    icon: CreditCard,
  },
  {
    title: "Community Showcase",
    category: "Product",
    url: "/showcase",
    description: "Real-world static portals and docs built by global developers.",
    icon: Layers,
  },
  {
    title: "Starter Boilerplates",
    category: "Product",
    url: "/starters",
    description: "Production-ready static boilerplates for APIs, AI, and SaaS.",
    icon: Boxes,
  },
  {
    title: "Engineering Blog",
    category: "Resources",
    url: "/blog",
    description: "Technical deep dives into static generation, SEO, and frontend performance.",
    icon: FileText,
  },
  {
    title: "Release Changelog",
    category: "Resources",
    url: "/changelog",
    description: "Version history, release notes, and roadmap milestones.",
    icon: GitCommit,
  },
  {
    title: "Ecosystem Integrations",
    category: "Resources",
    url: "/integrations",
    description: "Integrations for GitHub Actions, Algolia DocSearch, and Cloudflare.",
    icon: Boxes,
  },
  {
    title: "FAQ & Knowledge Base",
    category: "Resources",
    url: "/faq",
    description: "Frequently asked questions regarding static export and theme modes.",
    icon: HelpCircle,
  },
  {
    title: "About Team & Project",
    category: "Company",
    url: "/about",
    description: "Mission statement, engineering values, and open-source vision.",
    icon: Users,
  },
  {
    title: "Contact Support",
    category: "Company",
    url: "/contact",
    description: "Reach out to the core engineering team and community Discord.",
    icon: Mail,
  },
  {
    title: "Privacy Policy",
    category: "Legal",
    url: "/privacy",
    description: "GDPR compliance, cookies, and open source terms of service.",
    icon: Lock,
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
        onClose();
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
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-10">
        {/* Input Bar */}
        <div className="flex items-center px-4 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search across all 20 static pages..."
            autoFocus
            className="w-full px-4 py-4 bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              No matching pages found for "{query}".
            </div>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.url}
                  href={item.url}
                  onClick={onClose}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:scale-105 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                </Link>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
          <span>20 static pages indexed</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
