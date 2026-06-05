import { notFound } from "next/navigation";
import { getRelatedTests, getTest, scoreTest } from "@/lib/data";
import { SharePanel } from "@/components/SharePanel";
import { TestCard } from "@/components/TestCard";
import { AiReportPanel } from "./report-panel";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const test = getTest(slug);
  return {
    title: test ? `${test.title} Results` : "Results",
    description: "View your PersonalityVerse result, share a result card, and generate an optional detailed AI report."
  };
}

export default async function ResultsPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ answers?: string }> }) {
  const { slug } = await params;
  const { answers } = await searchParams;
  const test = getTest(slug);
  if (!test) notFound();
  const answerIds = answers ? decodeURIComponent(answers).split(",") : [];
  const result = scoreTest(test, answerIds);
  const related = getRelatedTests(test).length ? getRelatedTests(test) : [];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.16em] text-teal">Your result</p>
          <h1 className="mt-2 text-5xl font-black leading-none">{result.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/75 dark:text-white/75">{result.description}</p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <ResultList title="Strengths" items={result.strengths} tone="teal" />
            <ResultList title="Weaknesses" items={result.weaknesses} tone="coral" />
            <ResultList title="Best careers" items={result.careers} tone="gold" />
            <ResultList title="Famous people" items={result.famousPeople} tone="plum" />
          </div>

          <div className="mt-6 rounded-lg border border-ink/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
            <h2 className="text-2xl font-black">Personalized recommendations</h2>
            <ul className="mt-4 grid gap-3">
              {result.recommendations.map((item) => (
                <li key={item} className="rounded-md bg-mist p-3 font-semibold dark:bg-ink">{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="space-y-5">
          <SharePanel test={test} result={result} />
          <AiReportPanel test={test} result={result} />
        </aside>
      </section>

      <section className="mt-12">
        <div className="mb-6">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-coral">Related tests</p>
          <h2 className="text-3xl font-black">Keep exploring</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {(related.length ? related : [test]).map((item) => <TestCard key={item.id} test={item} compact />)}
        </div>
      </section>
    </main>
  );
}

function ResultList({ title, items, tone }: { title: string; items: string[]; tone: "teal" | "coral" | "gold" | "plum" }) {
  const color = {
    teal: "bg-teal",
    coral: "bg-coral",
    gold: "bg-gold text-ink",
    plum: "bg-plum"
  }[tone];

  return (
    <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
      <h2 className="text-xl font-black">{title}</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className={`rounded-md px-3 py-2 text-sm font-black text-white ${color}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
