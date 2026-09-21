"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  X,
  Zap,
  Shield,
  Sparkles,
  Flame,
  Volume2,
  CheckCircle2,
  ArrowRight,
  Cpu,
  Layers,
} from "lucide-react";
import { HERO_ROSTER, Hero } from "./HeroData";

interface SuitUpDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SuitUpDrawer({ isOpen, onClose }: SuitUpDrawerProps) {
  const [selectedSuit, setSelectedSuit] = useState<Hero>(HERO_ROSTER[0]);
  const [isEquipping, setIsEquipping] = useState(false);
  const [equippedSuitId, setEquippedSuitId] = useState<string>("iron-man");

  if (!isOpen) return null;

  const handleEquip = (hero: Hero) => {
    setIsEquipping(true);
    setSelectedSuit(hero);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(`Suiting up with ${hero.name}. ${hero.quote}`);
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
    setTimeout(() => {
      setEquippedSuitId(hero.id);
      setIsEquipping(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-slate-200">
        {/* Drawer Header */}
        <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#e62429] flex items-center justify-center text-white shadow-md">
              <Zap className="w-5 h-5 fill-amber-300 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black tracking-tight uppercase">SUIT UP ARMORY</h2>
                <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-amber-400 text-slate-950">
                  MARK 85 / WAYNETECH
                </span>
              </div>
              <p className="text-xs text-slate-300">Equip Multiverse armor &amp; deploy static docs</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Close Armory"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-6 space-y-6 flex-1">
          {/* Suit Selector Grid */}
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-slate-500 block mb-3">
              SELECT ARMOR / COMBAT SUIT
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {HERO_ROSTER.slice(0, 6).map((hero) => {
                const isSelected = selectedSuit.id === hero.id;
                const isEquipped = equippedSuitId === hero.id;
                return (
                  <button
                    key={hero.id}
                    onClick={() => handleEquip(hero)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? "bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-red-500/30"
                        : "bg-slate-50 text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl">{hero.avatar}</span>
                      {isEquipped && (
                        <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded bg-emerald-500 text-white">
                          EQUIPPED
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-black truncate">{hero.name}</p>
                      <span className="text-[10px] font-bold text-slate-500">{hero.universe}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Suit Specs */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{selectedSuit.avatar}</span>
                <div>
                  <h3 className="text-base font-black text-slate-900">{selectedSuit.name}</h3>
                  <span className="text-xs font-bold text-slate-500">{selectedSuit.alterEgo}</span>
                </div>
              </div>
              <span className={selectedSuit.badgeClass}>{selectedSuit.universe}</span>
            </div>

            {/* Quote Box */}
            <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 italic">
              &ldquo;{selectedSuit.quote}&rdquo;
            </div>

            {/* Arsenal Powers */}
            <div>
              <span className="text-[11px] font-black uppercase text-slate-500 block mb-1.5">
                ARSENAL &amp; SUIT CAPABILITIES
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedSuit.powers.map((p) => (
                  <span
                    key={p}
                    className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700"
                  >
                    ⚡ {p}
                  </span>
                ))}
              </div>
            </div>

            {/* Power Matrix */}
            <div>
              <span className="text-[11px] font-black uppercase text-slate-500 block mb-1.5">
                POWER MATRIX
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                <div className="p-2 rounded-lg bg-white border border-slate-200 flex justify-between">
                  <span className="text-slate-500">Strength:</span>
                  <span className="text-red-600">{selectedSuit.stats.strength}%</span>
                </div>
                <div className="p-2 rounded-lg bg-white border border-slate-200 flex justify-between">
                  <span className="text-slate-500">Speed:</span>
                  <span className="text-amber-600">{selectedSuit.stats.speed}%</span>
                </div>
                <div className="p-2 rounded-lg bg-white border border-slate-200 flex justify-between">
                  <span className="text-slate-500">Intellect:</span>
                  <span className="text-blue-600">{selectedSuit.stats.intelligence}%</span>
                </div>
                <div className="p-2 rounded-lg bg-white border border-slate-200 flex justify-between">
                  <span className="text-slate-500">Tech:</span>
                  <span className="text-emerald-600">{selectedSuit.stats.tech}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Drawer Footer Actions */}
        <div className="p-6 border-t border-slate-200 bg-white space-y-3">
          <Link
            href="/docs/quickstart"
            onClick={onClose}
            className="w-full py-3.5 px-4 rounded-xl bg-[#e62429] hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 transition-all"
          >
            <Zap className="w-4 h-4 text-amber-200 fill-amber-200" />
            <span>DEPLOY WITH {selectedSuit.name.toUpperCase()} (QUICKSTART)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            onClick={onClose}
            className="w-full py-2.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
          >
            Close Armory
          </button>
        </div>
      </div>
    </div>
  );
}
