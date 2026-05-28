import type { HandoffPayload, ImosHotline } from "@/lib/types";

export const HANDOFF_THRESHOLD = 3;

export function shouldHandoff(streak: number): boolean {
  return streak >= HANDOFF_THRESHOLD;
}

export function buildHandoff(imos: ImosHotline): {
  kind: "handoff";
  payload: HandoffPayload;
} {
  return {
    kind: "handoff",
    payload: { hotline: { name: imos.name, phone: imos.phone } },
  };
}
