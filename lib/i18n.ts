import { normalizeVi } from "./intent";

type Season = "spring" | "summer" | "autumn" | "winter";

export function resolveRelativeDay(
  text: string,
  currentDayIndex: number,
  totalDays: number
): number | null {
  const t = normalizeVi(text);

  const explicit = /ngay\s+(\d+)/.exec(t);
  if (explicit) {
    const n = Number(explicit[1]);
    if (n >= 1 && n <= totalDays) return n;
    return null;
  }

  if (/(hom nay|toi nay|sang nay|trua nay|chieu nay)/.test(t)) {
    return currentDayIndex;
  }
  if (/(ngay mai|sang mai|toi mai|trua mai|chieu mai|mai)/.test(t)) {
    const n = currentDayIndex + 1;
    return n <= totalDays ? n : null;
  }
  if (/(hom qua|toi qua)/.test(t)) {
    const n = currentDayIndex - 1;
    return n >= 1 ? n : null;
  }

  return null;
}

export function seasonFromStartDate(
  startDate: string,
  dayIndex: number
): Season {
  const [yearStr, monthStr] = startDate.split("-");
  const startMonth = Number(monthStr);
  const totalMonthOffset = startMonth + Math.floor((dayIndex - 1) / 30);
  const m = ((totalMonthOffset - 1) % 12) + 1;
  if (m >= 3 && m <= 5) return "spring";
  if (m >= 6 && m <= 8) return "summer";
  if (m >= 9 && m <= 11) return "autumn";
  return "winter";
}
