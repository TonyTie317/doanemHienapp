import type { CustomerProfile } from "@/lib/types";

function Row({
  label,
  value,
  icon,
}: {
  label: string;
  value?: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-surface-line/60 py-2.5 last:border-0">
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-dark">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[11px] font-medium uppercase tracking-wide text-ink-muted">
          {label}
        </div>
        <div className="truncate text-sm font-semibold text-ink">
          {value && value.length > 0 ? value : "—"}
        </div>
      </div>
    </div>
  );
}

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-4 w-4",
};

export default function CustomerProfileCard({
  payload,
}: {
  payload: CustomerProfile;
}) {
  const initials = payload.fullName
    .split(" ")
    .slice(-2)
    .map((s) => s[0])
    .join("")
    .toUpperCase();

  return (
    <section
      aria-label="Thông tin khách"
      className="glass-card-strong overflow-hidden"
    >
      <header className="flex items-center gap-3 border-b border-surface-line/60 bg-gradient-to-r from-brand-soft/60 to-transparent px-4 py-3">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-base font-bold text-white shadow-soft"
          aria-hidden
        >
          {initials || "?"}
        </div>
        <div className="min-w-0">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-brand-dark">
            Hồ sơ khách
          </div>
          <h3 className="truncate text-base font-semibold text-ink">
            {payload.fullName}
          </h3>
        </div>
      </header>
      <div className="px-4 py-2">
        <Row
          label="Số điện thoại"
          value={payload.phone}
          icon={
            <svg {...iconProps}>
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z" />
            </svg>
          }
        />
        <Row
          label="Số phòng"
          value={payload.roomNumber}
          icon={
            <svg {...iconProps}>
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          }
        />
        <Row
          label="Biển số xe"
          value={payload.busPlate}
          icon={
            <svg {...iconProps}>
              <path d="M5 17h14M5 17a2 2 0 0 1-2-2v-3l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5v3a2 2 0 0 1-2 2" />
              <circle cx="7.5" cy="17" r="1.5" />
              <circle cx="16.5" cy="17" r="1.5" />
            </svg>
          }
        />
        <Row
          label="HDV"
          value={payload.guideName}
          icon={
            <svg {...iconProps}>
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          }
        />
        <Row
          label="SĐT HDV"
          value={payload.guidePhone}
          icon={
            <svg {...iconProps}>
              <path d="M15.05 5A5 5 0 0 1 19 8.95M15.05 1A9 9 0 0 1 23 8.94m-1 7.98v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z" />
            </svg>
          }
        />
      </div>
    </section>
  );
}
