import type { Fact } from "./knowledge.mjs";
export function resources(
  q: string,
  lang: string,
  catalog: { week: string; title: string; path: string }[],
): Fact[];
export function weeks(q: string): number[];
export function retrieveNotes(
  q: string,
  notes: unknown[],
  prior?: string,
): string;
