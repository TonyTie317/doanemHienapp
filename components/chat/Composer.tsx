"use client";

import { useState } from "react";
import SosButton from "./SosButton";

type Props = {
  onSubmit: (text: string) => void;
  onSos: () => void;
  pending: boolean;
};

export default function Composer({ onSubmit, onSos, pending }: Props) {
  const [text, setText] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || pending) return;
    onSubmit(trimmed);
    setText("");
  }

  const disabled = pending || text.trim().length === 0;

  return (
    <div className="sticky bottom-0 z-10 px-3 pb-3 pt-2 sm:px-4 sm:pb-4">
      <form
        onSubmit={handleSubmit}
        className="flex items-end gap-2 rounded-2xl border border-white/70 bg-white/90 p-2 shadow-glow backdrop-blur-xl"
      >
        <SosButton onClick={onSos} />
        <label htmlFor="chat-input" className="sr-only">
          Nhập câu hỏi
        </label>
        <textarea
          id="chat-input"
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e as unknown as React.FormEvent);
            }
          }}
          disabled={pending}
          placeholder="Hỏi bất kỳ điều gì… (Enter để gửi)"
          className="min-h-[44px] max-h-32 flex-1 resize-none rounded-xl border-0 bg-transparent px-3 py-2.5 text-sm placeholder:text-ink-soft focus:outline-none focus:ring-0 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={disabled}
          aria-label="Gửi tin nhắn"
          className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl bg-brand-gradient px-4 py-2 text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:shadow-glow active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:shadow-soft"
        >
          {pending ? (
            <svg
              className="h-5 w-5 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
            >
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="2.5"
                opacity="0.25"
              />
              <path
                d="M21 12a9 9 0 0 0-9-9"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M22 2 11 13" />
              <path d="m22 2-7 20-4-9-9-4 20-7z" />
            </svg>
          )}
        </button>
      </form>
    </div>
  );
}
