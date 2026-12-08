"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  isClinic?: boolean;
}

export default function ThemeToggle({ isClinic = false }: ThemeToggleProps) {
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("theme");
    if (stored === "dark") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);

    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  if (!mounted) {
    return (
      <div
        className={`h-9 w-9 sm:h-10 sm:w-10 rounded-lg opacity-0 ${
          isClinic
            ? "border border-[#E7E5E4] dark:border-[#292524] bg-white dark:bg-[#1C1917]"
            : "border border-brand-border bg-brand-elevated"
        }`}
        aria-hidden="true"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className={`group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg transition-all focus:outline-none focus:ring-2 ${
        isClinic
          ? "border border-[#E7E5E4] dark:border-[#292524] bg-white dark:bg-[#1C1917] text-[#1C1917] dark:text-[#F5F5F4] hover:text-[#D97706] dark:hover:text-[#F59E0B] hover:border-amber-500/40 focus:ring-amber-500/30 shadow-sm"
          : "border border-slate-200 dark:border-brand-border bg-slate-50 dark:bg-brand-elevated text-slate-700 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 hover:border-primary-500/40 focus:ring-primary-500/30"
      }`}
    >
      {theme === "light" ? (
        <Moon className={`h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-200 group-hover:-rotate-12 ${
          isClinic ? "text-[#57534E] group-hover:text-[#D97706]" : "text-slate-700"
        }`} />
      ) : (
        <Sun className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400 transition-transform duration-200 group-hover:rotate-45" />
      )}
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}

