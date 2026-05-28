import type { SosCardPayload, TourContext } from "@/lib/types";

export function buildSosPayload(ctx: TourContext): SosCardPayload {
  return {
    tour: {
      id: ctx.tour.id,
      name: ctx.tour.name,
      countryName: ctx.tour.countryName,
    },
    imos: { name: ctx.imos.name, phone: ctx.imos.phone },
    guide: { name: ctx.tour.guide.name, phone: ctx.tour.guide.phone },
    embassy: ctx.embassy
      ? {
          city: ctx.embassy.city,
          address: ctx.embassy.address,
          phone: ctx.embassy.phone,
        }
      : null,
  };
}

export function matchSos(message: string): { matched: boolean; confidence: number } {
  const trimmed = message.trim().toLowerCase();
  if (
    /^\/?sos\b/.test(trimmed) ||
    trimmed.includes("khẩn cấp") ||
    trimmed.includes("khan cap") ||
    trimmed.includes("emergency")
  ) {
    return { matched: true, confidence: 1.0 };
  }
  return { matched: false, confidence: 0 };
}
