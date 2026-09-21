"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Shield,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Volume2,
  Zap,
  Flame,
  Star,
  Swords,
} from "lucide-react";
import { HERO_ROSTER, Hero } from "@/components/HeroData";
import { MarvelLogo, DcLogo } from "@/components/HeroBadges";

export default function ShowcasePage() {
  const [selectedUniverse, setSelectedUniverse] = useState<"All" | "Marvel" | "DC">("All");
  const [activeHero, setActiveHero] = useState<Hero>(HERO_ROSTER[0]);
  const [speakingHeroId, setSpeakingHeroId] = useState<string | null>(null);

  const filteredHeroes = HERO_ROSTER.filter(
    (h) => selectedUniverse === "All" || h.universe === selectedUniverse
  );

  const playQuote = (hero: Hero) => {
    setSpeakingHeroId(hero.id);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(hero.quote);
      utterance.pitch = hero.universe === "Marvel" ? 0.95 : 0.85;
      utterance.rate = 0.95;
      utterance.onend = () => setSpeakingHeroId(null);
      utterance.onerror = () => setSpeakingHeroId(null);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setSpeakingHeroId(null), 1500);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-6">
        <Link href="/" className="hover:text-blue-700 transition-colors">
          Multiverse Hub
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 font-extrabold">Hall of Heroes &amp; Character Vault 🏛️</span>
      </div>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-800 font-black text-xs">
          <Shield className="w-3.5 h-3.5 text-blue-600" />
          <span>Multiverse Character Vault &amp; Armor Archives</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 uppercase">
          Hall of Heroes &amp; Character Roster 🏛️
        </h1>
        <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
          Inspect superhero combat capabilities, origin canon, power matrices, and iconic dialogues across Marvel Studios and DC Entertainment.
        </p>

        {/* Universe Filter Pills */}
        <div className="flex items-center justify-center gap-2 pt-2">
          {(["All", "Marvel", "DC"] as const).map((uni) => (
            <button
              key={uni}
              onClick={() => setSelectedUniverse(uni)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase transition-all cursor-pointer ${
                selectedUniverse === uni
                  ? uni === "Marvel"
                    ? "bg-[#e62429] text-white shadow-sm"
                    : uni === "DC"
                    ? "bg-[#004f9f] text-white shadow-sm"
                    : "bg-slate-900 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {uni === "All" ? "⚡ ALL HEROES" : uni === "Marvel" ? "🔴 MARVEL HEROES" : "🔵 DC HEROES"}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Hero Detailed Dossier */}
      <div className="mb-14 rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-lg space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-slate-200 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-4xl shadow-xs">
              {activeHero.avatar}
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{activeHero.name}</h2>
                <span className={activeHero.badgeClass}>{activeHero.universe}</span>
              </div>
              <p className="text-xs font-bold text-slate-500">Alter Ego: {activeHero.alterEgo} • Canon: {activeHero.source}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => playQuote(activeHero)}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase flex items-center gap-2 shadow-xs cursor-pointer transition-all"
            >
              <Volume2 className="w-4 h-4 text-amber-300" />
              <span>{speakingHeroId === activeHero.id ? "Playing..." : "Play Quote"}</span>
            </button>
            <Link
              href="/playground"
              className="px-4 py-2.5 rounded-xl bg-[#e62429] hover:bg-red-700 text-white font-black text-xs uppercase flex items-center gap-1.5 shadow-xs transition-all"
            >
              <Swords className="w-4 h-4 text-amber-200" />
              <span>Battle Arena</span>
            </Link>
          </div>
        </div>

        {/* Hero Bio */}
        <p className="text-sm text-slate-700 leading-relaxed font-medium">
          {activeHero.bio}
        </p>

        {/* Quote Box */}
        <div className="p-4 rounded-xl bg-amber-50 border-l-4 border-amber-500">
          <span className="text-xs font-black text-amber-800 block mb-1 uppercase tracking-wider">
            💬 Iconic Dialogue:
          </span>
          <blockquote className="text-base sm:text-lg font-black text-slate-900 italic">
            &ldquo;{activeHero.quote}&rdquo;
          </blockquote>
        </div>

        {/* Arsenal & Powers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2">Arsenal &amp; Superpowers</h3>
            <div className="flex flex-wrap gap-2">
              {activeHero.powers.map((p) => (
                <span
                  key={p}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800 shadow-2xs"
                >
                  ⚡ {p}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2">Power Matrix Radar</h3>
            <div className="grid grid-cols-2 gap-2 text-xs font-bold">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500">Strength:</span>
                <span className="text-red-600 font-black">{activeHero.stats.strength}%</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500">Speed:</span>
                <span className="text-amber-600 font-black">{activeHero.stats.speed}%</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500">Intellect:</span>
                <span className="text-blue-600 font-black">{activeHero.stats.intelligence}%</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500">Tech:</span>
                <span className="text-emerald-600 font-black">{activeHero.stats.tech}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {filteredHeroes.map((hero) => (
          <div
            key={hero.id}
            onClick={() => {
              setActiveHero(hero);
              playQuote(hero);
            }}
            className="hero-card p-6 flex flex-col justify-between border border-slate-200 cursor-pointer group bg-white"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                  {hero.avatar}
                </div>
                <span className={hero.badgeClass}>{hero.universe}</span>
              </div>

              <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-700 transition-colors">
                {hero.name}
              </h3>
              <p className="text-xs font-bold text-slate-500 mb-3">{hero.alterEgo}</p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                {hero.bio}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-black text-amber-800 truncate max-w-[200px] italic">
                &ldquo;{hero.quote}&rdquo;
              </span>
              <span className="text-xs font-black text-blue-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Dossier</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
