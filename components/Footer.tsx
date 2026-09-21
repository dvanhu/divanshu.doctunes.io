"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, CheckCircle2, Globe, Heart, Shield } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 text-sm mt-auto transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group inline-flex">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-400 p-0.5 shadow-md shadow-indigo-500/20">
                <div className="w-full h-full bg-slate-900 dark:bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="font-extrabold text-lg text-slate-900 dark:text-white tracking-tight">
                DocTunes Static Hub
              </span>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed max-w-sm">
              High-performance 100% static documentation starter kit. 20 pre-rendered static pages, full sitemap indexing, dual theme engine, and zero server runtime required.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <ThemeToggle />
              <span className="text-xs text-slate-500">Toggle Theme Mode</span>
            </div>

            {/* Newsletter */}
            <form onSubmit={handleSubscribe} className="pt-2">
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-300 block mb-2">
                Subscribe to release updates & changelog
              </span>
              <div className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="developer@company.com"
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-lg text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs rounded-lg transition-colors flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  {subscribed ? <CheckCircle2 className="w-4 h-4 text-emerald-300" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1.5 flex items-center gap-1">
                  Thank you for subscribing!
                </p>
              )}
            </form>
          </div>

          {/* Column 1: Core Documentation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Core Guides
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/docs" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  Documentation Hub
                </Link>
              </li>
              <li>
                <Link href="/docs/quickstart" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  Quickstart Guide
                </Link>
              </li>
              <li>
                <Link href="/docs/architecture" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  System Architecture
                </Link>
              </li>
              <li>
                <Link href="/docs/cli" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  CLI & Generators
                </Link>
              </li>
              <li>
                <Link href="/docs/configuration" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  Configuration Specs
                </Link>
              </li>
              <li>
                <Link href="/docs/deployment" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  Deployment Guide
                </Link>
              </li>
              <li>
                <Link href="/docs/security" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  Security Protocols
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Platform & Tools */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Platform & Tools
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/api-reference" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  API Reference
                </Link>
              </li>
              <li>
                <Link href="/playground" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  Interactive Playground
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/showcase" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  Project Showcase
                </Link>
              </li>
              <li>
                <Link href="/starters" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  Starter Templates
                </Link>
              </li>
              <li>
                <Link href="/integrations" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  Ecosystem Integrations
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Resources */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Resources & Info
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/blog" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  Engineering Blog
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  Release Changelog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  Knowledge Base & FAQ
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  About the Project
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  Contact & Support
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                  Privacy & Terms
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" target="_blank" className="text-indigo-500 dark:text-indigo-400 font-semibold hover:underline">
                  sitemap.xml (20 Pages)
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-500">
            © {new Date().getFullYear()} DocTunes Starter Kit. Static Testing Edition.
          </p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              100% Static Verified
            </span>
            <Link href="/privacy" className="hover:text-slate-900 dark:hover:text-slate-200">
              Privacy
            </Link>
            <Link href="/contact" className="hover:text-slate-900 dark:hover:text-slate-200">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
