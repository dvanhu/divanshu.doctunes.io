"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";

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
    <footer className="w-full border-t border-slate-800/80 bg-slate-950 text-slate-400 text-sm mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group inline-flex">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-400 p-0.5 shadow-md shadow-indigo-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="font-extrabold text-lg text-white tracking-tight">
                DocTunes Starter Kit
              </span>
            </Link>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              The modern, blazing-fast, internationalized documentation platform for high-growth
              teams, AI tools, and multi-language sub-proxy architectures.
            </p>

            {/* Newsletter */}
            <form onSubmit={handleSubscribe} className="pt-2">
              <span className="text-xs font-semibold text-slate-300 block mb-2">
                Subscribe to release updates & RFCs
              </span>
              <div className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="developer@company.com"
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs rounded-lg transition-colors flex items-center gap-1 shrink-0"
                >
                  {subscribed ? <CheckCircle2 className="w-4 h-4 text-emerald-300" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-emerald-400 mt-1.5 flex items-center gap-1">
                  Thank you for subscribing!
                </p>
              )}
            </form>
          </div>

          {/* Column 1: Resources */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Documentation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/docs#getting-started" className="hover:text-white transition-colors">
                  Quick Start
                </Link>
              </li>
              <li>
                <Link href="/docs#middleware" className="hover:text-white transition-colors">
                  Multi-Lingual Proxy
                </Link>
              </li>
              <li>
                <Link href="/docs#components" className="hover:text-white transition-colors">
                  Interactive UI Kit
                </Link>
              </li>
              <li>
                <Link href="/docs#api-reference" className="hover:text-white transition-colors">
                  Full API Reference
                </Link>
              </li>
              <li>
                <Link href="/docs#deployment" className="hover:text-white transition-colors">
                  Vercel & Docker Deploy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Ecosystem */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Ecosystem
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/starters" className="hover:text-white transition-colors">
                  Starter Templates
                </Link>
              </li>
              <li>
                <Link href="/playground" className="hover:text-white transition-colors">
                  API & Route Playground
                </Link>
              </li>
              <li>
                <Link href="/showcase" className="hover:text-white transition-colors">
                  Community Showcase
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Enterprise Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Multi-Lipi Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Sub-Proxy Network
            </h4>
            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Target Host:</span>
                <span className="text-cyan-400 font-mono text-[11px]">divanshu.doctunes.io</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Proxy Gateway:</span>
                <span className="text-indigo-400 font-mono text-[11px]">sub-proxy.multilipi.com</span>
              </div>
              <div className="flex items-center gap-1.5 pt-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] text-emerald-400 font-medium">
                  80+ Locales Operational
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} DocTunes & MultiLipi. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-slate-300 transition-colors">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
