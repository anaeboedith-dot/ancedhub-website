import type { Availability } from "./site";

export type Slot = { iso: string; label: string };
export type Day = { key: string; weekday: string; date: string; slots: Slot[] };

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Offset of a time zone from UTC in minutes at a given instant. */
function tzOffset(timeZone: string, at: Date): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
  }).formatToParts(at);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return Math.round((asUtc - at.getTime()) / 60000);
}

function label12(totalMin: number): string {
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")}${suffix}`;
}

/**
 * Bookable days and times, in the business time zone, minus slots already taken.
 * "Taken" comes from the database and includes every event on the Workspace calendar, plus a 10-minute gap.
 */
export function buildDays(cfg: Availability, taken: string[], days = 14, now = new Date(), leadHours = 4): Day[] {
  const takenSet = new Set(taken.map((t) => new Date(t).toISOString()));
  const step = cfg.slot_minutes || 30;
  const start = toMin(cfg.day_start);
  const end = toMin(cfg.day_end);
  const earliest = now.getTime() + leadHours * 3600000;
  const offset = tzOffset(cfg.timezone, now);
  const localNow = new Date(now.getTime() + offset * 60000);
  const out: Day[] = [];

  for (let d = 0; d < days + 7 && out.length < days; d++) {
    const local = new Date(Date.UTC(localNow.getUTCFullYear(), localNow.getUTCMonth(), localNow.getUTCDate() + d));
    const dow = local.getUTCDay();
    const blocks = cfg.blocks.filter((b) => b.day === dow).map((b) => [toMin(b.from), toMin(b.to)]);
    const slots: Slot[] = [];
    for (let t = start; t + step <= end; t += step) {
      if (blocks.some(([f, to]) => t < to && t + step > f)) continue;
      const utc = local.getTime() + t * 60000 - offset * 60000;
      if (utc < earliest) continue;
      const iso = new Date(utc).toISOString();
      if (takenSet.has(iso)) continue;
      slots.push({ iso, label: label12(t) });
    }
    if (slots.length) {
      out.push({
        key: local.toISOString().slice(0, 10),
        weekday: local.toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" }),
        date: local.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }),
        slots,
      });
    }
  }
  return out;
}

export function formatInZone(iso: string, timeZone: string): string {
  return new Date(iso).toLocaleString("en-GB", {
    timeZone, weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true,
  });
}
