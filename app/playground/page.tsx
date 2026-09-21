"use client";

import React, { useState } from "react";
import Link from "next/link";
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
  ChevronRight,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";

export default function PlaygroundPage() {
  const [testPath, setTestPath] = useState("/es-es/pricing?coupon=DEV2026");
  const [customHost, setCustomHost] = useState("divanshu.doctunes.io");
  const [copiedCurl, setCopiedCurl] = useState(false);

  // Regex for supported language prefixes
  const LANGUAGE_PATH = new RegExp(
    "^/(?:mn-mong|sr-cyrl|sr-latn|zh-hans|zh-hant|es-419|en-us|en-gb|en-ca|en-au|fr-fr|fr-ca|fr-be|fr-ch|de-de|de-at|de-ch|pt-pt|pt-br|es-es|mww|af|sq|am|ar|hy|as|az|ba|eu|bn|bs|pt|bg|ca|hr|cs|da|dv|nl|en|et|fo|fj|fl|fi|fr|gl|ka|de|el|gu|ht|ha|he|hi|hu|is|ig|id|iu|ga|it|ja|kn|kk|rw|ko|ku|ky|lo|lv|ln|lt|lg|mk|mg|ms|ml|mt|mr|ne|no|or|ps|fa|pl|pa|ro|ru|sm|sd|si|sk|sl|so|es|sw|sv|ty|ta|tt|te|th|bo|ti|to|tr|tk|uk|ur|ug|uz|vi|cy|xh|yo|zu)(?:/|$)",
    "i"
  );

  const cleanPath = testPath.split("?")[0] || "/";
  const isMatch = LANGUAGE_PATH.test(cleanPath);

  const destinationUrl = isMatch
    ? `https://sub-proxy.multilipi.com${testPath}`
    : "Static HTML Pass-through (Pre-rendered Route)";

  const presetExamples = [
    { label: "Spanish Pricing", path: "/es-es/pricing?tier=pro" },
    { label: "French Docs", path: "/fr-fr/docs/quickstart" },
    { label: "German API", path: "/de-de/api-reference" },
    { label: "Japanese Guide", path: "/ja/docs/architecture" },
    { label: "Hindi Showcase", path: "/hi/showcase" },
    { label: "English Static Route", path: "/docs/quickstart" },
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
        <Link href="/" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-slate-200 font-semibold">Playground</span>
      </div>

      {/* Header */}
      <div className="mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 text-xs font-semibold">
          <Code2 className="w-3.5 h-3.5" />
          <span>Interactive Testing Studio</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Localization & Static Route Simulator
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Simulate path resolution, multi-language subpath headers, and static export routing behavior directly in your browser.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Inputs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Play className="w-4 h-4 text-indigo-500" />
              <span>Request Simulator</span>
            </h2>

            {/* Test Path Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Incoming Path & Query:
              </label>
              <input
                type="text"
                value={testPath}
                onChange={(e) => setTestPath(e.target.value)}
                placeholder="/es/docs"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-cyan-300 focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Host Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                X-Original-Host Header:
              </label>
              <input
                type="text"
                value={customHost}
                onChange={(e) => setCustomHost(e.target.value)}
                placeholder="divanshu.doctunes.io"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Presets */}
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
                Quick Test Presets:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {presetExamples.map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => setTestPath(preset.path)}
                    className="px-2.5 py-1 rounded-lg text-xs bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 border border-slate-200 dark:border-slate-700/60 transition-colors cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Output Panels */}
        <div className="lg:col-span-7 space-y-6">
          {/* Status Result Card */}
          <div
            className={`p-6 rounded-2xl border shadow-sm space-y-3 transition-colors ${
              isMatch
                ? "bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-800/60"
                : "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/60"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {isMatch ? (
                  <Globe2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                )}
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  {isMatch ? "Matched Localization Prefix Route" : "Resolved Static Pre-rendered Route"}
                </h3>
              </div>
              <span
                className={`text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full border ${
                  isMatch
                    ? "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30"
                    : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                }`}
              >
                {isMatch ? "Proxy Route" : "Static Export (200 OK)"}
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300">
              {isMatch
                ? "This path matches one of the 80+ supported localized prefixes and forwards to the translation gateway."
                : "This request resolves directly to pre-rendered static HTML in the out/ folder."}
            </p>

            <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-white break-all">
              <span className="text-slate-400 block text-[10px] mb-0.5">Target Destination:</span>
              {destinationUrl}
            </div>
          </div>

          {/* Generated cURL */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-indigo-500" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Generated cURL Command
                </h3>
              </div>
              <button
                onClick={handleCopyCurl}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium cursor-pointer"
              >
                {copiedCurl ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy cURL
                  </>
                )}
              </button>
            </div>

            <CodeBlock language="bash" code={generatedCurl} />
          </div>
        </div>
      </div>
    </div>
  );
}
