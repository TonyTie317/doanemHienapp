export const STOPWORDS_VI = new Set([
  "la", "gi", "cho", "toi", "minh", "co", "khong", "the", "nay", "kia", "do",
  "voi", "va", "thi", "ma", "o", "den", "tu", "ve", "duoc", "ban", "ai",
  "nhu", "the", "nao", "hay", "ho", "minh", "ne", "ne", "the", "vay",
  "phai", "khong", "phai", "hoac", "thoi",
]);

export function normalizeVi(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s/]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function tokenize(text: string): string[] {
  const normalized = normalizeVi(text);
  return normalized
    .split(/\s+/)
    .filter((tok) => tok.length > 0 && !STOPWORDS_VI.has(tok));
}

export function overlapScore(queryTokens: string[], keywords: string[]): number {
  if (queryTokens.length === 0) return 0;
  const querySet = new Set(queryTokens);
  // Flatten multi-word keywords (e.g. "van hoa") into individual tokens
  const keywordSet = new Set(
    keywords.flatMap((k) => normalizeVi(k).split(/\s+/).filter(Boolean))
  );
  let hits = 0;
  for (const tok of querySet) {
    if (keywordSet.has(tok)) hits++;
  }
  return hits / querySet.size;
}

export function containsAny(text: string, patterns: (string | RegExp)[]): boolean {
  return patterns.some((p) =>
    typeof p === "string" ? text.includes(p) : p.test(text)
  );
}
