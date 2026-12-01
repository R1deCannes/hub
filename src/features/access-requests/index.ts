// Feature 4 · Access requests — the seam. Plain async functions that take the actor ({ id, role })
// and "now". Pages, the slot and the server actions call them; access-requests.test.ts tests them.
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { ForbiddenError, type Actor } from "@/lib/roles";
import type { RequestStatus } from "@/lib/catalog";
import { AccessRequestError, SELF_SERVICE_NOTE, cleanReason, composeReason, isFull } from "./rules";

export { AccessRequestError, PURPOSES, REASON_MAX, SELF_SERVICE_NOTE, composeReason, formatDay } from "./rules";

const ACTIVE = { revokedAt: null } as const;
const NOT_IN_CATALOG = "This app is not in the catalog.";

async function findApp(tx: Prisma.TransactionClient, appId: string) {
  const app = await tx.app.findUnique({ where: { id: appId } });
  if (!app) throw new AccessRequestError(NOT_IN_CATALOG);
  return app;
}

async function appIsFull(tx: Prisma.TransactionClient, app: { id: string; seats: number | null }) {
  return isFull(app.seats, await tx.access.count({ where: { appId: app.id, ...ACTIVE } }));
}

// ── The slot on an app page ───────────────────────────────────────────────

export type AccessState =
  | { kind: "access"; grantedAt: Date; url: string }
  | { kind: "pending"; requestId: string; createdAt: Date; reason: string; full: boolean }
  | { kind: "open"; selfService: boolean; full: boolean; lastRejection: { note: string | null } | null };

/** What the RequestAccess slot shows: an active access, a pending request, or the form. */
export async function getAccessState(actor: Actor, appId: string): Promise<AccessState> {
  const app = await findApp(db, appId);
  const mine = { appId, userId: actor.id };

  const access = await db.access.findFirst({ where: { ...mine, ...ACTIVE }, orderBy: { grantedAt: "desc" } });
  if (access) return { kind: "access", grantedAt: access.grantedAt, url: app.url };

  const full = await appIsFull(db, app);
  const pending = await db.accessRequest.findFirst({ where: { ...mine, status: "pending" } });
  if (pending) return { kind: "pending", requestId: pending.id, createdAt: pending.createdAt, reason: pending.reason, full };

  const last = await db.accessRequest.findFirst({ where: mine, orderBy: [{ createdAt: "desc" }, { id: "desc" }] });
  return {
    kind: "open",
    selfService: !app.requiresApproval,
    full,
    lastRejection: last?.status === "rejected" ? { note: last.decisionNote } : null,
  };
}

// ── Asking ─────────────────────────────────────────────────────────────────────

export type RequestOutcome = "granted" | "pending";

/** The actor asks an access for themselves. A self-service app with a free seat grants it at once. */
export async function requestAccess(
  actor: Actor,
  input: { appId: string; reason: string },
  now: Date,
): Promise<RequestOutcome> {
  const reason = cleanReason(input.reason);
  const alreadyPending = (name: string) => new AccessRequestError(`${name}: a request is already pending.`);
  try {
    return await db.$transaction(async (tx) => {
      const app = await findApp(tx, input.appId);
      const mine = { appId: app.id, userId: actor.id };

      if (await tx.access.findFirst({ where: { ...mine, ...ACTIVE } })) {
        throw new AccessRequestError(`${app.name}: you already have access.`);
      }
      if (await tx.accessRequest.findFirst({ where: { ...mine, status: "pending" } })) throw alreadyPending(app.name);

      const grantNow = !app.requiresApproval && !(await appIsFull(tx, app));
      await tx.accessRequest.create({
        data: {
          ...mine,
          reason,
          createdAt: now,
          ...(grantNow
            ? { status: "approved", decidedById: actor.id, decidedAt: now, decisionNote: SELF_SERVICE_NOTE }
            : { status: "pending" }),
        },
      });
      if (grantNow) await tx.access.create({ data: { ...mine, grantedById: actor.id, grantedAt: now } });

      // A second click that slipped in between: never two pending requests.
      if ((await tx.accessRequest.count({ where: { ...mine, status: "pending" } })) > 1) throw alreadyPending(app.name);
      return grantNow ? "granted" : "pending";
    });
  } catch (error) {
    // Two submits at the same instant: SQLite refuses the second write. Same answer as the re-count.
    if (error instanceof Prisma.PrismaClientKnownRequestError && ["P1008", "P2034"].includes(error.code)) {
      throw new AccessRequestError("A request is already being sent. Check your access requests.");
    }
    throw error;
  }
}

export type WizardResult =
  | { appId: string; appName: string; outcome: RequestOutcome }
  | { appId: string; appName: string; outcome: "skipped"; why: string };

/** The New request wizard: one reason, several apps. An app that cannot be asked is skipped, with why. */
export async function requestAccessToApps(
  actor: Actor,
  input: { appIds: string[]; answers: { purpose: string; details?: string } },
  now: Date,
): Promise<WizardResult[]> {
  const appIds = [...new Set(input.appIds)];
  if (appIds.length === 0) throw new AccessRequestError("Pick at least one app.");
  const reason = composeReason(input.answers);
  const names = new Map((await db.app.findMany({ where: { id: { in: appIds } } })).map((a) => [a.id, a.name]));

  const results: WizardResult[] = [];
  for (const appId of appIds) {
    const appName = names.get(appId) ?? appId;
    try {
      results.push({ appId, appName, outcome: await requestAccess(actor, { appId, reason }, now) });
    } catch (error) {
      if (!(error instanceof AccessRequestError)) throw error;
      results.push({ appId, appName, outcome: "skipped", why: error.message });
    }
  }
  return results.sort((a, b) => a.appName.localeCompare(b.appName));
}

export type RequestableApp = {
  id: string;
  name: string;
  selfService: boolean;
  full: boolean;
  usedByTeam: number;
  state: "open" | "access" | "pending";
};

/** Every app for the wizard: the ones I can ask first, my team's most used first; held or pending last. */
export async function listRequestableApps(actor: Actor): Promise<RequestableApp[]> {
  const me = await db.user.findUniqueOrThrow({ where: { id: actor.id }, select: { team: true } });
  const [apps, seatsUsed, teamAccesses, pending] = await Promise.all([
    db.app.findMany({ orderBy: { name: "asc" } }),
    db.access.groupBy({ by: ["appId"], where: ACTIVE, _count: true }),
    db.access.findMany({ where: { ...ACTIVE, user: { team: me.team } }, select: { appId: true, userId: true } }),
    db.accessRequest.findMany({ where: { userId: actor.id, status: "pending" }, select: { appId: true } }),
  ]);
  const rank = { open: 0, pending: 1, access: 2 } as const;
  return apps
    .map((app): RequestableApp => {
      const team = teamAccesses.filter((a) => a.appId === app.id);
      return {
        id: app.id,
        name: app.name,
        selfService: !app.requiresApproval,
        full: isFull(app.seats, seatsUsed.find((s) => s.appId === app.id)?._count ?? 0),
        usedByTeam: team.filter((a) => a.userId !== actor.id).length,
        state: team.some((a) => a.userId === actor.id) ? "access" : pending.some((p) => p.appId === app.id) ? "pending" : "open",
      };
    })
    .sort((a, b) => rank[a.state] - rank[b.state] || b.usedByTeam - a.usedByTeam || a.name.localeCompare(b.name));
}

// ── Following my requests ─────────────────────────────────────────────────

export type MyRequest = {
  id: string;
  appId: string;
  appName: string;
  reason: string;
  status: RequestStatus;
  createdAt: Date;
  decidedAt: Date | null;
  decidedBy: string | null;
  decisionNote: string | null;
};

/** The actor's own access requests, newest first, whatever the role: deciding is feature 5. */
export async function listMyRequests(actor: Actor): Promise<MyRequest[]> {
  const rows = await db.accessRequest.findMany({
    where: { userId: actor.id },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    include: { app: { select: { name: true } }, decidedBy: { select: { name: true } } },
  });
  return rows.map((r) => ({
    id: r.id,
    appId: r.appId,
    appName: r.app.name,
    reason: r.reason,
    status: r.status as RequestStatus,
    createdAt: r.createdAt,
    decidedAt: r.decidedAt,
    decidedBy: r.decidedBy?.name ?? null,
    decisionNote: r.decisionNote,
  }));
}

/** The requester cancels their own pending request. A decided request never changes. */
export async function cancelRequest(actor: Actor, requestId: string): Promise<{ appId: string }> {
  const request = await db.accessRequest.findUnique({ where: { id: requestId } });
  if (!request) throw new AccessRequestError("This access request does not exist.");
  if (request.userId !== actor.id) throw new ForbiddenError("Only the requester can cancel this access request.");
  const { count } = await db.accessRequest.updateMany({ where: { id: requestId, status: "pending" }, data: { status: "cancelled" } });
  if (count === 0) throw new AccessRequestError("Only a pending access request can be cancelled.");
  return { appId: request.appId };
}
