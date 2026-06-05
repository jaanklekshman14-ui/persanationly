"use client";

import { useState } from "react";
import { FileText, Loader2 } from "lucide-react";
import { ResultProfile, Test } from "@/lib/types";
import { trackEvent } from "@/lib/storage";

export function AiReportPanel({ test, result }: { test: Test; result: ResultProfile }) {
  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    trackEvent({ type: "ai_report_requested", testId: test.id, resultType: result.personalityType });
    const response = await fetch("/api/ai-report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ testTitle: test.title, result })
    });
    const data = (await response.json()) as { report: string };
    setReport(data.report);
    setLoading(false);
  }

  return (
    <div className="rounded-lg border border-ink/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
      <div className="flex items-center gap-2">
        <FileText size={20} className="text-teal" />
        <h2 className="text-xl font-black">AI premium report</h2>
      </div>
      <p className="mt-2 text-sm leading-6 text-ink/70 dark:text-white/70">
        Generate a deeper analysis with growth recommendations and career suggestions.
      </p>
      <button
        onClick={generate}
        disabled={loading}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold px-4 py-3 font-black text-ink disabled:opacity-60"
      >
        {loading ? <Loader2 className="animate-spin" size={18} /> : <FileText size={18} />}
        {loading ? "Generating" : "Generate report"}
      </button>
      {report ? <div className="mt-4 whitespace-pre-line rounded-md bg-mist p-4 text-sm leading-6 dark:bg-ink">{report}</div> : null}
    </div>
  );
}
