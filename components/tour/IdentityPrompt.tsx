"use client";

import { useState } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (identity: { kind: "phone" | "code"; value: string }) => void;
};

export default function IdentityPrompt({ open, onClose, onSubmit }: Props) {
  const [value, setValue] = useState("");
  const [kind, setKind] = useState<"phone" | "code">("phone");

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Xác nhận danh tính"
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-3 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md animate-fade-up rounded-2xl border border-white/70 bg-white p-5 shadow-glow"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="mb-4 flex items-start gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-soft"
            aria-hidden
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <div>
            <h2 className="text-base font-semibold text-ink">
              Xác nhận danh tính
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
              Nhập số điện thoại đã đăng ký tour hoặc mã định danh khách của bạn.
            </p>
          </div>
        </header>

        <div className="mb-3 flex gap-2 rounded-xl bg-surface-alt p-1">
          {(["phone", "code"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              className={`min-h-[40px] flex-1 cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 ${
                kind === k
                  ? "bg-white text-brand-dark shadow-sm"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {k === "phone" ? "Số điện thoại" : "Mã định danh"}
            </button>
          ))}
        </div>
        <label htmlFor="identity-input" className="sr-only">
          {kind === "phone" ? "Số điện thoại" : "Mã định danh"}
        </label>
        <input
          id="identity-input"
          type={kind === "phone" ? "tel" : "text"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={kind === "phone" ? "VD: 0901234567" : "VD: C-KR-001"}
          className="min-h-[44px] w-full rounded-xl border border-surface-line bg-white px-3 py-2.5 text-sm transition-colors duration-200 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
          autoFocus
        />
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] flex-1 cursor-pointer rounded-xl border border-surface-line bg-white px-3 py-2 text-sm font-semibold text-ink-muted transition-colors duration-200 hover:bg-surface-alt hover:text-ink"
          >
            Huỷ
          </button>
          <button
            type="button"
            onClick={() => {
              if (value.trim()) {
                onSubmit({ kind, value: value.trim() });
                setValue("");
              }
            }}
            disabled={value.trim().length === 0}
            className="min-h-[44px] flex-1 cursor-pointer rounded-xl bg-brand-gradient px-3 py-2 text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:shadow-glow active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:shadow-soft"
          >
            Xác nhận
          </button>
        </div>
      </div>
    </div>
  );
}
