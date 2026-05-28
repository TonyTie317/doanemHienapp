import { overlapScore, tokenize } from "@/lib/intent";
import { seasonFromStartDate } from "@/lib/i18n";
import type { ChatResponse, FaqItem, TourContext } from "@/lib/types";

export type FaqMatch = {
  matched: boolean;
  confidence: number;
  build: () => ChatResponse;
};

export function matchFaq(message: string, ctx: TourContext): FaqMatch {
  const tokens = tokenize(message);
  if (tokens.length === 0) {
    return { matched: false, confidence: 0, build: () => apology() };
  }

  let best: { item: FaqItem; score: number } | null = null;
  for (const item of ctx.faq) {
    const score = overlapScore(tokens, item.keywords);
    if (!best || score > best.score) {
      best = { item, score };
    }
  }

  if (!best || best.score === 0) {
    return { matched: false, confidence: 0, build: () => apology() };
  }

  const confidence = best.score;
  const item = best.item;

  return {
    matched: true,
    confidence,
    build: () => {
      let text = item.answer;
      if (item.topic === "weather" && item.seasonal) {
        const season = seasonFromStartDate(
          ctx.tour.startDate,
          ctx.tour.current_day_index
        );
        text = `${text}\n\nMùa hiện tại của tour: ${seasonVi(season)} (${item.seasonal.tempRange}).`;
      }
      return { kind: "text", text, outOfScope: confidence < 0.4 };
    },
  };
}

function seasonVi(s: string): string {
  return {
    spring: "Xuân",
    summer: "Hè",
    autumn: "Thu",
    winter: "Đông",
  }[s] ?? s;
}

function apology(): ChatResponse {
  return {
    kind: "apology",
    text: "Mình chưa có thông tin cho câu hỏi này — bạn có thể hỏi cách khác hoặc liên hệ HDV.",
    outOfScope: true,
  };
}
