import type { LocalSuggestion } from "@/lib/types";

const TYPE_LABEL: Record<LocalSuggestion["type"], string> = {
  food: "Ăn uống",
  shopping: "Mua sắm",
  pharmacy: "Hiệu thuốc",
};

const TYPE_STYLE: Record<
  LocalSuggestion["type"],
  { gradient: string; pill: string }
> = {
  food: {
    gradient: "from-orange-400 to-rose-500",
    pill: "bg-orange-100 text-orange-700",
  },
  shopping: {
    gradient: "from-fuchsia-400 to-pink-500",
    pill: "bg-fuchsia-100 text-fuchsia-700",
  },
  pharmacy: {
    gradient: "from-emerald-400 to-teal-500",
    pill: "bg-emerald-100 text-emerald-700",
  },
};

function TypeIcon({ type }: { type: LocalSuggestion["type"] }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-5 w-5",
  };
  if (type === "food")
    return (
      <svg {...common}>
        <path d="M3 11h18M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M6 11v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-8" />
        <path d="M9 4v2M15 4v2" />
      </svg>
    );
  if (type === "shopping")
    return (
      <svg {...common}>
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M10.5 20.5 3 13a4.95 4.95 0 0 1 7-7l1 1 1-1a4.95 4.95 0 0 1 7 7l-7.5 7.5a1 1 0 0 1-1.4 0z" />
      <path d="M8 8l8 8M12 4l-4 4" />
    </svg>
  );
}

export default function SuggestionList({ items }: { items: LocalSuggestion[] }) {
  return (
    <section
      aria-label="Gợi ý gần khách sạn"
      className="glass-card-strong overflow-hidden"
    >
      <header className="flex items-center gap-3 border-b border-surface-line/60 bg-gradient-to-r from-emerald-50 to-transparent px-4 py-3">
        <span
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-soft"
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
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        </span>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
            Gần khách sạn của bạn
          </div>
          <h3 className="text-base font-semibold text-ink">
            {items.length} gợi ý
          </h3>
        </div>
      </header>
      <ul className="space-y-2 p-3">
        {items.map((s) => {
          const style = TYPE_STYLE[s.type];
          return (
            <li
              key={s.id}
              className="flex items-start gap-3 rounded-xl border border-surface-line/70 bg-white/85 px-3 py-2.5 backdrop-blur-md transition-colors duration-200 hover:border-brand/30"
            >
              <span
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${style.gradient} text-white shadow-sm`}
                aria-hidden
              >
                <TypeIcon type={s.type} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-semibold text-ink">
                    {s.name}
                  </span>
                  <span className={`pill shrink-0 ${style.pill}`}>
                    {TYPE_LABEL[s.type]}
                  </span>
                </div>
                <div className="truncate text-xs text-ink-muted">
                  {s.address}
                </div>
                <div className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-ink-soft">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3 w-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  ~ {Math.round(s.distanceMeters)} m
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
