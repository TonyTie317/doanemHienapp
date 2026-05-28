"use client";

export default function SosButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Khẩn cấp SOS"
      className="group relative inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-danger-gradient px-3 py-2 text-sm font-bold text-white shadow-soft transition-all duration-200 hover:shadow-[0_8px_24px_-8px_rgba(239,68,68,0.55)] active:scale-[0.96]"
    >
      <span className="absolute inset-0 -z-0 bg-white/0 transition-colors group-hover:bg-white/10" />
      <svg
        viewBox="0 0 24 24"
        className="relative h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
      <span className="relative">SOS</span>
    </button>
  );
}
