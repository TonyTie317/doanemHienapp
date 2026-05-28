import { matchFaq } from "@/modules/faq";
import { matchItinerary } from "@/modules/faq/itinerary";
import { matchOntour } from "@/modules/ontour";
import { matchSos, buildSosPayload } from "@/modules/sos";
import { matchTranslation } from "@/modules/translation";
import type { ChatResponse, RouterInput } from "@/lib/types";

const CONFIDENCE_THRESHOLD = 0.4;

export async function routeMessage(input: RouterInput): Promise<ChatResponse> {
  const { message, ctx, identity } = input;

  const sos = matchSos(message);
  if (sos.matched) {
    return {
      kind: "sos",
      payload: buildSosPayload(ctx),
      outOfScope: false,
    };
  }

  const translation = matchTranslation(message, ctx);
  if (translation.matched && translation.confidence >= CONFIDENCE_THRESHOLD) {
    return translation.build();
  }

  const ontour = matchOntour(message, identity, ctx);
  if (ontour.matched && ontour.confidence >= CONFIDENCE_THRESHOLD) {
    return ontour.build();
  }

  const itinerary = matchItinerary(message, ctx);
  if (itinerary.matched && itinerary.confidence >= CONFIDENCE_THRESHOLD) {
    return itinerary.build();
  }

  const faq = matchFaq(message, ctx);
  if (faq.matched && faq.confidence >= CONFIDENCE_THRESHOLD) {
    return faq.build();
  }

  return {
    kind: "apology",
    text: "Mình chưa có thông tin cho câu hỏi này — bạn có thể hỏi cách khác hoặc liên hệ HDV.",
    outOfScope: true,
  };
}
