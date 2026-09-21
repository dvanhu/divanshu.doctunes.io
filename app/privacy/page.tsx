"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  ChevronRight,
  Lock,
  FileText,
  EyeOff,
  CheckCircle2,
} from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-slate-200 font-semibold">Privacy Policy</span>
      </div>

      {/* Hero */}
      <div className="mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Legal & Compliance</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Privacy Policy & Terms of Use
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Last updated: September 21, 2026
        </p>
      </div>

      {/* Content Body */}
      <div className="p-6 sm:p-10 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <EyeOff className="w-5 h-5 text-indigo-500" />
            <span>1. Zero Server-Side Tracking by Default</span>
          </h2>
          <p>
            Because this website operates as a 100% static HTML website, we do not log client IP addresses, session cookies, or browser fingerprints into a backend database. Static assets are delivered straight from edge CDN endpoints.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Lock className="w-5 h-5 text-indigo-500" />
            <span>2. Local Storage Usage</span>
          </h2>
          <p>
            We use the browser's native <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-mono text-xs">localStorage</code> solely to remember your UI preferences, such as your selected theme mode (Dark or Light) and recent search queries. This data never leaves your device.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-500" />
            <span>3. Open Source License & Terms</span>
          </h2>
          <p>
            DocTunes Starter Kit is released under the permissive MIT Open Source License. You are free to modify, distribute, and commercialize your documentation portals without proprietary lock-in.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            <span>4. GDPR & CCPA Compliance</span>
          </h2>
          <p>
            Our static architecture adheres strictly to privacy-first web standards. No non-essential personal identifiers or cross-site tracking pixels are embedded.
          </p>
        </section>
      </div>
    </div>
  );
}
