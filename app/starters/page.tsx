"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Film,
  Sparkles,
  ArrowRight,
  Star,
  ExternalLink,
  ChevronRight,
  Play,
  Calendar,
  Users,
  Clapperboard,
  Tv,
  Zap,
} from "lucide-react";
import { MOVIE_SLATE, MovieSlate } from "@/components/HeroData";
import { MarvelLogo, DcLogo } from "@/components/HeroBadges";

export default function MoviesPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Marvel" | "DC">("All");
  const [activeMovie, setActiveMovie] = useState<MovieSlate>(MOVIE_SLATE[0]);

  const filteredMovies = MOVIE_SLATE.filter(
    (m) => selectedCategory === "All" || m.universe === selectedCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-6">
        <Link href="/" className="hover:text-blue-700 transition-colors">
          Multiverse Hub
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 font-extrabold">Movies &amp; TV Slate 🎬</span>
      </div>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-800 font-black text-xs">
          <Film className="w-3.5 h-3.5 text-[#e62429]" />
          <span>Marvel Studios × DC Studios Cinematic Slate</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 uppercase">
          Cinematic Universe &amp; Movie Archives 🎬
        </h1>
        <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
          Journey into the cosmic depths of the mighty Marvel Cinematic Universe and DC Studios. Explore upcoming theatrical blockbusters, trailers, and lore guides.
        </p>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 pt-2">
          {(["All", "Marvel", "DC"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase transition-all cursor-pointer ${
                selectedCategory === cat
                  ? cat === "Marvel"
                    ? "bg-[#e62429] text-white shadow-sm"
                    : cat === "DC"
                    ? "bg-[#004f9f] text-white shadow-sm"
                    : "bg-slate-900 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat === "All" ? "⚡ ALL MOVIES" : cat === "Marvel" ? "🔴 MARVEL STUDIOS" : "🔵 DC STUDIOS"}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Movie Spotlight Banner */}
      <div className="mb-14 rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-lg flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="space-y-4 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black px-2.5 py-1 rounded-md bg-slate-900 text-amber-300 uppercase tracking-wider">
              {activeMovie.badge}
            </span>
            <span className="text-xs font-bold text-slate-500">• Release Year: {activeMovie.releaseYear}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight">
            {activeMovie.title}
          </h2>

          <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
            {activeMovie.synopsis}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-bold">
            <div className="flex items-center gap-2 text-slate-700 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <Clapperboard className="w-4 h-4 text-blue-600" />
              <span>Director: {activeMovie.director}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <Users className="w-4 h-4 text-red-600" />
              <span className="truncate">Cast: {activeMovie.cast.join(", ")}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 w-full lg:w-auto shrink-0">
          <Link
            href="/docs/quickstart"
            className="px-6 py-3.5 rounded-xl bg-[#e62429] hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider shadow-md text-center flex items-center justify-center gap-2 transition-all"
          >
            <Zap className="w-4 h-4 text-amber-200 fill-amber-200" />
            <span>Read Movie Docs &amp; Canon</span>
          </Link>
          <Link
            href="/playground"
            className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider border border-slate-300 text-center transition-all"
          >
            Battle Arena Simulation ⚡
          </Link>
        </div>
      </div>

      {/* Full Movie Slate Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {filteredMovies.map((movie) => (
          <div
            key={movie.id}
            onClick={() => setActiveMovie(movie)}
            className="hero-card overflow-hidden flex flex-col justify-between border border-slate-200 cursor-pointer group"
          >
            {/* Colored Header Banner */}
            <div className={`p-4 ${movie.headerBg} flex items-center justify-between`}>
              <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-black/40 text-white border border-white/20">
                {movie.badge}
              </span>
              <span className="text-2xl">{movie.icon}</span>
            </div>

            {/* Body */}
            <div className="p-6 flex-1 flex flex-col justify-between bg-white space-y-4">
              <div>
                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight group-hover:text-blue-700 transition-colors">
                  {movie.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium mt-1">
                  {movie.tagline}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">
                  🗓️ {movie.releaseYear} • {movie.heroName}
                </span>
                <span className="text-xs font-black text-[#e62429] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Inspect</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
