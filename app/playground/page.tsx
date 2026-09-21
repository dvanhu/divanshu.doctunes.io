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
  Swords,
  Flame,
  Shield,
  Zap,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";
import { HERO_ROSTER, Hero } from "@/components/HeroData";

export default function PlaygroundPage() {
  const [testPath, setTestPath] = useState("/es-es/pricing?hero=batman");
  const [customHost, setCustomHost] = useState("divanshu.doctunes.io");
  const [copiedCurl, setCopiedCurl] = useState(false);
  const [activeHeroQuote, setActiveHeroQuote] = useState<Hero>(HERO_ROSTER[0]);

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
    { label: "Stark Tech Spanish 🇪🇸", path: "/es-es/pricing?suit=mark85" },
    { label: "Batcave French 🇫🇷", path: "/fr-fr/docs/quickstart" },
    { label: "Latveria German 🇩🇪", path: "/de-de/api-reference" },
    { label: "Krypton Japanese 🇯🇵", path: "/ja/docs/architecture" },
    { label: "Wakanda Hindi 🇮🇳", path: "/hi/showcase" },
    { label: "Avengers Static Route ⚡", path: "/docs/quickstart" },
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
      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 mb-6">
        <Link href="/" className="hover:text-amber-400 transition-colors">
          Multiverse Hub
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-white font-extrabold">Danger Room Battle Arena ⚡</span>
      </div>

      {/* Header */}
      <div className="mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-red-500/50 text-red-400 font-extrabold text-xs">
          <Swords className="w-3.5 h-3.5" />
          <span>Danger Room & Speed Force Simulator</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
          Interactive Battle Arena & Dialogue Sandbox ⚡
        </h1>
        <p className="text-sm sm:text-base text-slate-300 font-medium max-w-3xl leading-relaxed">
          Inspect superhero combat quotes, trigger live dialogue soundboards, and simulate multilingual translation routing across the Multiverse.
        </p>
      </div>

      {/* Hero Quote Soundboard Bar */}
      <div className="mb-10 p-6 rounded-3xl bg-slate-950 border border-slate-800 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-black uppercase tracking-wider text-amber-400 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>Superhero Iconic Dialogues Matrix</span>
          </h2>
          <span className="text-xs font-bold text-slate-400">Click any hero to summon quote</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-4">
          {HERO_ROSTER.map((hero) => (
            <button
              key={hero.id}
              onClick={() => setActiveHeroQuote(hero)}
              className={`p-2.5 rounded-xl border text-xs font-extrabold flex items-center gap-2 transition-all cursor-pointer ${
                activeHeroQuote.id === hero.id
                  ? "bg-slate-800 border-amber-400 text-white shadow-md shadow-amber-500/20"
                  : "bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800"
              }`}
            >
              <span className="text-xl">{hero.avatar}</span>
              <span className="truncate">{hero.name}</span>
            </button>
          ))}
        </div>

        {/* Selected Quote Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-red-950/40 via-slate-900 to-blue-950/40 border border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{activeHeroQuote.avatar}</span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-black text-white">{activeHeroQuote.name}</span>
                <span className={activeHeroQuote.badgeClass}>{activeHeroQuote.universe}</span>
              </div>
              <p className="text-sm sm:text-base font-black text-amber-300 italic mt-0.5">
                &ldquo;{activeHeroQuote.quote}&rdquo;
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-slate-400 shrink-0">{activeHeroQuote.source}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Inputs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="collab-card p-6 bg-slate-950/90 space-y-5">
            <h2 className="text-base font-extrabold text-white flex items-center gap-2">
              <Play className="w-4 h-4 text-amber-400" />
              <span>Route Dispatch Simulator</span>
            </h2>

            {/* Test Path Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-extrabold text-slate-300">
                Incoming Path & Hero Query:
              </label>
              <input
                type="text"
                value={testPath}
                onChange={(e) => setTestPath(e.target.value)}
                placeholder="/es-es/pricing?hero=batman"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-xs font-bold text-amber-300 focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Host Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-extrabold text-slate-300">
                X-Original-Host Header:
              </label>
              <input
                type="text"
                value={customHost}
                onChange={(e) => setCustomHost(e.target.value)}
                placeholder="divanshu.doctunes.io"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 font-mono text-xs font-bold text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Presets */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <span className="text-xs font-extrabold text-slate-400 block">
                Multiverse Presets:
              </span>
              <div className="flex flex-wrap gap-2">
                {presetExamples.map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => setTestPath(preset.path)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 transition-all cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Output */}
        <div className="lg:col-span-7 space-y-6">
          {/* Status Result Card */}
          <div
            className={`collab-card p-6 space-y-3 ${
              isMatch
                ? "bg-gradient-to-r from-red-950/40 to-slate-950 border-red-500/40"
                : "bg-gradient-to-r from-blue-950/40 to-slate-950 border-blue-500/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{isMatch ? "🌐" : "⚡"}</span>
                <h3 className="font-extrabold text-base text-white">
                  {isMatch ? "Matched Multiverse Proxy Route" : "Direct Pre-Rendered Static Route"}
                </h3>
              </div>
              <span className="text-xs font-black px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-amber-300">
                {isMatch ? "Proxy Route" : "Static 200 OK"}
              </span>
            </div>

            <p className="text-xs font-medium text-slate-300">
              {isMatch
                ? "This route forwards to the multi-language sub-proxy translation gateway with origin headers."
                : "This request resolves directly to pre-rendered HTML in the static out/ directory."}
            </p>

            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 font-mono text-xs font-bold text-amber-300 break-all">
              <span className="text-slate-500 block text-[10px] mb-0.5">Target Destination:</span>
              {destinationUrl}
            </div>
          </div>

          {/* Generated cURL */}
          <div className="collab-card p-6 bg-slate-950/90 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-extrabold text-white">
                  Generated cURL Command 🤖
                </h3>
              </div>
              <button
                onClick={handleCopyCurl}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-extrabold text-amber-300 flex items-center gap-1 cursor-pointer"
              >
                {copiedCurl ? "Copied! ⚡" : "Copy cURL 📋"}
              </button>
            </div>

            <CodeBlock language="bash" code={generatedCurl} />
          </div>
        </div>
      </div>
    </div>
  );
}
