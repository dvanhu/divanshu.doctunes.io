"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Menu,
  X,
  Zap,
  Film,
  BookOpen,
  Gamepad2,
  Newspaper,
  Shield,
  Layers,
  Sparkles,
} from "lucide-react";
import SearchModal from "./SearchModal";
import SuitUpDrawer from "./SuitUpDrawer";
import { MarvelLogo, DcLogo } from "./HeroBadges";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [suitDrawerOpen, setSuitDrawerOpen] = useState(false);

  const mainNav = [
    { name: "CHARACTERS", href: "/showcase" },
    { name: "COMICS & GUIDES", href: "/docs" },
    { name: "MOVIES & TV", href: "/starters" },
    { name: "GAMES & ARENA", href: "/playground" },
    { name: "NEWS & BUGLE", href: "/blog" },
    { name: "HERO RANKS", href: "/pricing" },
    { name: "SITEMAP (20 PAGES)", href: "/changelog" },
  ];

  return (
    <>
      {/* Top Stream Ticker (Exact Marvel / DC Style) */}
      <div className="w-full bg-[#111625] text-white border-b border-slate-800 text-[11px] font-bold py-1.5 px-4 text-center tracking-wider uppercase flex items-center justify-center gap-2 overflow-hidden shadow-xs">
        <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
        <span className="text-amber-400 font-black">OFFICIAL CROSSOVER:</span>
        <span className="truncate">STREAM X-MEN &apos;97, THE CAPED CRUSADER &amp; AVENGERS: DOOMSDAY (2026)</span>
        <span className="hidden sm:inline text-slate-400">•</span>
        <span className="hidden sm:inline text-emerald-400 font-extrabold">100% STATIC PRE-RENDERED</span>
      </div>

      {/* Main Crisp White Navbar (Exact DC.com & Marvel.com style) */}
      <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
            {/* Marvel x DC Official Logos */}
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-200 shadow-xs group-hover:border-slate-300 transition-all">
                <DcLogo className="h-7 w-7" />
                <span className="text-slate-400 font-black text-sm px-0.5">✕</span>
                <MarvelLogo className="h-7" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-lg sm:text-xl tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors uppercase">
                    MULTIVERSE
                  </span>
                  <span className="text-[9px] uppercase font-black tracking-widest px-1.5 py-0.5 rounded bg-red-100 text-red-600 border border-red-200">
                    OFFICIAL
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider hidden sm:inline">
                  DC Entertainment × Marvel Studios
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6">
              {mainNav.map((link) => {
                const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`py-1 text-xs font-black tracking-wider uppercase transition-colors border-b-2 ${
                      isActive
                        ? "text-blue-700 border-blue-700"
                        : "text-slate-700 hover:text-slate-950 border-transparent hover:border-slate-300"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions: Search + Suit Up CTA */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden md:inline">Search Multiverse</span>
                <kbd className="hidden md:inline px-1.5 py-0.5 text-[9px] font-mono font-bold bg-white text-slate-600 border border-slate-300 rounded shadow-2xs">
                  Ctrl+K
                </kbd>
              </button>

              <button
                onClick={() => setSuitDrawerOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#e62429] hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider shadow-sm hover:scale-105 transition-all cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 text-amber-200 fill-amber-200" />
                <span>SUIT UP 🚀</span>
              </button>

              {/* Mobile menu trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl bg-slate-100 text-slate-700 lg:hidden hover:bg-slate-200"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white p-4 space-y-3 shadow-lg">
            <div className="grid grid-cols-2 gap-2">
              {mainNav.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-black uppercase text-slate-800 hover:bg-slate-100 hover:text-blue-700"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setSuitDrawerOpen(true);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#e62429] text-white font-black text-xs uppercase shadow-sm cursor-pointer"
            >
              <Zap className="w-4 h-4 text-amber-200" />
              <span>OPEN SUIT UP ARMORY</span>
            </button>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Interactive Suit Up Drawer */}
      <SuitUpDrawer isOpen={suitDrawerOpen} onClose={() => setSuitDrawerOpen(false)} />
    </>
  );
}
