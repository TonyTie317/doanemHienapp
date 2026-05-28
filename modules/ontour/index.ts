import { normalizeVi } from "@/lib/intent";
import type {
  ChatResponse,
  CustomerProfile,
  LocalSuggestion,
  TourContext,
} from "@/lib/types";

export type OntourMatch = {
  matched: boolean;
  confidence: number;
  build: () => ChatResponse;
};

const LOOKUP_REGEX = /(tra cuu|tra c|lookup|thong tin)\s*(0\d{9,10}|[a-z0-9-]{4,})/i;
const PERSONAL_KEYWORDS = /(so phong|bien so|hdv cua toi|phong cua toi|xe cua toi)/;
const SUGGESTION_KEYWORDS = /(quan an|goi y|mua sam|hieu thuoc|gan khach san|gan day|food|pharmacy|shopping)/;
const SUGGESTION_TYPE_MAP: Array<{ re: RegExp; type: "food" | "shopping" | "pharmacy" }> = [
  { re: /(quan an|nha hang|food|an uong)/, type: "food" },
  { re: /(mua sam|cho|shopping|mall)/, type: "shopping" },
  { re: /(hieu thuoc|pharmacy|thuoc)/, type: "pharmacy" },
];

export function matchOntour(
  message: string,
  identity: { kind: "phone" | "code"; value: string } | undefined,
  ctx: TourContext
): OntourMatch {
  const n = normalizeVi(message);
  const lookupHit = LOOKUP_REGEX.exec(message);
  const personalHit = PERSONAL_KEYWORDS.test(n);
  const suggestionHit = SUGGESTION_KEYWORDS.test(n);

  if (lookupHit || personalHit) {
    const idValue = lookupHit?.[2] ?? identity?.value;
    if (!idValue) {
      return {
        matched: true,
        confidence: 0.9,
        build: () => ({
          kind: "need_identity",
          reason: "personal_lookup",
          outOfScope: false,
        }),
      };
    }
    const normalizedId = normalizePhone(idValue);
    const matches = ctx.customers.filter(
      (c) => normalizePhone(c.phone) === normalizedId || c.id.toLowerCase() === idValue.toLowerCase()
    );

    return {
      matched: true,
      confidence: 0.9,
      build: () => {
        if (matches.length === 1) {
          return { kind: "profile", payload: matches[0], outOfScope: false };
        }
        if (matches.length > 1) {
          return { kind: "profile_choices", payload: matches, outOfScope: false };
        }
        return {
          kind: "text",
          text: "Không tìm thấy thông tin — vui lòng kiểm tra lại số điện thoại hoặc liên hệ HDV.",
          outOfScope: false,
        };
      },
    };
  }

  if (suggestionHit) {
    let typeFilter: "food" | "shopping" | "pharmacy" | null = null;
    for (const m of SUGGESTION_TYPE_MAP) {
      if (m.re.test(n)) {
        typeFilter = m.type;
        break;
      }
    }
    const day = ctx.tour.current_day_index;
    let pool: LocalSuggestion[] = ctx.suggestions.filter(
      (s) => s.nearHotelOfDay === day
    );
    if (typeFilter) pool = pool.filter((s) => s.type === typeFilter);
    const items = pool.slice(0, 5);
    if (items.length === 0) {
      return {
        matched: false,
        confidence: 0,
        build: () => ({
          kind: "apology",
          text: "Chưa có gợi ý gần khách sạn hiện tại.",
          outOfScope: true,
        }),
      };
    }
    return {
      matched: true,
      confidence: 0.85,
      build: () => ({ kind: "suggestions", payload: items, outOfScope: false }),
    };
  }

  return {
    matched: false,
    confidence: 0,
    build: () => ({ kind: "apology", text: "", outOfScope: true }),
  };
}

function normalizePhone(raw: string): string {
  return raw.replace(/[^\d]/g, "");
}

export function findCustomerByIdentity(
  ctx: TourContext,
  identity: { kind: "phone" | "code"; value: string }
): CustomerProfile[] {
  const norm = normalizePhone(identity.value);
  return ctx.customers.filter(
    (c) =>
      normalizePhone(c.phone) === norm ||
      c.id.toLowerCase() === identity.value.toLowerCase()
  );
}
