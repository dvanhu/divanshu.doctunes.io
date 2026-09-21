"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  HelpCircle,
  ChevronRight,
  ChevronDown,
  Search,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");

  const faqs = [
    {
      q: "What does it mean that this documentation site is 100% static?",
      a: "It means all HTML, CSS, JavaScript, and metadata files are pre-rendered at build time (using Next.js output: 'export'). No Node.js server, Python backend, or database is executed on incoming user requests, ensuring zero-server maintenance, extreme speed, and immunity to server-side exploits.",
    },
    {
      q: "How does the XML sitemap work in static mode?",
      a: "The sitemap is pre-generated in both public/sitemap.xml and app/sitemap.ts, cataloging all 20 pages with their respective canonical URLs, priority values, and last-modified timestamps so search engine crawlers can index every route seamlessly.",
    },
    {
      q: "How does the Dark and Light mode toggle persist across visits?",
      a: "The ThemeProvider stores your preferred mode ('dark' or 'light') in the browser's localStorage. It dynamically updates the HTML root class so that CSS variables and Tailwind classes apply instantly with zero flash of incorrect theme.",
    },
    {
      q: "Can I host this static website on GitHub Pages or AWS S3?",
      a: "Yes! Because the build output in out/ consists of pure HTML and static assets, it can be deployed directly to GitHub Pages, Cloudflare Pages, AWS S3 + CloudFront, Vercel Static, Netlify, or any Apache/Nginx web server.",
    },
    {
      q: "How do I add or customize pages in this documentation kit?",
      a: "Simply create new folders with page.tsx inside the app/ directory. Since it uses Next.js App Router, routes map directly to folder names. Then add your new route to public/sitemap.xml and app/sitemap.ts.",
    },
    {
      q: "Does this static site support internationalization (i18n)?",
      a: "Yes, the metadata and sitemap include hreflang links for over 80+ locales, and the client components support sub-path proxy headers for global multilingual translation architectures.",
    },
  ];

  const filteredFaqs = faqs.filter(
    (item) =>
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-slate-200 font-semibold">FAQ & Knowledge Base</span>
      </div>

      {/* Hero */}
      <div className="mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 text-xs font-semibold">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Frequently Asked Questions</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Frequently Asked Questions
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Quick answers to common questions about our 100% static architecture, theme switcher, sitemap indexing, and multi-cloud deployment.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Filter questions..."
          className="w-full pl-11 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 shadow-sm"
        />
      </div>

      {/* Accordion */}
      <div className="space-y-4 mb-16">
        {filteredFaqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm transition-all"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer"
              >
                <span className="text-sm sm:text-base">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-indigo-500" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
