"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { tests } from "@/lib/data";
import { TestCard } from "./TestCard";

export function SearchTests() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tests;
    return tests.filter((test) =>
      [test.title, test.description, test.category].join(" ").toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section id="search" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/50 dark:text-white/50" size={20} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search personality, career, creativity..."
            className="h-14 w-full rounded-lg border border-ink/10 bg-white pl-12 pr-4 text-base font-semibold shadow-sm outline-none transition focus:focus-ring dark:border-white/10 dark:bg-white/5"
          />
        </label>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((test) => <TestCard test={test} key={test.id} compact />)}
      </div>
    </section>
  );
}
