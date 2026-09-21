"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  ChevronRight,
  ArrowRight,
  Lock,
  CheckCircle2,
  FileText,
  AlertTriangle,
  Key,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";

export default function SecurityPage() {
  const securityItems = [
    {
      title: "Content Security Policy (CSP)",
      desc: "Static sites easily enforce strict CSP headers since all assets are deterministic.",
      status: "Recommended",
    },
    {
      title: "Zero SSR Injection Vulnerabilities",
      desc: "No server-side request forgery (SSRF) or Node.js runtime deserialization vulnerabilities.",
      status: "Built-in",
    },
    {
      title: "Automated Subresource Integrity (SRI)",
      desc: "Static bundles include hashed filenames for guaranteed tamper-proof browser caching.",
      status: "Automated",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/docs" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
          Docs
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-slate-200 font-semibold">Security</span>
      </div>

      {/* Hero */}
      <div className="mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Security & Compliance</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Security Architecture & Hardening Guide
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          By adopting a 100% static architecture, the threat landscape is drastically minimized. Learn how to apply modern HTTP security headers.
        </p>
      </div>

      {/* Security Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {securityItems.map((item) => (
          <div
            key={item.title}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm"
          >
            <div className="flex items-center justify-between mb-3">
              <Lock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                {item.status}
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Recommended Headers */}
      <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 mb-12">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recommended HTTP Headers for Static Hosts</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Configure your CDN or reverse proxy with these standard security response headers:
        </p>
        <CodeBlock
          language="text"
          code={`X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
Permissions-Policy: camera=(), microphone=(), geolocation=()`}
        />
      </section>

      {/* Navigation Footer */}
      <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/docs/deployment"
          className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white"
        >
          <span>← Back to Deployment</span>
        </Link>
        <Link
          href="/api-reference"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-md transition-all"
        >
          <span>Next: API Reference</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
