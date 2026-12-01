// Feature 4 · the pure rules and words of an access request, shared by the server and the browser.
// No database here: the seam (index.ts) applies them to the data.

export const REASON_MAX = 500;
export const SELF_SERVICE_NOTE = "Self-service";

/** A rule of the feature was broken. The message is safe to show on screen. */
export class AccessRequestError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AccessRequestError";
  }
}

/** A full app has no free seat. `seats: null` = unlimited. */
export function isFull(seats: number | null, activeAccesses: number): boolean {
  return seats !== null && activeAccesses >= seats;
}

export function cleanReason(reason: string): string {
  const clean = reason.trim();
  if (!clean) throw new AccessRequestError("A reason is required.");
  if (clean.length > REASON_MAX) throw new AccessRequestError(`The reason is too long (${REASON_MAX} characters max).`);
  return clean;
}

/** The answers of "What for?" in the New request wizard. */
export const PURPOSES = {
  onboarding: "New joiner",
  "client-project": "Client project",
  "internal-project": "Internal project",
  training: "Training",
  other: "Other",
} as const;
export type Purpose = keyof typeof PURPOSES;

export function isPurpose(value: string): value is Purpose {
  return value in PURPOSES;
}

/** The answers of the wizard become the reason: "Client project — Mobile app". */
export function composeReason(answers: { purpose: string; details?: string }): string {
  if (!isPurpose(answers.purpose)) throw new AccessRequestError("Pick what the access is for.");
  const details = answers.details?.trim() ?? "";
  if (answers.purpose === "other" && !details) throw new AccessRequestError("Tell what the access is for.");
  return cleanReason(details ? `${PURPOSES[answers.purpose]} — ${details}` : PURPOSES[answers.purpose]);
}

/** "Mon 24 Nov", in UTC, so the server and every browser print the same text (no hydration error). */
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function formatDay(value: Date | string): string {
  const d = new Date(value);
  return `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}
