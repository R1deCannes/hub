// Shared words and date rules of vacations. See CONTEXT.md.
// Every date is a day: 00:00 UTC. A leave runs from startDate to endDate, both included.
export const LEAVE_KINDS = {
  paid: "Paid leave",
  rtt: "RTT",
  unpaid: "Unpaid leave",
  sick: "Sick leave",
} as const;
export type LeaveKind = keyof typeof LEAVE_KINDS;

export const LEAVE_STATUSES = ["pending", "approved", "rejected", "cancelled"] as const;
export type LeaveStatus = (typeof LEAVE_STATUSES)[number];

const DAY = 24 * 60 * 60 * 1000;

/** "2026-11-24" or any Date → that day at 00:00 UTC. */
export function toDay(value: string | Date): Date {
  const d = typeof value === "string" ? new Date(`${value.slice(0, 10)}T00:00:00Z`) : new Date(value);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}

export function isWeekend(day: Date): boolean {
  const w = day.getUTCDay();
  return w === 0 || w === 6;
}

/** Working days from start to end, both included: no weekend, no holiday. */
export function countWorkingDays(start: Date, end: Date, holidays: Date[] = []): number {
  const off = new Set(holidays.map((h) => toDay(h).getTime()));
  let n = 0;
  for (let t = toDay(start).getTime(); t <= toDay(end).getTime(); t += DAY) {
    const day = new Date(t);
    if (!isWeekend(day) && !off.has(t)) n++;
  }
  return n;
}

/** Does the leave cover this day? */
export function covers(leave: { startDate: Date; endDate: Date }, day: Date): boolean {
  const t = toDay(day).getTime();
  return toDay(leave.startDate).getTime() <= t && t <= toDay(leave.endDate).getTime();
}
