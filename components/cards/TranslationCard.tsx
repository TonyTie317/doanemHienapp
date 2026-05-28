import type { TranslationPayload } from "@/lib/types";

const LANG_NAME: Record<string, string> = {
  vi: "Tiếng Việt",
  en: "Tiếng Anh",
  ko: "Tiếng Hàn",
  ru: "Tiếng Nga",
};

const LANG_FLAG: Record<string, string> = {
  vi: "VN",
  en: "EN",
  ko: "KR",
  ru: "RU",
};

function LangChip({ code }: { code: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-flex h-5 min-w-[28px] items-center justify-center rounded-md bg-brand-soft px-1.5 text-[10px] font-bold text-brand-dark">
        {LANG_FLAG[code] ?? code.toUpperCase()}
      </span>
      <span className="text-xs text-ink-muted">
        {LANG_NAME[code] ?? code}
      </span>
    </span>
  );
}

export default function TranslationCard({
  payload,
}: {
  payload: TranslationPayload;
}) {
  return (
    <section
      aria-label="Bản dịch"
      className="glass-card-strong overflow-hidden"
    >
      <header className="flex items-center justify-between gap-2 border-b border-surface-line/60 bg-gradient-to-r from-aurora-violet/10 to-transparent px-4 py-3">
        <div className="flex items-center gap-2">
          <span
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-400 to-fuchsia-500 text-white shadow-soft"
            aria-hidden
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 8h14M9 4v4M5 8c0 5 5 8 5 8M14 14l-4-4M22 22l-4-9-4 9M16 19h4" />
            </svg>
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <LangChip code={payload.sourceLang} />
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 text-ink-soft"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
            <LangChip code={payload.targetLang} />
          </div>
        </div>
        {payload.auto && (
          <span className="pill bg-amber-100 text-amber-800">
            <svg
              viewBox="0 0 24 24"
              className="h-3 w-3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
            Bản dịch tự động
          </span>
        )}
      </header>
      <div className="space-y-2 p-4">
        <div className="rounded-xl border border-surface-line/70 bg-surface-alt/80 px-3 py-2.5 text-sm italic text-ink-muted">
          {payload.sourceText}
        </div>
        <div className="rounded-xl border border-brand/15 bg-gradient-to-br from-brand-soft to-white px-3 py-2.5">
          <div className="text-base font-semibold text-ink">
            {payload.targetText}
          </div>
          {payload.latin && (
            <div className="mt-1 text-xs italic text-brand-dark">
              {payload.latin}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
