"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, CheckCircle2, Shield, Heart, Zap } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { MarvelLogo, DcLogo } from "./HeroBadges";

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
    <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 text-sm mt-auto transition-colors">
      {/* Top Banner: Iconic Marvel & DC Quote Bar */}
      <div className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-3 px-4 text-center">
        <p className="text-xs font-bold text-slate-700 dark:text-amber-300 flex items-center justify-center gap-2 flex-wrap">
          <span>⚡ &ldquo;Avengers... Assemble!&rdquo; — Captain America</span>
          <span className="text-slate-300 dark:text-slate-600">|</span>
          <span>🦇 &ldquo;It&apos;s not who I am underneath, but what I do that defines me.&rdquo; — Batman</span>
          <span className="text-slate-300 dark:text-slate-600">|</span>
          <span>👑 &ldquo;All hope lies in Doom!&rdquo; — Doctor Doom</span>
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group inline-flex">
              <div className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xs">
                <MarvelLogo className="h-6" />
                <span className="text-slate-400 dark:text-amber-400 font-black text-xs">✕</span>
                <DcLogo className="h-6" />
              </div>
              <span className="font-extrabold text-xl text-slate-900 dark:text-white tracking-tight">
                Multiverse Initiative
              </span>
            </Link>

            <p className="text-slate-500 dark:text-slate-400 text-xs font-medium leading-relaxed max-w-sm">
              The official Marvel &amp; DC Multiverse documentation &amp; static development kit. 20 pre-rendered pages, full XML sitemaps, Stark Tech &amp; Wayne Enterprises static infrastructure.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <ThemeToggle />
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Switch Daylight / Batcave Mode
              </span>
            </div>

            {/* Newsletter */}
            <form onSubmit={handleSubscribe} className="pt-2">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-2">
                Join the S.H.I.E.L.D. &amp; Justice League Comms Dispatch 📡
              </span>
              <div className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="avenger@stark-industries.com"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 font-medium focus:outline-none focus:border-red-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs transition-all cursor-pointer shadow-xs"
                >
                  {subscribed ? <CheckCircle2 className="w-4 h-4 text-emerald-300" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
              {subscribed && (
                <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-2 flex items-center gap-1">
                  🛡️ Registered with Multiverse HQ!
                </p>
              )}
            </form>
          </div>

          {/* Column 1: Core Guides */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-amber-400 flex items-center gap-1.5">
              <span>📖 Hero Manuals</span>
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/docs" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  Documentation Hub 📚
                </Link>
              </li>
              <li>
                <Link href="/docs/quickstart" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  Suit Up in 3 Mins ⚡
                </Link>
              </li>
              <li>
                <Link href="/docs/architecture" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  Batcomputer Architecture 🦇
                </Link>
              </li>
              <li>
                <Link href="/docs/cli" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  Mjolnir CLI Generators 🔨
                </Link>
              </li>
              <li>
                <Link href="/docs/configuration" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  Infinity Stone Config 💎
                </Link>
              </li>
              <li>
                <Link href="/docs/deployment" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  Helicarrier Deploy ☁️
                </Link>
              </li>
              <li>
                <Link href="/docs/security" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  Vibranium Security Shield 🛡️
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Platform & Tools */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-amber-400 flex items-center gap-1.5">
              <span>⚡ Labs &amp; Tools</span>
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/api-reference" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  J.A.R.V.I.S. API Specs 🤖
                </Link>
              </li>
              <li>
                <Link href="/playground" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  Battle Arena Playground 🎮
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  Hero Membership Ranks 💎
                </Link>
              </li>
              <li>
                <Link href="/showcase" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  Hall of Heroes Gallery 🏛️
                </Link>
              </li>
              <li>
                <Link href="/starters" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  Hero Suit Schematics 🛡️
                </Link>
              </li>
              <li>
                <Link href="/integrations" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  S.H.I.E.L.D. Integrations 🔌
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources & Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-amber-400 flex items-center gap-1.5">
              <span>📰 Gazette &amp; Intel</span>
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/blog" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  Daily Bugle &amp; Gotham Gazette 📰
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  Multiverse Timeline Events 🎯
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  Oracle Knowledge Base 💡
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  The Hero Initiative Manifesto 🦸‍♂️
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  Bat-Signal &amp; Comms Dispatch 🦇
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-red-600 dark:hover:text-amber-300 transition-colors">
                  Sokovia Accords &amp; Privacy 📜
                </Link>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  className="text-red-600 dark:text-amber-400 font-extrabold hover:underline inline-flex items-center gap-1"
                >
                  <span>sitemap.xml (20 Pages)</span> 🌐
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
          <p className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Marvel &amp; DC Official Multiverse Collab.</span>
            <span>All superhero trademarks belong to their respective creators.</span>
          </p>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 font-bold text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              100% Static Verified
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
