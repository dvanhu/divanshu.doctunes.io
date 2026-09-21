"use client";

import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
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
      <div className={`w-9 h-9 rounded-xl bg-slate-800/40 dark:bg-slate-800/40 border border-slate-700/50 ${className}`} />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label="Toggle Dark and Light theme"
      className={`relative p-2 rounded-xl border transition-all duration-200 cursor-pointer ${
        theme === "dark"
          ? "bg-slate-900/80 border-slate-700/60 text-amber-400 hover:bg-slate-800 hover:border-slate-600 shadow-sm shadow-indigo-500/10"
          : "bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200 hover:border-slate-400 shadow-sm"
      } ${className}`}
      title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
    >
      {theme === "dark" ? (
        <Sun className="w-4 h-4 transition-transform duration-300 rotate-0 hover:rotate-45 text-amber-400" />
      ) : (
        <Moon className="w-4 h-4 transition-transform duration-300 -rotate-12 hover:rotate-0 text-slate-700" />
      )}
    </button>
  );
}
