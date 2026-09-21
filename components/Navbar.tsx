"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sparkles,
  Search,
  Menu,
  X,
  ArrowRight,
  Shield,
  Zap,
  Globe2,
  Layers,
  FileText,
  Flame,
} from "lucide-react";
import SearchModal from "./SearchModal";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { name: "Hero Manuals 📖", href: "/docs" },
    { name: "Hero Suits 🛡️", href: "/starters" },
    { name: "Battle Arena ⚡", href: "/playground" },
    { name: "Hall of Heroes 🏛️", href: "/showcase" },
    { name: "Hero Ranks 💎", href: "/pricing" },
    { name: "Daily Bugle 📰", href: "/blog" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-xl transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 gap-3">
            {/* Marvel x DC Official Collab Logo */}
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-700 shadow-lg group-hover:scale-105 transition-transform">
                <span className="marvel-badge text-xs px-2 py-0.5 rounded shadow-sm">
                  MARVEL
                </span>
                <span className="text-amber-400 font-extrabold text-xs">✕</span>
                <span className="dc-badge text-xs px-2 py-0.5 rounded shadow-sm">
                  DC
                </span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-red-500 via-amber-400 to-blue-500 bg-clip-text text-transparent">
                    Multiverse Hub
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Doomsday 2026
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-semibold -mt-1 hidden sm:inline">
                  Official Superhero Documentation Platform
                </span>
              </div>
            </Link>

            {/* Desktop Nav Items */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      isActive
                        ? "text-amber-300 bg-slate-800/90 border border-amber-500/40 shadow-inner"
                        : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                    }`}
                  >
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Buttons */}
            <div className="flex items-center gap-2.5">
              {/* Search trigger button */}
              <button
                onClick={() => setSearchOpen(true)}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:border-amber-400 transition-all text-xs font-bold"
              >
                <Search className="w-3.5 h-3.5 text-amber-400" />
                <span>Search 20 Multiverse Pages...</span>
                <kbd className="px-1.5 py-0.5 text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-600 rounded">
                  Ctrl+K
                </kbd>
              </button>

              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Suit Up Quickstart CTA */}
              <Link
                href="/docs/quickstart"
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-extrabold text-xs shadow-lg shadow-red-600/30 hover:scale-105 transition-all"
              >
                <Zap className="w-3.5 h-3.5 text-amber-200 fill-amber-200" />
                <span>Suit Up 🚀</span>
              </Link>

              {/* Mobile menu trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-300 hover:text-white lg:hidden hover:bg-slate-800"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-800 bg-slate-950/95 p-4 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setSearchOpen(true);
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-xs font-bold"
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-amber-400" />
                <span>Search 20 Multiverse Pages...</span>
              </div>
              <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-800 text-slate-300 rounded">
                Ctrl+K
              </kbd>
            </button>

            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-slate-200 hover:bg-slate-800"
                >
                  <span>{link.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
