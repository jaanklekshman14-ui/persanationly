"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useTheme } from "next-themes";
import { Compass, Moon, Search, Shuffle, Sun, UserCog } from "lucide-react";
import { tests } from "@/lib/data";

export function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const randomHref = useMemo(() => `/test/${tests[Math.floor(Math.random() * tests.length)].slug}`, []);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-mist/90 backdrop-blur-xl dark:border-white/10 dark:bg-ink/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-black tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink text-mist dark:bg-mist dark:text-ink">
            <Compass size={20} />
          </span>
          PersonalityVerse
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          <Link className="rounded-md px-3 py-2 text-sm font-semibold hover:bg-ink/5 dark:hover:bg-white/10" href="/categories">
            Categories
          </Link>
          <Link className="rounded-md px-3 py-2 text-sm font-semibold hover:bg-ink/5 dark:hover:bg-white/10" href="/#popular">
            Popular
          </Link>
          <Link className="rounded-md px-3 py-2 text-sm font-semibold hover:bg-ink/5 dark:hover:bg-white/10" href="/#trending">
            Trending
          </Link>
        </nav>
        <div className="flex items-center gap-1">
          <Link aria-label="Search tests" title="Search tests" href="/#search" className="grid h-10 w-10 place-items-center rounded-md hover:bg-ink/5 dark:hover:bg-white/10">
            <Search size={19} />
          </Link>
          <Link aria-label="Random test" title="Random test" href={randomHref} className="grid h-10 w-10 place-items-center rounded-md hover:bg-ink/5 dark:hover:bg-white/10">
            <Shuffle size={19} />
          </Link>
          <Link aria-label="Admin dashboard" title="Admin dashboard" href="/admin" className="grid h-10 w-10 place-items-center rounded-md hover:bg-ink/5 dark:hover:bg-white/10">
            <UserCog size={19} />
          </Link>
          <button
            aria-label="Toggle theme"
            title="Toggle theme"
            className="grid h-10 w-10 place-items-center rounded-md hover:bg-ink/5 dark:hover:bg-white/10"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            {resolvedTheme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </div>
      </div>
    </header>
  );
}
