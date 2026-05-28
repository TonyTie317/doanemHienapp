import type {
  ChatMessage,
  CustomerProfile,
  HandoffPayload,
  ItineraryPayload,
  LocalSuggestion,
  SosCardPayload,
  TranslationPayload,
} from "@/lib/types";
import SosCard from "@/components/cards/SosCard";
import ItineraryCard from "@/components/cards/ItineraryCard";
import CustomerProfileCard from "@/components/cards/CustomerProfileCard";
import SuggestionList from "@/components/cards/SuggestionList";
import TranslationCard from "@/components/cards/TranslationCard";
import HandoffBanner from "@/components/cards/HandoffBanner";

type Props = {
  message: ChatMessage;
  onPickProfile?: (p: CustomerProfile) => void;
  onAskIdentity?: () => void;
};

export default function MessageBubble({ message, onPickProfile, onAskIdentity }: Props) {
  const isUser = message.role === "user";

  if (message.kind === "sos") {
    return (
      <Wrap role={message.role}>
        <SosCard payload={message.payload as SosCardPayload} />
      </Wrap>
    );
  }
  if (message.kind === "itinerary") {
    return (
      <Wrap role={message.role}>
        <ItineraryCard payload={message.payload as ItineraryPayload} />
      </Wrap>
    );
  }
  if (message.kind === "profile") {
    return (
      <Wrap role={message.role}>
        <CustomerProfileCard payload={message.payload as CustomerProfile} />
      </Wrap>
    );
  }
  if (message.kind === "profile_choices") {
    const list = message.payload as CustomerProfile[];
    return (
      <Wrap role={message.role}>
        <div className="glass-card-strong p-4">
          <div className="mb-3 text-sm font-semibold text-ink">
            Có nhiều bản ghi cùng số điện thoại. Bạn là ai?
          </div>
          <div className="space-y-2">
            {list.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onPickProfile?.(c)}
                className="block w-full cursor-pointer rounded-xl border border-surface-line bg-white px-3 py-2.5 text-left text-sm font-medium transition-colors duration-200 hover:border-brand/40 hover:bg-brand-soft"
              >
                {c.fullName}{" "}
                <span className="text-xs text-ink-muted">· Phòng {c.roomNumber}</span>
              </button>
            ))}
          </div>
        </div>
      </Wrap>
    );
  }
  if (message.kind === "suggestions") {
    return (
      <Wrap role={message.role}>
        <SuggestionList items={message.payload as LocalSuggestion[]} />
      </Wrap>
    );
  }
  if (message.kind === "translation") {
    return (
      <Wrap role={message.role}>
        <TranslationCard payload={message.payload as TranslationPayload} />
      </Wrap>
    );
  }
  if (message.kind === "handoff") {
    return (
      <Wrap role={message.role}>
        <HandoffBanner payload={message.payload as HandoffPayload} />
      </Wrap>
    );
  }
  if (message.kind === "need_identity") {
    return (
      <Wrap role={message.role}>
        <div className="glass-card-strong p-4">
          <div className="mb-3 flex items-start gap-2">
            <span
              className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-dark"
              aria-hidden
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </span>
            <div className="text-sm text-ink">
              Để tra cứu thông tin cá nhân, vui lòng xác nhận danh tính của bạn.
            </div>
          </div>
          <button
            type="button"
            onClick={() => onAskIdentity?.()}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl bg-brand-gradient px-4 py-2 text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:shadow-glow active:scale-[0.98]"
          >
            Nhập SĐT / Mã định danh
          </button>
        </div>
      </Wrap>
    );
  }

  // text or apology
  const text = (message.payload as { text?: string })?.text ?? "";
  return (
    <Wrap role={message.role}>
      <div
        className={
          isUser
            ? "ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-brand-gradient px-4 py-2.5 text-sm text-white shadow-soft"
            : "max-w-[85%] rounded-2xl rounded-bl-md border border-white/70 bg-white/95 px-4 py-2.5 text-sm text-ink shadow-card backdrop-blur-md"
        }
      >
        {text.split("\n").map((line, i) => (
          <p key={i} className={i > 0 ? "mt-1" : undefined}>
            {line}
          </p>
        ))}
      </div>
    </Wrap>
  );
}

function Wrap({
  role,
  children,
}: {
  role: ChatMessage["role"];
  children: React.ReactNode;
}) {
  return (
    <div
      className={`flex w-full animate-fade-up ${
        role === "user" ? "justify-end" : "justify-start"
      }`}
    >
      <div className="w-full max-w-[95%] sm:max-w-[88%]">{children}</div>
    </div>
  );
}
