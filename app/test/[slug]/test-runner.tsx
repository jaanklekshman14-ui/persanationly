"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { scoreTest } from "@/lib/data";
import { trackEvent } from "@/lib/storage";
import { Test } from "@/lib/types";

export function TestRunner({ test }: { test: Test }) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const question = test.questions[index];
  const progress = Math.round(((index + 1) / test.questions.length) * 100);
  const selected = answers[index];
  const canContinue = Boolean(selected);

  useEffect(() => {
    trackEvent({ type: "test_started", testId: test.id });
  }, [test.id]);

  function choose(answerId: string) {
    setAnswers((current) => {
      const copy = [...current];
      copy[index] = answerId;
      return copy;
    });
  }

  function next() {
    if (!canContinue) return;
    if (index < test.questions.length - 1) {
      setIndex(index + 1);
      return;
    }
    const result = scoreTest(test, answers);
    trackEvent({ type: "test_completed", testId: test.id, resultType: result.personalityType });
    const encoded = encodeURIComponent(answers.join(","));
    router.push(`/results/${test.slug}?answers=${encoded}`);
  }

  return (
    <main className="mx-auto grid min-h-[calc(100vh-66px)] max-w-4xl place-items-center px-4 py-10 sm:px-6">
      <section className="w-full rounded-lg border border-ink/10 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/5 sm:p-8">
        <div className="mb-8">
          <div className="flex items-center justify-between gap-4 text-sm font-bold text-ink/60 dark:text-white/60">
            <span>{test.category}</span>
            <span>{index + 1} / {test.questions.length}</span>
          </div>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-ink/10 dark:bg-white/10">
            <div className="h-full rounded-full bg-teal transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
          >
            <p className="text-sm font-black uppercase tracking-[0.16em] text-coral">{test.title}</p>
            <h1 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">{question.question}</h1>
            <div className="mt-8 grid gap-3">
              {question.answers.map((answer) => (
                <button
                  key={answer.id}
                  onClick={() => choose(answer.id)}
                  className={`rounded-lg border p-4 text-left font-bold transition ${selected === answer.id ? "border-teal bg-teal text-white" : "border-ink/10 bg-mist hover:border-teal dark:border-white/10 dark:bg-ink"}`}
                >
                  {answer.answerText}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex justify-between">
          <button
            onClick={() => setIndex(Math.max(0, index - 1))}
            disabled={index === 0}
            className="inline-flex items-center gap-2 rounded-md border border-ink/10 px-4 py-3 font-black disabled:opacity-40 dark:border-white/10"
          >
            <ArrowLeft size={18} /> Back
          </button>
          <button
            onClick={next}
            disabled={!canContinue}
            className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-3 font-black text-mist disabled:opacity-40 dark:bg-mist dark:text-ink"
          >
            {index === test.questions.length - 1 ? "See results" : "Next"} <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </main>
  );
}
