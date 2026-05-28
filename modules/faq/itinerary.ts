import { normalizeVi } from "@/lib/intent";
import { resolveRelativeDay } from "@/lib/i18n";
import type { ChatResponse, ItineraryPayload, TourContext } from "@/lib/types";

export type ItineraryMatch = {
  matched: boolean;
  confidence: number;
  build: () => ChatResponse;
};

const KEYWORDS_STRONG = /(lich trinh|ngay\s+\d+|tap trung|may gio|khach san|hotel)/;
const KEYWORDS_RELATIVE = /(hom nay|ngay mai|toi nay|sang nay|sang mai|toi mai|hom qua)/;

export function matchItinerary(
  message: string,
  ctx: TourContext
): ItineraryMatch {
  const n = normalizeVi(message);
  const hasStrong = KEYWORDS_STRONG.test(n);
  const hasRelative = KEYWORDS_RELATIVE.test(n);
  if (!hasStrong && !hasRelative) {
    return { matched: false, confidence: 0, build: () => never() };
  }

  let dayIndex = resolveRelativeDay(
    message,
    ctx.tour.current_day_index,
    ctx.tour.totalDays
  );

  let confidence = 0.6;
  if (/ngay\s+\d+/.test(n) && dayIndex) confidence = 0.95;
  else if (hasRelative && dayIndex) confidence = 0.85;
  else if (hasStrong) {
    dayIndex = ctx.tour.current_day_index;
    confidence = 0.6;
  }

  if (!dayIndex) {
    return { matched: false, confidence: 0, build: () => never() };
  }

  const day = ctx.itinerary.days.find((d) => d.dayIndex === dayIndex);
  if (!day) {
    return { matched: false, confidence: 0, build: () => never() };
  }

  const payload: ItineraryPayload = {
    dayIndex: day.dayIndex,
    title: day.title,
    items: day.items,
    meetingPoint: day.meetingPoint,
  };

  return {
    matched: true,
    confidence,
    build: () => ({ kind: "itinerary", payload, outOfScope: false }),
  };
}

function never(): ChatResponse {
  return {
    kind: "apology",
    text: "Chưa khớp lịch trình.",
    outOfScope: true,
  };
}
