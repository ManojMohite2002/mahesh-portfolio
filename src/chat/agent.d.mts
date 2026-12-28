import type { Fact } from "./knowledge.mjs";
export const modes: Record<string, string[]>;
export function action(q: string): { theme?: string; path?: string } | null;
export function plan(
  facts: Fact[],
  q: string,
  mode: string,
  previous: string[],
): Fact[];

export function groundedSentence(source: string, excerpt: unknown): string;
