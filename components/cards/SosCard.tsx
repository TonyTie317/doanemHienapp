import type { SosCardPayload } from "@/lib/types";

function CallButton({ phone, label }: { phone: string; label: string }) {
  return (
    <a
      href={`tel:${phone.replace(/\s/g, "")}`}
      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-danger-gradient px-4 py-2 text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:shadow-[0_8px_24px_-8px_rgba(239,68,68,0.55)] active:scale-[0.97]"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z" />
      </svg>
      {label}
    </a>
  );
}

export default function SosCard({ payload }: { payload: SosCardPayload }) {
  return (
    <section
      aria-label="Thông tin khẩn cấp"
      className="overflow-hidden rounded-2xl border border-danger/30 bg-gradient-to-br from-danger-soft via-white to-rose-50 shadow-card"
    >
      <header className="flex items-center gap-3 border-b border-danger/15 bg-white/60 px-4 py-3 backdrop-blur-md">
        <span
          className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl bg-danger-gradient text-white shadow-soft"
          aria-hidden
        >
          <span className="absolute inset-0 animate-ping rounded-xl bg-danger/40" />
          <svg
            viewBox="0 0 24 24"
            className="relative h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-bold text-danger-dark">
            Thông tin khẩn cấp
          </h3>
          <p className="truncate text-xs text-ink-muted">
            {payload.tour.countryName} · {payload.tour.name}
          </p>
        </div>
      </header>

      <div className="space-y-2.5 p-4">
        <Block
          icon="building"
          title="Hotline IMOS DH Group"
          subtitle={payload.imos.name}
          phone={payload.imos.phone}
        />
        <Block
          icon="user"
          title="Hướng dẫn viên đoàn"
          subtitle={payload.guide.name}
          phone={payload.guide.phone}
        />
        {payload.embassy ? (
          <Block
            icon="flag"
            title={`Đại sứ quán VN tại ${payload.tour.countryName}`}
            subtitle={`${payload.embassy.city} · ${payload.embassy.address}`}
            phone={payload.embassy.phone}
          />
        ) : (
          <div className="rounded-xl border border-dashed border-danger/30 bg-white/70 p-3 text-sm text-ink-muted">
            Chưa có dữ liệu Đại sứ quán Việt Nam tại {payload.tour.countryName} —
            vui lòng gọi hotline IMOS.
          </div>
        )}
      </div>
    </section>
  );
}

function BlockIcon({ name }: { name: "building" | "user" | "flag" }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (name === "building")
    return (
      <svg {...common} className="h-4 w-4">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" />
      </svg>
    );
  if (name === "user")
    return (
      <svg {...common} className="h-4 w-4">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    );
  return (
    <svg {...common} className="h-4 w-4">
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <line x1="4" y1="22" x2="4" y2="15" />
    </svg>
  );
}

function Block({
  icon,
  title,
  subtitle,
  phone,
}: {
  icon: "building" | "user" | "flag";
  title: string;
  subtitle: string;
  phone: string;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-white/80 bg-white/95 p-3 shadow-sm backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-start gap-3">
        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-danger-soft text-danger-dark">
          <BlockIcon name={icon} />
        </span>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-ink">{title}</div>
          <div className="truncate text-xs text-ink-muted">{subtitle}</div>
          <div className="mt-0.5 font-mono text-sm font-medium text-ink">
            {phone}
          </div>
        </div>
      </div>
      <CallButton phone={phone} label="Gọi ngay" />
    </div>
  );
}
