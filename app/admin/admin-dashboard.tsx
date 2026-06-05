"use client";

import { FormEvent, useMemo, useState } from "react";
import { BarChart3, Edit3, Lock, Plus, Save, Trash2 } from "lucide-react";
import { categories, tests as seededTests } from "@/lib/data";
import { getAnalytics, loadAdminTests, saveAdminTests } from "@/lib/storage";
import { Category, Test } from "@/lib/types";

const ADMIN_KEY = "personalityverse-admin-unlocked";

export function AdminDashboard() {
  const [unlocked, setUnlocked] = useState(() => typeof window !== "undefined" && sessionStorage.getItem(ADMIN_KEY) === "true");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [customTests, setCustomTests] = useState<Test[]>(() => loadAdminTests());
  const [editing, setEditing] = useState<Test | null>(null);
  const analytics = useMemo(() => getAnalytics(), [unlocked, customTests]);
  const allTests = [...seededTests, ...customTests];

  async function login(event: FormEvent) {
    event.preventDefault();
    if (!password.trim()) {
      setMessage("Enter the admin password configured in Vercel.");
      return;
    }
    const response = await fetch("/api/admin-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    if (!response.ok) {
      setMessage("Incorrect admin password.");
      return;
    }
    sessionStorage.setItem(ADMIN_KEY, "true");
    setUnlocked(true);
  }

  function saveTest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title") ?? "");
    const category = String(form.get("category") ?? "Personality") as Category;
    const description = String(form.get("description") ?? "");
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const next: Test = editing ?? {
      id: `custom-${Date.now()}`,
      slug,
      title,
      description,
      category,
      image: "/personality-cosmos.svg",
      duration: "3 min",
      sharedCount: 0,
      questions: seededTests[0].questions.map((question) => ({ ...question, testId: `custom-${Date.now()}` })),
      results: seededTests[0].results
    };
    const updated = {
      ...next,
      title,
      slug,
      category,
      description,
      image: String(form.get("image") ?? next.image),
      duration: String(form.get("duration") ?? next.duration)
    };
    const saved = customTests.some((test) => test.id === updated.id)
      ? customTests.map((test) => (test.id === updated.id ? updated : test))
      : [...customTests, updated];
    setCustomTests(saved);
    saveAdminTests(saved);
    setEditing(null);
    event.currentTarget.reset();
  }

  function deleteTest(id: string) {
    const saved = customTests.filter((test) => test.id !== id);
    setCustomTests(saved);
    saveAdminTests(saved);
  }

  if (!unlocked) {
    return (
      <main className="mx-auto grid min-h-[calc(100vh-66px)] max-w-md place-items-center px-4">
        <form onSubmit={login} className="w-full rounded-lg border border-ink/10 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/5">
          <div className="mb-4 flex items-center gap-2">
            <Lock className="text-teal" />
            <h1 className="text-2xl font-black">Admin dashboard</h1>
          </div>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Admin password"
            className="h-12 w-full rounded-md border border-ink/10 bg-mist px-3 font-semibold outline-none focus:focus-ring dark:border-white/10 dark:bg-ink"
          />
          <button className="mt-4 w-full rounded-md bg-ink px-4 py-3 font-black text-mist dark:bg-mist dark:text-ink">
            Unlock
          </button>
          {message ? <p className="mt-3 text-sm font-semibold text-coral">{message}</p> : null}
        </form>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.16em] text-teal">Admin</p>
          <h1 className="text-4xl font-black">PersonalityVerse control room</h1>
        </div>
      </div>

      <section className="mt-8 grid gap-4 md:grid-cols-4">
        <Metric label="Total tests" value={String(allTests.length)} />
        <Metric label="Categories" value={String(categories.length)} />
        <Metric label="Analytics events" value={String(analytics.length)} />
        <Metric label="Completed tests" value={String(analytics.filter((event) => event.type === "test_completed").length)} />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[380px_1fr]">
        <form onSubmit={saveTest} className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
          <div className="mb-4 flex items-center gap-2">
            {editing ? <Edit3 size={20} className="text-coral" /> : <Plus size={20} className="text-teal" />}
            <h2 className="text-2xl font-black">{editing ? "Edit test" : "Create test"}</h2>
          </div>
          <AdminInput name="title" label="Title" defaultValue={editing?.title} required />
          <AdminInput name="description" label="Description" defaultValue={editing?.description} required />
          <AdminInput name="image" label="Image path" defaultValue={editing?.image ?? "/personality-cosmos.svg"} required />
          <AdminInput name="duration" label="Duration" defaultValue={editing?.duration ?? "3 min"} required />
          <label className="mb-3 block">
            <span className="mb-1 block text-sm font-black">Category</span>
            <select name="category" defaultValue={editing?.category ?? "Personality"} className="h-11 w-full rounded-md border border-ink/10 bg-mist px-3 font-semibold dark:border-white/10 dark:bg-ink">
              {categories.map((category) => <option key={category}>{category}</option>)}
            </select>
          </label>
          <button className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-ink px-4 py-3 font-black text-mist dark:bg-mist dark:text-ink">
            <Save size={18} /> Save test
          </button>
        </form>

        <div className="space-y-6">
          <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
            <h2 className="text-2xl font-black">Manage tests</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="border-b border-ink/10 dark:border-white/10">
                  <tr>
                    <th className="py-3">Title</th>
                    <th>Category</th>
                    <th>Shares</th>
                    <th>Source</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {allTests.map((test) => {
                    const custom = customTests.some((item) => item.id === test.id);
                    return (
                      <tr key={test.id} className="border-b border-ink/5 dark:border-white/5">
                        <td className="py-3 font-bold">{test.title}</td>
                        <td>{test.category}</td>
                        <td>{test.sharedCount.toLocaleString()}</td>
                        <td>{custom ? "Admin" : "Seed"}</td>
                        <td className="text-right">
                          <button onClick={() => setEditing(test)} className="mr-2 inline-grid h-9 w-9 place-items-center rounded-md border border-ink/10 dark:border-white/10" title="Edit" aria-label="Edit">
                            <Edit3 size={16} />
                          </button>
                          <button disabled={!custom} onClick={() => deleteTest(test.id)} className="inline-grid h-9 w-9 place-items-center rounded-md border border-ink/10 disabled:opacity-30 dark:border-white/10" title="Delete" aria-label="Delete">
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
            <div className="mb-4 flex items-center gap-2">
              <BarChart3 size={20} className="text-gold" />
              <h2 className="text-2xl font-black">Analytics</h2>
            </div>
            <div className="grid gap-2">
              {analytics.slice(-8).reverse().map((event, index) => (
                <div key={`${event.createdAt}-${index}`} className="rounded-md bg-mist p-3 text-sm font-semibold dark:bg-ink">
                  {event.type} {event.resultType ? `- ${event.resultType}` : ""} <span className="text-ink/50 dark:text-white/50">{new Date(event.createdAt).toLocaleString()}</span>
                </div>
              ))}
              {!analytics.length ? <p className="text-sm text-ink/60 dark:text-white/60">Analytics events appear after visitors start tests, complete tests, share results, or request reports.</p> : null}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
      <p className="text-sm font-black uppercase tracking-[0.12em] text-ink/50 dark:text-white/50">{label}</p>
      <p className="mt-2 text-3xl font-black">{value}</p>
    </div>
  );
}

function AdminInput({ name, label, defaultValue, required }: { name: string; label: string; defaultValue?: string; required?: boolean }) {
  return (
    <label className="mb-3 block">
      <span className="mb-1 block text-sm font-black">{label}</span>
      <input
        name={name}
        defaultValue={defaultValue}
        required={required}
        className="h-11 w-full rounded-md border border-ink/10 bg-mist px-3 font-semibold outline-none focus:focus-ring dark:border-white/10 dark:bg-ink"
      />
    </label>
  );
}
