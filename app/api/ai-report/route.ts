import { NextResponse } from "next/server";
import { ResultProfile } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json()) as { testTitle?: string; result?: ResultProfile };
  const result = body.result;

  if (!result) {
    return NextResponse.json({ error: "Missing result" }, { status: 400 });
  }

  const report = [
    `${result.title} detailed analysis`,
    "",
    `Your ${body.testTitle ?? "PersonalityVerse"} profile suggests a pattern of ${result.strengths.slice(0, 2).join(" and ").toLowerCase()}. You are likely to feel most effective when your environment rewards ${result.careers[0]?.toLowerCase() ?? "purposeful work"}-style thinking and gives you room to build momentum.`,
    "",
    `Growth recommendations: ${result.recommendations.join(" ")}`,
    "",
    `Career direction: Explore roles like ${result.careers.join(", ")}. Look for teams that value your strengths while giving you gentle support around ${result.weaknesses[0]?.toLowerCase() ?? "blind spots"}.`
  ].join("\n");

  return NextResponse.json({ report });
}
