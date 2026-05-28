"use client";

import { useEffect, useState } from "react";
import type { Tour } from "@/lib/types";

type Props = {
  onPick: (tour: Tour) => void;
};

const REGION_GRADIENTS: Record<string, string> = {
  default: "from-sky-400 to-blue-500",
  "Đông Nam Á": "from-emerald-400 to-teal-500",
  "Đông Á": "from-rose-400 to-pink-500",
  "Đông Âu": "from-indigo-400 to-violet-500",
  Nga: "from-indigo-400 to-violet-500",
  "Châu Âu": "from-amber-400 to-orange-500",
};

function regionGradient(region: string) {
  return REGION_GRADIENTS[region] ?? REGION_GRADIENTS.default;
}

export default function TourPicker({ onPick }: Props) {
  const [tours, setTours] = useState<Tour[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/tours")
      .then((r) => {
        if (!r.ok) throw new Error("network");
        return r.json();
      })
      .then((data: Tour[]) => setTours(data))
      .catch(() => setError("Không tải được danh sách tour."));
  }, []);

  if (error) {
    return (
      <div className="glass-card border-danger/30 bg-danger-soft/70 p-4 text-sm text-danger-dark">
        {error}
      </div>
    );
  }
  if (!tours) {
    return (
      <ul className="space-y-3">
        {[0, 1, 2].map((i) => (
          <li
            key={i}
            className="h-28 animate-pulse rounded-2xl bg-white/60"
          />
        ))}
      </ul>
    );
  }

  return (
    <ul className="space-y-3">
      {tours.map((t) => {
        const progress =
          t.totalDays > 0
            ? Math.min(100, Math.round((t.current_day_index / t.totalDays) * 100))
            : 0;
        return (
          <li key={t.id}>
            <button
              type="button"
              onClick={() => onPick(t)}
              className="group flex w-full cursor-pointer items-center gap-4 rounded-2xl border border-white/70 bg-white/85 p-4 text-left shadow-card backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-glow"
            >
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${regionGradient(
                  t.region
                )} text-white shadow-soft`}
                aria-hidden
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
                </svg>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-brand-dark">
                  <span>{t.countryName}</span>
                  <span className="text-ink-soft">·</span>
                  <span className="text-ink-muted">{t.region}</span>
                </div>
                <div className="mt-0.5 truncate text-[15px] font-semibold text-ink">
                  {t.name}
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-line/80">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand to-aurora-violet transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="shrink-0 text-[11px] font-medium text-ink-muted">
                    Ngày {t.current_day_index}/{t.totalDays}
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 shrink-0 text-ink-soft transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
