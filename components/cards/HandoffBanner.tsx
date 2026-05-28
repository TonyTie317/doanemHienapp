import type { HandoffPayload } from "@/lib/types";

export default function HandoffBanner({ payload }: { payload: HandoffPayload }) {
  return (
    <section
      aria-label="Chuyển hướng tới điều hành viên"
      role="alert"
      className="overflow-hidden rounded-2xl border border-amber-300/60 bg-gradient-to-br from-amber-50 via-orange-50 to-white shadow-card"
    >
      <div className="flex items-start gap-3 p-4">
        <span
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-gradient text-white shadow-soft"
          aria-hidden
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-bold text-amber-900">
            Đang chuyển tới điều hành viên trực tour
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-amber-900/80">
            Yêu cầu của bạn đang được chuyển đến điều hành viên trực tour, vui
            lòng liên hệ hotline để được hỗ trợ trực tiếp.
          </p>
          <a
            href={`tel:${payload.hotline.phone.replace(/\s/g, "")}`}
            className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent-gradient px-4 py-2 text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:shadow-[0_8px_24px_-8px_rgba(249,115,22,0.55)] active:scale-[0.97]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z" />
            </svg>
            Gọi {payload.hotline.name}: {payload.hotline.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
