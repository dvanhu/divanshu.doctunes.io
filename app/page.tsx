"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Terminal,
  Globe2,
  Cpu,
  Layers,
  CheckCircle,
  Copy,
  Check,
  ShieldCheck,
  Zap,
  BookOpen,
  ChevronRight,
  ExternalLink,
  Code2,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";

export default function HomePage() {
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [activeTab, setActiveTab] = useState<"middleware" | "config" | "client">("middleware");

  const copyCommand = () => {
    navigator.clipboard.writeText("npx create-doctunes-app@latest my-docs-hub");
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 2000);
  };

  const codeSnippets = {
    middleware: `import { NextRequest, NextResponse } from 'next/server'

// Matches 80+ supported language prefix routes
const LANGUAGE_PATH = new RegExp(
  '^/(?:mn-mong|sr-cyrl|sr-latn|zh-hans|zh-hant|es-419|en-us|en-gb|en-ca|en-au|fr-fr|fr-ca|fr-be|fr-ch|de-de|de-at|de-ch|pt-pt|pt-br|es-es|mww|af|sq|am|ar|hy|as|az|ba|eu|bn|bs|pt|bg|ca|hr|cs|da|dv|nl|en|et|fo|fj|fl|fi|fr|gl|ka|de|el|gu|ht|ha|he|hi|hu|is|ig|id|iu|ga|it|ja|kn|kk|rw|ko|ku|ky|lo|lv|ln|lt|lg|mk|mg|ms|ml|mt|mr|ne|no|or|ps|fa|pl|pa|ro|ru|sm|sd|si|sk|sl|so|es|sw|sv|ty|ta|tt|te|th|bo|ti|to|tr|tk|uk|ur|ug|uz|vi|cy|xh|yo|zu)(?:/|$)',
  'i'
)

export function middleware(request: NextRequest) {
  if (!LANGUAGE_PATH.test(request.nextUrl.pathname)) {
    return NextResponse.next()
  }

  // Rewrite to sub-proxy translation gateway
  const destination = new URL(
    request.nextUrl.pathname + request.nextUrl.search,
    'https://sub-proxy.multilipi.com'
  )
  const headers = new Headers(request.headers)
  headers.set('X-Translation-Mode', 'sub-directory')
  headers.set('X-Original-Host', 'divanshu.doctunes.io')
  
  return NextResponse.rewrite(destination, { request: { headers } })
}

export const config = { matcher: '/:path*' }`,
    config: `import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'sub-proxy.multilipi.com' }
    ],
  },
}

export default nextConfig`,
    client: `import { DocTunesProvider, useLocale } from '@doctunes/client'

export function LocaleBanner() {
  const { currentLocale, availableLocales, switchLocale } = useLocale()

  return (
    <div className="flex items-center justify-between p-3 bg-indigo-950/40 border border-indigo-800/40 rounded-xl">
      <span className="text-sm text-indigo-200">
        Active translation: <strong>{currentLocale.name}</strong>
      </span>
      <button 
        onClick={() => switchLocale('es-es')}
        className="px-3 py-1 text-xs bg-indigo-600 rounded-lg text-white"
      >
        Switch to Spanish (ES)
      </button>
    </div>
  )
}`,
  };

  return (
    <div className="relative overflow-hidden">
      {/* Glow Backdrop Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-tr from-indigo-600/20 via-violet-600/15 to-cyan-500/10 blur-[130px] -z-10 pointer-events-none rounded-full" />
      <div className="absolute top-[600px] right-0 w-[600px] h-[600px] bg-cyan-600/10 blur-[150px] -z-10 pointer-events-none rounded-full" />

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold backdrop-blur-md shadow-inner">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              <span>DocTunes 2.0 • Multi-Lingual Sub-Proxy Engine</span>
              <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              The Developer Platform for{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-cyan-400 bg-clip-text text-transparent">
                World-Class Documentation
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              High-performance Next.js 15 starter kit featuring automated multi-language proxying
              across 80+ locales, zero-config routing, interactive API playgrounds, and sleek
              developer aesthetics.
            </p>

            {/* Quick Install Banner */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 font-mono text-xs shadow-xl w-full sm:w-auto justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="text-slate-400 select-none">$</span>
                  <span className="text-slate-200">
                    npx create-doctunes-app@latest
                  </span>
                </div>
                <button
                  onClick={copyCommand}
                  className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors ml-4"
                  title="Copy command"
                >
                  {copiedInstall ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-center">
                <Link
                  href="/docs"
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all active:scale-95 w-full sm:w-auto"
                >
                  <span>Explore Docs</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/playground"
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all w-full sm:w-auto"
                >
                  <Code2 className="w-4 h-4 text-indigo-400" />
                  <span>Live Playground</span>
                </Link>
              </div>
            </div>

            {/* Micro Highlights */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Next.js 15 & TypeScript</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>80+ Locales Sub-Proxy</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Sub-millisecond Latency</span>
              </div>
            </div>
          </div>

          {/* Right Code / Live Preview */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl p-2 backdrop-blur-xl">
              {/* Tab Selector */}
              <div className="flex items-center justify-between pb-2 px-2 border-b border-slate-800">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setActiveTab("middleware")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      activeTab === "middleware"
                        ? "bg-indigo-600/30 text-indigo-300 border border-indigo-500/40"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    middleware.ts
                  </button>
                  <button
                    onClick={() => setActiveTab("config")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      activeTab === "config"
                        ? "bg-indigo-600/30 text-indigo-300 border border-indigo-500/40"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    next.config.ts
                  </button>
                  <button
                    onClick={() => setActiveTab("client")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      activeTab === "client"
                        ? "bg-indigo-600/30 text-indigo-300 border border-indigo-500/40"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    client.tsx
                  </button>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[10px] text-slate-400">Live Engine</span>
                </div>
              </div>

              <div className="-my-2">
                <CodeBlock
                  code={codeSnippets[activeTab]}
                  language="typescript"
                  title={activeTab === "middleware" ? "Root Edge Middleware" : `${activeTab}.ts`}
                  showLineNumbers
                />
              </div>

              {/* Floating Performance Pill */}
              <div className="mt-2 p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Globe2 className="w-4 h-4 text-cyan-400" />
                  <span className="text-slate-300">Proxy Target:</span>
                  <span className="font-mono text-cyan-300 text-[11px]">
                    divanshu.doctunes.io
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                  200 OK • 12ms
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARCHITECTURE FLOW SECTION */}
      <section className="py-20 border-t border-slate-900 bg-slate-950/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">
              Enterprise Architecture
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              How the Multi-Lingual Sub-Proxy Operates
            </h3>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Every international request is evaluated at the edge in less than 2 milliseconds.
              Non-localized traffic is served directly while locale paths are seamlessly proxied.
            </p>
          </div>

          {/* Diagram Flow */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/40 transition-all space-y-3 relative group">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold text-sm border border-indigo-500/30">
                01
              </div>
              <h4 className="font-bold text-white text-base">Incoming Request</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                User navigates to any localized URL (e.g.{" "}
                <code className="text-indigo-300">/es-es/docs</code> or{" "}
                <code className="text-indigo-300">/de-de/pricing</code>).
              </p>
              <div className="pt-2 text-[11px] font-mono text-slate-500">
                GET /es-es/guide HTTP/2
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-violet-500/40 transition-all space-y-3 relative group">
              <div className="w-10 h-10 rounded-xl bg-violet-600/20 text-violet-400 flex items-center justify-center font-bold text-sm border border-violet-500/30">
                02
              </div>
              <h4 className="font-bold text-white text-base">Regex Route Match</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Next.js Edge middleware evaluates the 80+ language regex list before static assets.
              </p>
              <div className="pt-2 text-[11px] font-mono text-emerald-400">
                LANGUAGE_PATH.test() == true
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 transition-all space-y-3 relative group">
              <div className="w-10 h-10 rounded-xl bg-cyan-600/20 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/30">
                03
              </div>
              <h4 className="font-bold text-white text-base">Header Injection</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Injects <code className="text-cyan-300">X-Translation-Mode</code> and{" "}
                <code className="text-cyan-300">X-Original-Host</code> headers dynamically.
              </p>
              <div className="pt-2 text-[11px] font-mono text-cyan-400">
                X-Original-Host: divanshu...
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/40 transition-all space-y-3 relative group">
              <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-bold text-sm border border-emerald-500/30">
                04
              </div>
              <h4 className="font-bold text-white text-base">Sub-Proxy Rewrite</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                URL is rewritten to <code className="text-emerald-300">sub-proxy.multilipi.com</code>{" "}
                and translated HTML is returned transparently.
              </p>
              <div className="pt-2 text-[11px] font-mono text-emerald-400">
                NextResponse.rewrite(...)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES GRID */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400">
            Platform Capabilities
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
            Engineered for Modern Developer Ecosystems
          </h3>
          <p className="text-slate-400 text-sm sm:text-base">
            Everything you need to launch world-class interactive documentation and developer hubs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-indigo-500/50 transition-all space-y-4 hover:shadow-2xl hover:shadow-indigo-500/10">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Globe2 className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white">Global 80+ Locale Routing</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Support for Spanish, French, German, Hindi, Arabic, Japanese, Chinese and dozens more
              with zero URL pollution or separate deployment headaches.
            </p>
            <ul className="text-xs text-slate-400 space-y-2 pt-2">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-indigo-400" /> Sub-directory automatic rewrites
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-indigo-400" /> Preserves search parameters & hashes
              </li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-violet-500/50 transition-all space-y-4 hover:shadow-2xl hover:shadow-violet-500/10">
            <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 flex items-center justify-center">
              <Cpu className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white">Interactive API & SDK Tools</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Built-in interactive playgrounds allowing developers to test API endpoints, inspect
              HTTP headers, and export curl, TypeScript, and Python snippets.
            </p>
            <ul className="text-xs text-slate-400 space-y-2 pt-2">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-violet-400" /> Real-time header inspection
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-violet-400" /> One-click code copy & sandbox
              </li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-cyan-500/50 transition-all space-y-4 hover:shadow-2xl hover:shadow-cyan-500/10">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white">Lightning Fast Edge Runtime</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Built on Next.js 15 App Router and Vercel Edge compute with instant TTFB, 100
              Lighthouse score, and fully optimized dark/light responsive CSS.
            </p>
            <ul className="text-xs text-slate-400 space-y-2 pt-2">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-cyan-400" /> Sub-20ms Edge middleware execution
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-cyan-400" /> Automated asset caching & CDN
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* LIVE STATS BANNER */}
      <section className="border-y border-slate-900 bg-slate-950/80 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono">80+</div>
              <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">
                Supported Locales
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-cyan-400 font-mono">
                &lt; 50ms
              </div>
              <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">
                Average Edge Latency
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-indigo-400 font-mono">
                100%
              </div>
              <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">
                TypeScript Type-Safety
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-mono">
                99.99%
              </div>
              <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">
                Sub-Proxy Uptime SLA
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK CTA SECTION */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-10 sm:p-14 rounded-3xl bg-gradient-to-b from-indigo-900/30 to-slate-900/90 border border-indigo-500/30 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl" />
          <div className="relative space-y-6">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Ready to build your next documentation hub?
            </h3>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Clone the starter kit, customize your branding, and experience seamless international
              translation with the Multi-Lipi sub-proxy gateway.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/docs"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm text-white bg-indigo-600 hover:bg-indigo-500 shadow-xl shadow-indigo-600/30 transition-all"
              >
                Read the Documentation
              </Link>
              <Link
                href="/starters"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm text-slate-200 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition-all"
              >
                Browse Starter Kits
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
