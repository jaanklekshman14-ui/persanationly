import { categories, tests } from "@/lib/data";
import { TestCard } from "@/components/TestCard";

export const metadata = {
  title: "Test Categories",
  description: "Browse PersonalityVerse tests by personality, career, entrepreneur, leadership, relationships, creativity, productivity, and entertainment."
};

export default async function CategoriesPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const selected = (await searchParams).category;
  const visible = selected ? tests.filter((test) => test.category === selected) : tests;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black">Test categories</h1>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <a
            key={category}
            href={`/categories?category=${encodeURIComponent(category)}`}
            className={`rounded-lg border p-4 font-black ${selected === category ? "border-teal bg-teal text-white" : "border-ink/10 bg-white dark:border-white/10 dark:bg-white/5"}`}
          >
            {category}
          </a>
        ))}
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {visible.map((test) => <TestCard key={test.id} test={test} />)}
      </div>
    </main>
  );
}
