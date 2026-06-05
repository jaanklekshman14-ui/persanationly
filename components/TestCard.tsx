import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame, Share2, Timer } from "lucide-react";
import { Test } from "@/lib/types";

export function TestCard({ test, compact = false }: { test: Test; compact?: boolean }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-ink/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:border-white/10 dark:bg-white/5">
      <div className={compact ? "relative h-32" : "relative h-44"}>
        <Image src={test.image} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
        <div className="absolute left-3 top-3 rounded-md bg-white/90 px-2 py-1 text-xs font-bold text-ink">
          {test.category}
        </div>
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center gap-3 text-xs font-semibold text-ink/60 dark:text-white/60">
          <span className="inline-flex items-center gap-1"><Timer size={14} />{test.duration}</span>
          <span className="inline-flex items-center gap-1"><Share2 size={14} />{test.sharedCount.toLocaleString()}</span>
          {test.trending ? <span className="inline-flex items-center gap-1 text-coral"><Flame size={14} />Hot</span> : null}
        </div>
        <h3 className="text-lg font-black leading-tight">{test.title}</h3>
        {!compact ? <p className="mt-2 line-clamp-2 text-sm text-ink/70 dark:text-white/70">{test.description}</p> : null}
        <Link href={`/test/${test.slug}`} className="mt-4 inline-flex items-center gap-2 rounded-md bg-ink px-3 py-2 text-sm font-bold text-mist transition group-hover:bg-teal dark:bg-mist dark:text-ink">
          Start test <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
