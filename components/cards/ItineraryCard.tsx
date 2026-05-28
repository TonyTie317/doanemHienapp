import type { ItineraryPayload } from "@/lib/types";

export default function ItineraryCard({ payload }: { payload: ItineraryPayload }) {
  return (
    <section
      aria-label="Lịch trình"
      className="glass-card-strong overflow-hidden"
    >
      <header className="border-b border-surface-line/60 bg-gradient-to-r from-brand-soft/60 to-transparent px-4 py-3">
        <div className="flex items-center gap-2">
          <span
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-soft"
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
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </span>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-brand-dark">
              Ngày {payload.dayIndex}
            </div>
            <h3 className="text-base font-semibold text-ink">{payload.title}</h3>
          </div>
        </div>
      </header>

      <div className="p-4">
        {payload.meetingPoint && (
          <div className="mb-3 flex items-start gap-2 rounded-xl border border-brand/15 bg-gradient-to-br from-brand-soft to-white px-3 py-2.5 text-sm">
            <svg
              viewBox="0 0 24 24"
              className="mt-0.5 h-4 w-4 shrink-0 text-brand-dark"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <div>
              <div className="font-semibold text-brand-deep">Tập trung</div>
              <div className="text-ink-muted">
                {payload.meetingPoint.time} — {payload.meetingPoint.location}
              </div>
            </div>
          </div>
        )}

        <ol className="relative space-y-3 border-l-2 border-dashed border-brand/20 pl-4">
          {payload.items.map((it, idx) => (
            <li key={idx} className="relative">
              <span className="absolute -left-[22px] top-1.5 inline-flex h-3 w-3 items-center justify-center rounded-full bg-brand-gradient ring-4 ring-white" />
              <div className="rounded-xl border border-surface-line/70 bg-white/80 px-3 py-2 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-brand-soft px-1.5 py-0.5 font-mono text-[11px] font-semibold text-brand-dark">
                    {it.time}
                  </span>
                  <span className="text-sm font-semibold text-ink">
                    {it.activity}
                  </span>
                </div>
                <div className="mt-0.5 text-xs text-ink-muted">{it.location}</div>
                {it.note && (
                  <div className="mt-1 text-xs italic text-ink-soft">
                    {it.note}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
