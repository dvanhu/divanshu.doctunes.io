"use client";

import React, { useEffect, useState } from "react";
import { Sun, Moon, Sparkles } from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className={`w-10 h-10 rounded-2xl bg-amber-100 border-2 border-slate-900 ${className}`} />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label="Toggle Bright Fun Theme and Dark Arcade Theme"
      className={`relative p-2.5 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_#0f172a] hover:shadow-[5px_5px_0px_#0f172a] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#0f172a] transition-all cursor-pointer font-bold ${
        theme === "dark"
          ? "bg-indigo-600 text-yellow-300 border-indigo-300 shadow-[3px_3px_0px_#818cf8]"
          : "bg-amber-300 text-slate-900 hover:bg-amber-400"
      } ${className}`}
      title={`Switch to ${theme === "dark" ? "☀️ Sunshine Mode" : "🌙 Night Arcade Mode"}`}
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 text-amber-300 animate-spin" style={{ animationDuration: "12s" }} />
      ) : (
        <div className="flex items-center gap-1">
          <Sun className="w-5 h-5 text-amber-900" />
        </div>
      )}
    </button>
  );
}
