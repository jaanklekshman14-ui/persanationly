import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { categories, tests } from "@/lib/data";
import { SearchTests } from "@/components/SearchTests";
import { TestCard } from "@/components/TestCard";

export default function HomePage() {
  const featured = tests.find((test) => test.featured) ?? tests[0];
  const trending = tests.filter((test) => test.trending);
  const popular = tests.filter((test) => test.popular);
  const shared = [...tests].sort((a, b) => b.sharedCount - a.sharedCount).slice(0, 3);

  return (
    <main>
      <section className="relative overflow-hidden border-b border-ink/10 dark:border-white/10">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.05fr_.95fr] md:py-16 lg:px-8">
          <div className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-md bg-gold px-3 py-2 text-sm font-black text-ink">
              <Sparkles size={16} /> No signup. Start instantly.
            </div>
            <h1 className="max-w-3xl text-5xl font-black leading-none tracking-normal sm:text-6xl lg:text-7xl">
              PersonalityVerse
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/75 dark:text-white/75">
              Take modern personality tests for self-discovery, careers, leadership, relationships, creativity, productivity, and pure fun.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/test/${featured.slug}`} className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-3 font-black text-mist dark:bg-mist dark:text-ink">
                Take featured test <ArrowRight size={18} />
              </Link>
              <Link href="/categories" className="inline-flex items-center gap-2 rounded-md border border-ink/10 px-5 py-3 font-black dark:border-white/10">
                Browse categories
              </Link>
            </div>
          </div>
          <div className="relative min-h-[360px] overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft dark:border-white/10 dark:bg-white/5">
            <Image src={featured.image} alt="" fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            <div className="absolute inset-x-4 bottom-4 rounded-lg bg-white/90 p-4 text-ink backdrop-blur">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-teal">Daily featured test</p>
              <h2 className="mt-1 text-2xl font-black">{featured.title}</h2>
              <p className="mt-1 text-sm text-ink/70">{featured.description}</p>
            </div>
          </div>
        </div>
      </section>

      <SearchTests />

      <section id="trending" className="bg-white py-12 dark:bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.16em] text-coral">Trending</p>
              <h2 className="text-3xl font-black">Tests people are taking now</h2>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {trending.map((test) => <TestCard key={test.id} test={test} />)}
          </div>
        </div>
      </section>

      <section id="popular" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-teal">Popular</p>
          <h2 className="text-3xl font-black">Reliable crowd favorites</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {popular.map((test) => <TestCard key={test.id} test={test} />)}
        </div>
      </section>

      <section className="bg-ink py-12 text-mist dark:bg-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.16em] text-gold">Categories</p>
              <h2 className="text-3xl font-black">Choose your lens</h2>
            </div>
            <Link href="/categories" className="rounded-md bg-mist px-4 py-2 font-black text-ink">View all</Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link key={category} href={`/categories?category=${encodeURIComponent(category)}`} className="rounded-lg border border-white/10 bg-white/5 p-4 font-black transition hover:bg-white/10">
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-plum">Most shared</p>
          <h2 className="text-3xl font-black">Results worth posting</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {shared.map((test) => <TestCard key={test.id} test={test} compact />)}
        </div>
      </section>
    </main>
  );
}
