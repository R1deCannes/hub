// employee: uses apps, asks for access and leave.
// manager: also decides the leave of their reports.
// admin: everything — catalog, access, holidays, every leave.
export const ROLES = ["employee", "manager", "admin"] as const;
export type Role = (typeof ROLES)[number];

export type Actor = { id: string; role: string };

export function isAdmin(actor: Actor): boolean {
  return actor.role === "admin";
}

export function isManager(actor: Actor): boolean {
  return actor.role === "manager" || actor.role === "admin";
}

export class ForbiddenError extends Error {
  constructor(message = "You are not allowed to do this.") {
    super(message);
    this.name = "ForbiddenError";
  }
}

export function requireAdmin(actor: Actor): void {
  if (!isAdmin(actor)) throw new ForbiddenError("Only an admin can do this.");
}

export function requireManager(actor: Actor): void {
  if (!isManager(actor)) throw new ForbiddenError("Only a manager or an admin can do this.");
}
