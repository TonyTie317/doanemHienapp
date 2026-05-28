"use client";

import { useRouter } from "next/navigation";
import TourPicker from "@/components/tour/TourPicker";

export default function Home() {
  const router = useRouter();
  return (
    <main className="relative mx-auto min-h-[100dvh] max-w-2xl px-4 py-8 sm:py-12">
      {/* Decorative aurora blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-24 -left-16 h-72 w-72 rounded-full bg-aurora-sky/30 blur-3xl animate-aurora-shift" />
        <div className="absolute -top-10 right-0 h-64 w-64 rounded-full bg-aurora-peach/30 blur-3xl animate-aurora-shift [animation-delay:2s]" />
        <div className="absolute top-1/3 left-1/4 h-72 w-72 rounded-full bg-aurora-violet/25 blur-3xl animate-aurora-shift [animation-delay:4s]" />
      </div>

      <header className="mb-8">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-3 py-1.5 text-xs font-semibold text-brand-deep backdrop-blur-md shadow-soft">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
          </span>
          IMOS DH Group · Trợ lý AI
        </div>
        <h1 className="bg-gradient-to-br from-brand-deep via-brand-dark to-aurora-violet bg-clip-text text-3xl font-bold leading-tight tracking-tight text-transparent sm:text-4xl">
          Đồng hành cùng bạn
          <br />
          trên mọi hành trình outbound
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
          Hỏi visa, lịch trình, dịch thuật bằng tiếng Việt — hoặc bấm{" "}
          <span className="font-semibold text-danger">SOS</span> để được hỗ trợ
          khẩn cấp 24/7.
        </p>

        {/* Feature pills */}
        <ul className="mt-5 flex flex-wrap gap-2">
          {[
            { label: "FAQ & Lịch trình", color: "bg-brand-soft text-brand-deep" },
            { label: "Dịch thuật", color: "bg-accent-soft text-accent-dark" },
            { label: "SOS khẩn cấp", color: "bg-danger-soft text-danger-dark" },
            { label: "Gợi ý bản địa", color: "bg-emerald-50 text-emerald-700" },
          ].map((f) => (
            <li
              key={f.label}
              className={`pill ${f.color}`}
            >
              {f.label}
            </li>
          ))}
        </ul>
      </header>

      <section>
        <h2 className="mb-3 px-1 text-sm font-semibold text-ink">
          Chọn tour của bạn
        </h2>
        <TourPicker
          onPick={(t) => router.push(`/chat?tourId=${encodeURIComponent(t.id)}`)}
        />
      </section>

      <footer className="mt-10 text-center text-xs text-ink-soft">
        <p>Demo prototype · Dữ liệu mock</p>
        <p className="mt-1">© IMOS DH Group</p>
      </footer>
    </main>
  );
}
