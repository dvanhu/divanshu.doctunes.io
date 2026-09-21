"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Code2,
  ChevronRight,
  Server,
  Zap,
  Globe,
  Copy,
  Check,
  Search,
  Key,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";

export default function ApiReferencePage() {
  const [activeTab, setActiveTab] = useState("endpoints");

  const endpoints = [
    {
      method: "GET",
      path: "/api/v1/locales",
      desc: "Retrieves list of supported language codes and their directionality.",
      response: `{
  "status": "success",
  "count": 82,
  "locales": [
    { "code": "en", "name": "English", "dir": "ltr" },
    { "code": "fr", "name": "Français", "dir": "ltr" },
    { "code": "hi", "name": "हिन्दी", "dir": "ltr" },
    { "code": "de", "name": "Deutsch", "dir": "ltr" }
  ]
}`,
    },
    {
      method: "POST",
      path: "/api/v1/translate",
      desc: "Static proxy payload structure for serverless translation gateways.",
      response: `{
  "target_locale": "fr",
  "source_url": "https://divanshu.doctunes.io/docs",
  "translated_url": "https://fr.divanshu.doctunes.io/docs",
  "cached": true
}`,
    },
    {
      method: "GET",
      path: "/sitemap.xml",
      desc: "Returns the static XML sitemap with all 20 indexed pages.",
      response: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://divanshu.doctunes.io/</loc>
    <lastmod>2026-09-21</lastmod>
    <priority>1.0</priority>
  </url>
  <!-- 20 pages total -->
</urlset>`,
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
        <span className="text-slate-900 dark:text-slate-200 font-semibold">API Reference</span>
      </div>

      {/* Hero */}
      <div className="mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 text-xs font-semibold">
          <Code2 className="w-3.5 h-3.5" />
          <span>API Specification</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          DocTunes API & Data Schemas
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Comprehensive schema references, request/response models, and static schema endpoints for DocTunes integration.
        </p>
      </div>

      {/* Endpoints List */}
      <div className="space-y-8 mb-12">
        {endpoints.map((ep) => (
          <div
            key={ep.path}
            className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className={`px-2.5 py-1 rounded-md text-xs font-bold font-mono ${
                    ep.method === "GET"
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                      : "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20"
                  }`}
                >
                  {ep.method}
                </span>
                <span className="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  {ep.path}
                </span>
              </div>
              <span className="text-xs text-slate-500">application/json</span>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300">{ep.desc}</p>

            <div className="pt-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Example Response Payload</h3>
              <CodeBlock language="json" code={ep.response} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
