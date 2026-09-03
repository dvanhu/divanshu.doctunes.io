"use client";

import React, { useState } from "react";
import {
  Code2,
  Play,
  Sparkles,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Globe2,
  Layers,
  Terminal,
  Server,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";

export default function PlaygroundPage() {
  const [testPath, setTestPath] = useState("/es-es/pricing?coupon=DEV2026");
  const [customHost, setCustomHost] = useState("divanshu.doctunes.io");
  const [copiedCurl, setCopiedCurl] = useState(false);

  // Regex identical to middleware.ts
  const LANGUAGE_PATH = new RegExp(
    "^/(?:mn-mong|sr-cyrl|sr-latn|zh-hans|zh-hant|es-419|en-us|en-gb|en-ca|en-au|fr-fr|fr-ca|fr-be|fr-ch|de-de|de-at|de-ch|pt-pt|pt-br|es-es|mww|af|sq|am|ar|hy|as|az|ba|eu|bn|bs|pt|bg|ca|hr|cs|da|dv|nl|en|et|fo|fj|fl|fi|fr|gl|ka|de|el|gu|ht|ha|he|hi|hu|is|ig|id|iu|ga|it|ja|kn|kk|rw|ko|ku|ky|lo|lv|ln|lt|lg|mk|mg|ms|ml|mt|mr|ne|no|or|ps|fa|pl|pa|ro|ru|sm|sd|si|sk|sl|so|es|sw|sv|ty|ta|tt|te|th|bo|ti|to|tr|tk|uk|ur|ug|uz|vi|cy|xh|yo|zu)(?:/|$)",
    "i"
  );

  const cleanPath = testPath.split("?")[0] || "/";
  const searchParams = testPath.includes("?") ? "?" + testPath.split("?")[1] : "";
  const isMatch = LANGUAGE_PATH.test(cleanPath);

  const destinationUrl = isMatch
    ? `https://sub-proxy.multilipi.com${testPath}`
    : "Pass-through to Next.js App Router";

  const presetExamples = [
    { label: "Spanish Pricing", path: "/es-es/pricing?tier=pro" },
    { label: "French Docs", path: "/fr-fr/docs/getting-started" },
    { label: "German API", path: "/de-de/api/v1/auth" },
    { label: "Japanese Guide", path: "/ja/guides/quickstart" },
    { label: "Hindi Showcase", path: "/hi/showcase" },
    { label: "Standard English (Pass-through)", path: "/docs/overview" },
  ];

  const generatedCurl = isMatch
    ? `curl -X GET "https://sub-proxy.multilipi.com${testPath}" \\
  -H "Host: sub-proxy.multilipi.com" \\
  -H "X-Translation-Mode: sub-directory" \\
  -H "X-Original-Host: ${customHost}"`
    : `curl -X GET "https://${customHost}${testPath}"`;

  const handleCopyCurl = () => {
    navigator.clipboard.writeText(generatedCurl);
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/20">
          <Code2 className="w-3.5 h-3.5 text-indigo-400" />
          <span>Interactive Edge Middleware Simulator</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Multi-Proxy & Routing Playground
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          Test and simulate how the Next.js edge middleware evaluates language paths and rewrites
          requests to <span className="text-cyan-400 font-mono">sub-proxy.multilipi.com</span>.
        </p>
      </div>

      {/* Interactive Testing Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Inputs & Presets */}
        <div className="lg:col-span-6 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5 shadow-xl">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Play className="w-4 h-4 text-indigo-400" /> Test Request Configuration
            </h3>

            {/* Path Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Request Pathname & Query
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={testPath}
                  onChange={(e) => setTestPath(e.target.value)}
                  placeholder="/es-es/docs/getting-started"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl font-mono text-xs text-indigo-300 focus:outline-none focus:border-indigo-500 shadow-inner"
                />
              </div>
            </div>

            {/* Host Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                X-Original-Host Value
              </label>
              <input
                type="text"
                value={customHost}
                onChange={(e) => setCustomHost(e.target.value)}
                placeholder="divanshu.doctunes.io"
                className="w-full px-3.5 py-2 bg-slate-950 border border-slate-700 rounded-xl font-mono text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Quick Presets */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-semibold text-slate-400 block">
                Quick Test Presets:
              </span>
              <div className="flex flex-wrap gap-2">
                {presetExamples.map((preset, idx) => (
                  <button
                    key={idx}
                    onClick={() => setTestPath(preset.path)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-indigo-600/30 text-slate-300 hover:text-white border border-slate-700/60 text-xs transition-all"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Generated Curl Snippet */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400" /> Exportable cURL Command
              </h3>
              <button
                onClick={handleCopyCurl}
                className="flex items-center gap-1 text-xs px-2.5 py-1 rounded bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
              >
                {copiedCurl ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-3.5 rounded-xl bg-slate-950 font-mono text-[11px] text-slate-300 overflow-x-auto border border-slate-800/80 leading-relaxed">
              {generatedCurl}
            </pre>
          </div>
        </div>

        {/* Right Column: Execution Output */}
        <div className="lg:col-span-6 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5 shadow-xl">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Server className="w-4 h-4 text-emerald-400" /> Edge Middleware Evaluation
            </h3>

            {/* Match Status Result */}
            <div
              className={`p-4 rounded-xl border flex items-start gap-3 ${
                isMatch
                  ? "bg-emerald-950/40 border-emerald-800/60 text-emerald-200"
                  : "bg-slate-800/40 border-slate-700 text-slate-300"
              }`}
            >
              {isMatch ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1">
                <div className="font-bold text-sm">
                  {isMatch
                    ? "Regex Matched — Rewriting to Sub-Proxy"
                    : "No Locale Prefix — Direct Next.js App Router Pass"}
                </div>
                <p className="text-xs opacity-90">
                  {isMatch
                    ? `Detected locale prefix in "${cleanPath}". Headers injected & URL rewritten.`
                    : `Direct pass-through via NextResponse.next() for standard asset or English route.`}
                </p>
              </div>
            </div>

            {/* Rewritten Target Destination */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400">
                Rewritten Destination URL:
              </span>
              <div className="p-3 rounded-xl bg-slate-950 font-mono text-xs text-cyan-300 border border-slate-800 break-all">
                {destinationUrl}
              </div>
            </div>

            {/* Injected Headers Preview */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400">
                Transmitted Request Headers:
              </span>
              <div className="p-3 rounded-xl bg-slate-950 font-mono text-xs text-slate-300 border border-slate-800 space-y-1.5">
                <div className="flex justify-between border-b border-slate-800/80 pb-1">
                  <span className="text-slate-500">X-Translation-Mode:</span>
                  <span className="text-indigo-400 font-bold">
                    {isMatch ? "sub-directory" : "none"}
                  </span>
                </div>
                <div className="flex justify-between border-b border-slate-800/80 pb-1">
                  <span className="text-slate-500">X-Original-Host:</span>
                  <span className="text-cyan-400 font-bold">{customHost}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Next-Action:</span>
                  <span className="text-emerald-400 font-bold">
                    {isMatch ? "NextResponse.rewrite()" : "NextResponse.next()"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
