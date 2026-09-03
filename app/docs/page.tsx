"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Book,
  Code2,
  Globe,
  Terminal,
  ShieldAlert,
  CheckCircle,
  Sparkles,
  Layers,
  Search,
  ExternalLink,
  Cpu,
  Zap,
  Copy,
  Check,
  Server,
  FileCode,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState("getting-started");
  const [searchFilter, setSearchFilter] = useState("");

  const sections = [
    { id: "getting-started", title: "Getting Started", icon: Book },
    { id: "middleware", title: "Multi-Language Middleware", icon: Globe },
    { id: "proxy-headers", title: "Sub-Proxy Headers", icon: Server },
    { id: "locales", title: "80+ Supported Locales", icon: Layers },
    { id: "components", title: "UI Components & CodeBlocks", icon: FileCode },
    { id: "api-reference", title: "API Reference", icon: Code2 },
    { id: "deployment", title: "Deployment Guide", icon: Zap },
  ];

  const filteredSections = sections.filter((s) =>
    s.title.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 sticky top-24 space-y-4">
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 backdrop-blur-md">
            {/* Search Input */}
            <div className="relative mb-4">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Filter topics..."
                className="w-full pl-9 pr-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">
              Documentation Index
            </div>

            <nav className="space-y-1">
              {filteredSections.map((sec) => {
                const Icon = sec.icon;
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    onClick={() => {
                      setActiveSection(sec.id);
                      const el = document.getElementById(sec.id);
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all text-left ${
                      isActive
                        ? "bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/30"
                        : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-slate-400"}`} />
                    <span>{sec.title}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 pt-4 border-t border-slate-800">
              <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-800/40 text-xs text-indigo-300 space-y-1">
                <span className="font-bold flex items-center gap-1.5 text-indigo-200">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Need Live Testing?
                </span>
                <p className="text-[11px] text-slate-400">
                  Test your sub-proxy rewrite paths in our live route simulator.
                </p>
                <Link
                  href="/playground"
                  className="inline-block mt-2 font-semibold text-[11px] text-cyan-400 hover:underline"
                >
                  Open Playground &rarr;
                </Link>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="lg:col-span-9 space-y-14">
          {/* Header Banner */}
          <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/30 to-slate-900 border border-slate-800 shadow-xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/20">
              <span>Next.js 15 App Router</span>
              <span>•</span>
              <span>TypeScript</span>
              <span>•</span>
              <span>MultiLipi Gateway</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              DocTunes Documentation Starter Kit
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
              Complete guide to constructing modern developer docs, configuring edge routing
              middleware, and setting up automated multi-lingual sub-proxy translations.
            </p>
          </div>

          {/* Section 1: Getting Started */}
          <section id="getting-started" className="space-y-4 scroll-mt-24">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
              <Book className="w-5 h-5 text-indigo-400" />
              <h2 className="text-xl font-bold text-white">Getting Started</h2>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              To bootstrap your new documentation portal with our TypeScript starter kit, execute the
              following command in your terminal:
            </p>

            <CodeBlock
              title="Terminal Command"
              language="bash"
              code={`# Clone and install dependencies
git clone https://github.com/doctunes/documentation-starter-kit.git my-docs
cd my-docs
npm install

# Start development server on localhost:3000
npm run dev`}
            />

            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2 text-xs text-slate-300">
              <span className="font-bold text-slate-200 block">Project Directory Layout:</span>
              <ul className="list-disc list-inside space-y-1 text-slate-400 font-mono text-[11px]">
                <li><strong className="text-slate-200">middleware.ts</strong> — Global multi-language sub-proxy rewrite handler</li>
                <li><strong className="text-slate-200">app/layout.tsx</strong> — Global HTML shell, font declarations and navbar/footer</li>
                <li><strong className="text-slate-200">app/page.tsx</strong> — Landing page & interactive hero</li>
                <li><strong className="text-slate-200">app/docs/page.tsx</strong> — Main documentation hub</li>
                <li><strong className="text-slate-200">app/playground/page.tsx</strong> — Interactive routing simulator</li>
                <li><strong className="text-slate-200">components/</strong> — Reusable CodeBlock, Navbar, SearchModal, etc.</li>
              </ul>
            </div>
          </section>

          {/* Section 2: Middleware */}
          <section id="middleware" className="space-y-4 scroll-mt-24">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
              <Globe className="w-5 h-5 text-indigo-400" />
              <h2 className="text-xl font-bold text-white">Multi-Language Middleware</h2>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              The heart of our internationalization engine is the edge <code className="text-indigo-300">middleware.ts</code> placed in the root of the project. It intercepts all incoming requests, tests against an 80+ language prefix regex, and securely rewrites the request to the translation proxy.
            </p>

            <CodeBlock
              title="middleware.ts (Root Edge Middleware)"
              language="typescript"
              showLineNumbers
              code={`import { NextRequest, NextResponse } from 'next/server'

const LANGUAGE_PATH = new RegExp(
  '^/(?:mn-mong|sr-cyrl|sr-latn|zh-hans|zh-hant|es-419|en-us|en-gb|en-ca|en-au|fr-fr|fr-ca|fr-be|fr-ch|de-de|de-at|de-ch|pt-pt|pt-br|es-es|mww|af|sq|am|ar|hy|as|az|ba|eu|bn|bs|pt|bg|ca|hr|cs|da|dv|nl|en|et|fo|fj|fl|fi|fr|gl|ka|de|el|gu|ht|ha|he|hi|hu|is|ig|id|iu|ga|it|ja|kn|kk|rw|ko|ku|ky|lo|lv|ln|lt|lg|mk|mg|ms|ml|mt|mr|ne|no|or|ps|fa|pl|pa|ro|ru|sm|sd|si|sk|sl|so|es|sw|sv|ty|ta|tt|te|th|bo|ti|to|tr|tk|uk|ur|ug|uz|vi|cy|xh|yo|zu)(?:/|$)',
  'i'
)

export function middleware(request: NextRequest) {
  if (!LANGUAGE_PATH.test(request.nextUrl.pathname)) {
    return NextResponse.next()
  }

  const destination = new URL(
    request.nextUrl.pathname + request.nextUrl.search,
    'https://sub-proxy.multilipi.com'
  )
  const headers = new Headers(request.headers)
  headers.set('X-Translation-Mode', 'sub-directory')
  headers.set('X-Original-Host', 'divanshu.doctunes.io')
  return NextResponse.rewrite(destination, { request: { headers } })
}

export const config = { matcher: '/:path*' }`}
            />

            {/* Note alert */}
            <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-800/60 text-xs text-slate-300 space-y-1">
              <span className="font-bold text-indigo-300 flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-indigo-400" /> How Rewrites Work
              </span>
              <p>
                Unlike standard HTTP 301/302 redirects, <code className="text-indigo-200">NextResponse.rewrite()</code> modifies the backend proxy origin while keeping the exact URL in the user browser address bar completely intact.
              </p>
            </div>
          </section>

          {/* Section 3: Sub-Proxy Headers */}
          <section id="proxy-headers" className="space-y-4 scroll-mt-24">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
              <Server className="w-5 h-5 text-indigo-400" />
              <h2 className="text-xl font-bold text-white">Sub-Proxy Headers</h2>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              When rewriting to <code className="text-cyan-300">https://sub-proxy.multilipi.com</code>, two mandatory headers are injected to ensure accurate tenant isolation and translation mode:
            </p>

            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-900 text-slate-200 font-semibold border-b border-slate-800">
                  <tr>
                    <th className="p-3">Header Name</th>
                    <th className="p-3">Value</th>
                    <th className="p-3">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 bg-slate-950/60 text-slate-400">
                  <tr>
                    <td className="p-3 font-mono text-indigo-400 font-semibold">X-Translation-Mode</td>
                    <td className="p-3 font-mono text-slate-200">sub-directory</td>
                    <td className="p-3">Instructs MultiLipi translation engine to parse locale from leading path.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-indigo-400 font-semibold">X-Original-Host</td>
                    <td className="p-3 font-mono text-cyan-300">divanshu.doctunes.io</td>
                    <td className="p-3">Specifies the registered origin domain for SSL and license validation.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 4: Supported Locales */}
          <section id="locales" className="space-y-4 scroll-mt-24">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
              <Layers className="w-5 h-5 text-indigo-400" />
              <h2 className="text-xl font-bold text-white">Supported Locales (80+)</h2>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              The regular expression handles both generic 2-letter language codes (e.g. <code className="text-indigo-300">es</code>, <code className="text-indigo-300">de</code>, <code className="text-indigo-300">fr</code>) and localized regional dialect tags (e.g. <code className="text-indigo-300">zh-hans</code>, <code className="text-indigo-300">pt-br</code>, <code className="text-indigo-300">sr-cyrl</code>):
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2 text-xs">
              {[
                "en-us", "es-es", "fr-fr", "de-de", "zh-hans", "zh-hant",
                "ja", "hi", "ar", "pt-br", "ru", "ko",
                "it", "nl", "sv", "pl", "tr", "vi",
                "th", "el", "cs", "da", "fi", "he"
              ].map((loc) => (
                <div
                  key={loc}
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-center font-mono text-slate-300 hover:border-indigo-500/50 hover:text-white transition-all"
                >
                  /{loc}/
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500">
              + over 50 additional global languages matched dynamically.
            </p>
          </section>

          {/* Section 5: UI Components */}
          <section id="components" className="space-y-4 scroll-mt-24">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
              <FileCode className="w-5 h-5 text-indigo-400" />
              <h2 className="text-xl font-bold text-white">UI Components & CodeBlocks</h2>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Every page includes pre-styled dark mode UI components such as copyable code blocks, responsive tables, callout banners, and modal dialogs.
            </p>

            <CodeBlock
              title="components/ExampleUsage.tsx"
              language="tsx"
              code={`import CodeBlock from '@/components/CodeBlock'

export default function MyDocs() {
  return (
    <div className="space-y-4">
      <h3>Installation</h3>
      <CodeBlock 
        code="npm install @doctunes/core" 
        language="bash" 
        showLineNumbers 
      />
    </div>
  )
}`}
            />
          </section>

          {/* Section 6: API Reference */}
          <section id="api-reference" className="space-y-4 scroll-mt-24">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
              <Code2 className="w-5 h-5 text-indigo-400" />
              <h2 className="text-xl font-bold text-white">API Reference</h2>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              DocTunes provides REST & Edge helper functions to programmatically inspect locale configurations:
            </p>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-indigo-400 font-bold">GET /api/v1/locales</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
                  200 OK
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Returns the list of active sub-proxy locales, status, and target hostname.
              </p>
              <CodeBlock
                language="json"
                code={`{
  "status": "online",
  "gateway": "https://sub-proxy.multilipi.com",
  "originalHost": "divanshu.doctunes.io",
  "totalLocales": 84,
  "defaultLocale": "en"
}`}
              />
            </div>
          </section>

          {/* Section 7: Deployment */}
          <section id="deployment" className="space-y-4 scroll-mt-24">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
              <Zap className="w-5 h-5 text-indigo-400" />
              <h2 className="text-xl font-bold text-white">Deployment Guide</h2>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Deploy your project instantly to Vercel, AWS Amplify, Cloudflare Pages, or self-hosted Docker containers:
            </p>

            <CodeBlock
              title="Vercel CLI Deployment"
              language="bash"
              code={`# Deploy to production with custom environment
npx vercel --prod`}
            />
          </section>
        </main>
      </div>
    </div>
  );
}
