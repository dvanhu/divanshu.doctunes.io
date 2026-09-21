"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Menu,
  X,
  Zap,
  Flame,
  Film,
  BookOpen,
  Gamepad2,
  Newspaper,
  Shield,
  Layers,
  Sparkles,
} from "lucide-react";
import SearchModal from "./SearchModal";
import ThemeToggle from "./ThemeToggle";
import { MarvelLogo, DcLogo } from "./HeroBadges";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const mainNav = [
    { name: "CHARACTERS", href: "/showcase", icon: Shield },
    { name: "COMICS & GUIDES", href: "/docs", icon: BookOpen },
    { name: "MOVIES & CINEMA", href: "/starters", icon: Film },
    { name: "GAMES & ARENA", href: "/playground", icon: Gamepad2 },
    { name: "NEWS & BUGLE", href: "/blog", icon: Newspaper },
    { name: "HERO RANKS", href: "/pricing", icon: Sparkles },
    { name: "SITEMAP (20 PAGES)", href: "/changelog", icon: Layers },
  ];

  return (
    <>
      {/* Top Stream Ticker */}
      <div className="w-full bg-slate-900 text-slate-100 dark:bg-[#070b14] border-b border-slate-800 text-[11px] font-bold py-1.5 px-4 text-center tracking-wider uppercase flex items-center justify-center gap-2 overflow-hidden shadow-sm">
        <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
        <span className="text-amber-400 font-black">OFFICIAL CROSSOVER:</span>
        <span className="truncate">STREAM X-MEN &apos;97, CAPED CRUSADER &amp; AVENGERS: DOOMSDAY (2026)</span>
        <span className="hidden sm:inline text-slate-500">•</span>
        <span className="hidden sm:inline text-emerald-400 font-extrabold">100% STATIC PRE-RENDERED</span>
      </div>

      <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#090d16]/95 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800 transition-colors shadow-xs">
        {/* Main Dual Brand Header Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
            {/* Marvel x DC Official Logos */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 group shrink-0">
              <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 p-1.5 sm:p-2 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xs group-hover:shadow-md transition-all">
                <MarvelLogo className="h-6 sm:h-7" />
                <span className="text-slate-400 dark:text-amber-400 font-black text-xs sm:text-sm px-0.5">✕</span>
                <DcLogo className="h-6 sm:h-7" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-base sm:text-xl tracking-tight text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-amber-300 transition-colors uppercase">
                    MULTIVERSE
                  </span>
                  <span className="text-[9px] uppercase font-black tracking-widest px-1.5 py-0.5 rounded-md bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-300 border border-red-200 dark:border-red-800">
                    COLLAB
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider hidden sm:inline">
                  Marvel Studios × DC Entertainment
                </span>
              </div>
            </Link>

            {/* Middle Search Bar */}
            <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
              <button
                onClick={() => setSearchOpen(true)}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-100/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-amber-400 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-all text-xs font-semibold shadow-inner"
              >
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-red-600 dark:text-amber-400" />
                  <span>Search Heroes, Movies, Comics, 20 Pages...</span>
                </div>
                <kbd className="px-2 py-0.5 text-[10px] font-mono font-bold bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-md shadow-xs">
                  Ctrl+K
                </kbd>
              </button>
            </div>

            {/* Right Action Icons & CTA */}
            <div className="flex items-center gap-2 sm:gap-3">
              <ThemeToggle />

              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 md:hidden hover:text-slate-900"
                aria-label="Search"
              >
                <Search className="w-4 h-4 text-red-600 dark:text-amber-400" />
              </button>

              <Link
                href="/docs/quickstart"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-md shadow-red-600/20 hover:scale-[1.02] transition-all"
              >
                <Zap className="w-3.5 h-3.5 text-amber-200 fill-amber-200" />
                <span>SUIT UP 🚀</span>
              </Link>

              {/* Mobile menu trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 lg:hidden hover:bg-slate-200"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Lower Categories Sub-Navigation */}
        <div className="hidden lg:block border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/80 dark:bg-slate-950/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center justify-between py-2.5">
              <div className="flex items-center gap-6 text-xs font-black tracking-wider uppercase">
                {mainNav.map((link) => {
                  const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`py-1 transition-all border-b-2 font-black ${
                        isActive
                          ? "text-red-600 dark:text-amber-300 border-red-600 dark:border-amber-400"
                          : "text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white border-transparent hover:border-slate-300 dark:hover:border-slate-600"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 text-xs font-bold text-slate-500 dark:text-slate-400">
                <span className="text-red-600 dark:text-red-400">#MarvelComics</span>
                <span className="text-slate-300 dark:text-slate-600">•</span>
                <span className="text-blue-600 dark:text-blue-400">#DCUniverse</span>
                <span className="text-slate-300 dark:text-slate-600">•</span>
                <span className="text-emerald-600 dark:text-emerald-400">#Doomsday2026</span>
              </div>
            </nav>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {mainNav.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-black uppercase text-slate-800 dark:text-slate-200 hover:bg-slate-100"
                >
                  <link.icon className="w-4 h-4 text-red-600 dark:text-amber-400" />
                  <span>{link.name}</span>
                </Link>
              ))}
            </div>

            <Link
              href="/docs/quickstart"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-black text-xs uppercase shadow-md"
            >
              <Zap className="w-4 h-4 text-amber-200" />
              <span>SUIT UP NOW (QUICKSTART)</span>
            </Link>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
