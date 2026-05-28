"use client";

import { useEffect, useRef } from "react";
import type { ChatMessage, CustomerProfile } from "@/lib/types";
import MessageBubble from "./MessageBubble";

type Props = {
  messages: ChatMessage[];
  pending: boolean;
  onPickProfile?: (p: CustomerProfile) => void;
  onAskIdentity?: () => void;
};

export default function MessageList({
  messages,
  pending,
  onPickProfile,
  onAskIdentity,
}: Props) {
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, pending]);

  return (
    <div className="flex-1 space-y-3 overflow-y-auto px-3 py-5 sm:px-4">
      {messages.length === 0 && (
        <div className="mx-auto max-w-md animate-fade-up">
          <div className="glass-card-strong p-5 text-center">
            <div
              className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft"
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
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
            </div>
            <h2 className="text-base font-semibold text-ink">
              Mình có thể giúp gì cho bạn?
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Hỏi về lịch trình, visa, dịch thuật — hoặc bấm{" "}
              <span className="font-semibold text-danger">SOS</span> khi cần
              khẩn cấp.
            </p>
          </div>
        </div>
      )}
      {messages.map((m) => (
        <MessageBubble
          key={m.id}
          message={m}
          onPickProfile={onPickProfile}
          onAskIdentity={onAskIdentity}
        />
      ))}
      {pending && (
        <div className="flex w-full animate-fade-up justify-start">
          <div className="rounded-2xl rounded-bl-md border border-white/70 bg-white/90 px-4 py-2.5 shadow-card backdrop-blur-md">
            <span className="inline-flex gap-1">
              <span className="h-2 w-2 animate-bounce rounded-full bg-brand" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-aurora-sky [animation-delay:120ms]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-aurora-violet [animation-delay:240ms]" />
            </span>
          </div>
        </div>
      )}
      <div ref={endRef} />
    </div>
  );
}
