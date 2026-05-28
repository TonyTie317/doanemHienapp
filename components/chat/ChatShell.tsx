"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type {
  ChatMessage,
  ChatResponse,
  ChatSession,
  CustomerProfile,
  HandoffPayload,
  SosCardPayload,
  Tour,
} from "@/lib/types";
import { buildHandoff, shouldHandoff } from "@/modules/handoff";
import {
  appendMessage,
  incOutOfScope,
  loadSession,
  newMessageId,
  resetOutOfScope,
  saveSession,
  setIdentity,
} from "@/lib/session";
import Composer from "./Composer";
import MessageList from "./MessageList";
import IdentityPrompt from "@/components/tour/IdentityPrompt";

type ClientContext = {
  tour: Tour;
  sosPayload: SosCardPayload;
  imos: { name: string; phone: string };
};

type Props = {
  tour: Tour;
  client: ClientContext;
};

export default function ChatShell({ tour, client }: Props) {
  const [session, setSession] = useState<ChatSession>(() => ({
    tourId: tour.id,
    currentDayIndex: tour.current_day_index,
    outOfScopeStreak: 0,
    messages: [],
  }));
  const [pending, setPending] = useState(false);
  const [identityOpen, setIdentityOpen] = useState(false);
  const pendingRetryRef = useRef<string | null>(null);

  // Hydrate từ sessionStorage sau khi mount (tránh hydration mismatch)
  useEffect(() => {
    const saved = loadSession(tour.id, tour.current_day_index);
    if (saved.messages.length > 0 || saved.identity) {
      setSession(saved);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    saveSession(session);
  }, [session]);

  const handleSos = useCallback(() => {
    setSession((s) => {
      const user: ChatMessage = {
        id: newMessageId(),
        role: "user",
        kind: "text",
        payload: { text: "/sos" },
        createdAt: Date.now(),
      };
      const sos: ChatMessage = {
        id: newMessageId(),
        role: "assistant",
        kind: "sos",
        payload: client.sosPayload,
        createdAt: Date.now(),
      };
      return resetOutOfScope(appendMessage(appendMessage(s, user), sos));
    });
  }, [client.sosPayload]);

  const processResponse = useCallback(
    (res: ChatResponse) => {
      setSession((s) => {
        const assistantMsg: ChatMessage = {
          id: newMessageId(),
          role: "assistant",
          kind: res.kind as ChatMessage["kind"],
          payload:
            res.kind === "text" || res.kind === "apology"
              ? { text: res.text }
              : res.kind === "need_identity"
                ? { reason: res.reason }
                : (res as unknown as { payload: unknown }).payload,
          createdAt: Date.now(),
        };

        let next = appendMessage(s, assistantMsg);
        if (res.outOfScope === true) {
          next = incOutOfScope(next);
          if (shouldHandoff(next.outOfScopeStreak)) {
            const handoff = buildHandoff({
              name: client.imos.name,
              phone: client.imos.phone,
              note: undefined,
            });
            const banner: ChatMessage = {
              id: newMessageId(),
              role: "system",
              kind: "handoff",
              payload: handoff.payload as HandoffPayload,
              createdAt: Date.now(),
            };
            next = appendMessage(next, banner);
            next = resetOutOfScope(next);
          }
        } else {
          next = resetOutOfScope(next);
        }
        return next;
      });
    },
    [client.imos]
  );

  const sendToServer = useCallback(
    async (text: string, identity?: ChatSession["identity"]) => {
      setPending(true);
      try {
        const r = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ tourId: tour.id, message: text, identity }),
        });
        if (!r.ok) {
          processResponse({
            kind: "apology",
            text: "Có lỗi khi gọi máy chủ. Vui lòng thử lại.",
            outOfScope: true,
          });
          return;
        }
        const data = (await r.json()) as ChatResponse;
        processResponse(data);
      } catch {
        processResponse({
          kind: "apology",
          text: "Mất kết nối — vui lòng thử lại.",
          outOfScope: true,
        });
      } finally {
        setPending(false);
      }
    },
    [tour.id, processResponse]
  );

  const handleSubmit = useCallback(
    (text: string) => {
      const lowered = text.trim().toLowerCase();
      if (lowered.startsWith("/sos") || lowered === "sos") {
        handleSos();
        return;
      }
      setSession((s) => {
        const user: ChatMessage = {
          id: newMessageId(),
          role: "user",
          kind: "text",
          payload: { text },
          createdAt: Date.now(),
        };
        return appendMessage(s, user);
      });
      pendingRetryRef.current = text;
      void sendToServer(text, session.identity);
    },
    [handleSos, sendToServer, session.identity]
  );

  const handleIdentitySubmit = useCallback(
    (identity: { kind: "phone" | "code"; value: string }) => {
      setIdentityOpen(false);
      setSession((s) => setIdentity(s, identity));
      const last = pendingRetryRef.current ?? "tra cứu thông tin của tôi";
      void sendToServer(last, identity);
    },
    [sendToServer]
  );

  return (
    <div className="mx-auto flex h-[100dvh] max-w-3xl flex-col">
      <header className="sticky top-0 z-20 border-b border-white/60 bg-white/75 px-3 py-3 backdrop-blur-xl">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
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
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-brand-dark">
                <span>{tour.countryName}</span>
                <span className="text-ink-soft">·</span>
                <span className="text-ink-muted normal-case tracking-normal">
                  Ngày {tour.current_day_index}/{tour.totalDays}
                </span>
              </div>
              <h1 className="truncate text-sm font-semibold text-ink">
                {tour.name}
              </h1>
            </div>
          </div>
          <a
            href="/"
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-surface-line bg-white/80 px-3 py-1.5 text-xs font-semibold text-ink-muted shadow-sm transition-colors duration-200 hover:border-brand/40 hover:text-brand-dark"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M3 12a9 9 0 1 0 9-9" />
              <path d="M3 4v5h5" />
            </svg>
            Đổi tour
          </a>
        </div>
      </header>

      <MessageList
        messages={session.messages}
        pending={pending}
        onPickProfile={(p: CustomerProfile) =>
          processResponse({ kind: "profile", payload: p, outOfScope: false })
        }
        onAskIdentity={() => setIdentityOpen(true)}
      />

      <Composer onSubmit={handleSubmit} onSos={handleSos} pending={pending} />

      <IdentityPrompt
        open={identityOpen}
        onClose={() => setIdentityOpen(false)}
        onSubmit={handleIdentitySubmit}
      />
    </div>
  );
}
