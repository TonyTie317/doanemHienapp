import { normalizeVi } from "@/lib/intent";
import type { Phrase } from "@/lib/types";

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const prev = new Array(b.length + 1);
  const curr = new Array(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

export function ratio(a: string, b: string): number {
  if (!a && !b) return 1;
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 1;
  return 1 - levenshtein(a, b) / maxLen;
}

export function lookupPhrase(text: string, phrases: Phrase[]): Phrase | null {
  const needle = normalizeVi(text);
  if (!needle) return null;
  let best: { p: Phrase; r: number } | null = null;
  for (const p of phrases) {
    const r = ratio(needle, p.normalizedVi);
    if (!best || r > best.r) best = { p, r };
  }
  if (best && best.r >= 0.8) return best.p;
  return null;
}

export function lookupPhraseByTarget(
  text: string,
  phrases: Phrase[]
): Phrase | null {
  const lowered = text.trim().toLowerCase();
  if (!lowered) return null;
  let best: { p: Phrase; r: number } | null = null;
  for (const p of phrases) {
    const r = ratio(lowered, p.target.toLowerCase());
    if (!best || r > best.r) best = { p, r };
  }
  if (best && best.r >= 0.8) return best.p;
  return null;
}
