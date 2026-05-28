import type { ChatMessage, ChatSession } from "./types";

const KEY = (tourId: string) => `imos-chat:${tourId}`;

export function loadSession(tourId: string, currentDayIndex: number): ChatSession {
  if (typeof window === "undefined") {
    return emptySession(tourId, currentDayIndex);
  }
  const raw = window.sessionStorage.getItem(KEY(tourId));
  if (!raw) return emptySession(tourId, currentDayIndex);
  try {
    return JSON.parse(raw) as ChatSession;
  } catch {
    return emptySession(tourId, currentDayIndex);
  }
}

export function saveSession(session: ChatSession): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(KEY(session.tourId), JSON.stringify(session));
}

function emptySession(tourId: string, currentDayIndex: number): ChatSession {
  return {
    tourId,
    currentDayIndex,
    outOfScopeStreak: 0,
    messages: [],
  };
}

export function appendMessage(
  session: ChatSession,
  msg: ChatMessage
): ChatSession {
  return { ...session, messages: [...session.messages, msg] };
}

export function resetOutOfScope(session: ChatSession): ChatSession {
  return { ...session, outOfScopeStreak: 0 };
}

export function incOutOfScope(session: ChatSession): ChatSession {
  return { ...session, outOfScopeStreak: session.outOfScopeStreak + 1 };
}

export function setIdentity(
  session: ChatSession,
  identity: ChatSession["identity"]
): ChatSession {
  return { ...session, identity };
}

export function newMessageId(): string {
  return `m_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
