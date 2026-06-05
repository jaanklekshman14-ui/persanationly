"use client";

import { AnalyticsEvent, Test } from "./types";

const ADMIN_TESTS_KEY = "personalityverse-admin-tests";
const ANALYTICS_KEY = "personalityverse-analytics";

export function loadAdminTests(): Test[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(ADMIN_TESTS_KEY);
  return raw ? (JSON.parse(raw) as Test[]) : [];
}

export function saveAdminTests(tests: Test[]) {
  window.localStorage.setItem(ADMIN_TESTS_KEY, JSON.stringify(tests));
}

export function trackEvent(event: Omit<AnalyticsEvent, "createdAt">) {
  if (typeof window === "undefined") return;
  const current = getAnalytics();
  current.push({ ...event, createdAt: new Date().toISOString() });
  window.localStorage.setItem(ANALYTICS_KEY, JSON.stringify(current));
  void fetch("/api/analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(event)
  }).catch(() => undefined);
}

export function getAnalytics(): AnalyticsEvent[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(ANALYTICS_KEY);
  return raw ? (JSON.parse(raw) as AnalyticsEvent[]) : [];
}
