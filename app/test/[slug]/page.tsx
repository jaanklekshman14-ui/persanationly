import { notFound } from "next/navigation";
import { getTest } from "@/lib/data";
import { TestRunner } from "./test-runner";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const test = getTest(slug);
  return {
    title: test?.title ?? "Test",
    description: test?.description
  };
}

export default async function TestPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const test = getTest(slug);
  if (!test) notFound();
  return <TestRunner test={test} />;
}
