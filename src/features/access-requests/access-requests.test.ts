import { beforeEach, describe, expect, it } from "vitest";
import { ForbiddenError } from "@/lib/roles";
import { db, resetDb, employee, manager, admin, DOJO_DAY } from "@/test/db";
import {
  AccessRequestError,
  REASON_MAX,
  SELF_SERVICE_NOTE,
  cancelRequest,
  composeReason,
  formatDay,
  getAccessState,
  listMyRequests,
  listRequestableApps,
  requestAccess,
  requestAccessToApps,
} from ".";

const now = DOJO_DAY;

beforeEach(resetDb);

describe("the RequestAccess slot", () => {
  it("shows the form on an app where I have no access", async () => {
    const state = await getAccessState(employee, "a-miro");
    expect(state).toEqual({ kind: "open", selfService: false, full: false, lastRejection: null });
  });

  it("says I have access with an active access", async () => {
    expect((await getAccessState(employee, "a-notion")).kind).toBe("access");
  });

  it("says the request is pending", async () => {
    const state = await getAccessState(employee, "a-claude");
    expect(state).toMatchObject({ kind: "pending", requestId: "r-2", reason: "I want to write specs and tickets faster.", full: false });
  });

  it("shows the form again after a revoke", async () => {
    expect((await getAccessState({ id: "u-erwan", role: "employee" }, "a-miro")).kind).toBe("open");
  });

  it("recalls the last rejection with its note", async () => {
    const state = await getAccessState(employee, "a-github");
    expect(state).toMatchObject({ kind: "open", lastRejection: { note: "Read-only links are enough for now." } });
  });

  it("knows when an app is full", async () => {
    expect(await getAccessState(employee, "a-tableau")).toMatchObject({ kind: "open", full: true });
  });
});

describe("asking an access", () => {
  it.each([
    ["an employee", employee],
    ["a manager", manager],
    ["an admin", admin],
  ])("works for %s", async (_, actor) => {
    expect(await requestAccess(actor, { appId: "a-tableau", reason: "Churn dashboard." }, now)).toBe("pending");
    const mine = await listMyRequests(actor);
    expect(mine[0]).toMatchObject({ appId: "a-tableau", status: "pending", reason: "Churn dashboard." });
  });

  it("needs a reason", async () => {
    await expect(requestAccess(employee, { appId: "a-miro", reason: "   " }, now)).rejects.toThrow("A reason is required.");
  });

  it("refuses a reason that is too long", async () => {
    const reason = "x".repeat(REASON_MAX + 1);
    await expect(requestAccess(employee, { appId: "a-miro", reason }, now)).rejects.toBeInstanceOf(AccessRequestError);
  });

  it("never makes two pending requests for the same app", async () => {
    await requestAccess(employee, { appId: "a-miro", reason: "Workshop." }, now);
    await expect(requestAccess(employee, { appId: "a-miro", reason: "Again." }, now)).rejects.toThrow("already pending");
    expect(await db.accessRequest.count({ where: { userId: employee.id, appId: "a-miro", status: "pending" } })).toBe(1);
  });

  it("stores one pending request when two submits arrive at the same time", async () => {
    const both = await Promise.allSettled([
      requestAccess(employee, { appId: "a-miro", reason: "Workshop." }, now),
      requestAccess(employee, { appId: "a-miro", reason: "Workshop." }, now),
    ]);
    expect(both.filter((r) => r.status === "fulfilled")).toHaveLength(1);
    const failed = both.find((r) => r.status === "rejected") as PromiseRejectedResult;
    expect(failed.reason).toBeInstanceOf(AccessRequestError);
    expect(await db.accessRequest.count({ where: { userId: employee.id, appId: "a-miro", status: "pending" } })).toBe(1);
  });

  it("refuses a request with an active access", async () => {
    await expect(requestAccess(employee, { appId: "a-notion", reason: "Again." }, now)).rejects.toThrow("already have access");
  });

  it("accepts a request on a full app: the approval waits for a seat", async () => {
    expect(await requestAccess(employee, { appId: "a-tableau", reason: "Churn dashboard." }, now)).toBe("pending");
  });

  it("accepts a new request after a rejection or a revoke", async () => {
    await expect(requestAccess(employee, { appId: "a-github", reason: "Now I review code." }, now)).resolves.toBe("pending");
    const erwan = { id: "u-erwan", role: "employee" };
    await expect(requestAccess(erwan, { appId: "a-miro", reason: "Workshop." }, now)).resolves.toBe("pending");
  });
});

describe("a self-service app", () => {
  beforeEach(async () => {
    await db.access.updateMany({ where: { userId: employee.id, appId: "a-slack" }, data: { revokedAt: DOJO_DAY } });
  });

  it("grants the access at once", async () => {
    expect(await requestAccess(employee, { appId: "a-slack", reason: "Back on the team." }, now)).toBe("granted");
    const request = await db.accessRequest.findFirstOrThrow({ where: { userId: employee.id, appId: "a-slack" } });
    expect(request).toMatchObject({ status: "approved", decidedById: employee.id, decisionNote: SELF_SERVICE_NOTE });
    expect(request.decidedAt).toEqual(now);
    const access = await db.access.findFirstOrThrow({ where: { userId: employee.id, appId: "a-slack", revokedAt: null } });
    expect(access).toMatchObject({ grantedById: employee.id, grantedAt: now });
    expect((await getAccessState(employee, "a-slack")).kind).toBe("access");
  });

  it("waits like any app when it is full", async () => {
    await db.app.update({ where: { id: "a-slack" }, data: { seats: 9 } });
    expect(await requestAccess(employee, { appId: "a-slack", reason: "Back on the team." }, now)).toBe("pending");
    expect(await db.access.count({ where: { userId: employee.id, appId: "a-slack", revokedAt: null } })).toBe(0);
  });
});

describe("the New request wizard", () => {
  it("turns the answers into a reason", () => {
    expect(composeReason({ purpose: "onboarding" })).toBe("New joiner");
    expect(composeReason({ purpose: "client-project", details: " Mobile app " })).toBe("Client project — Mobile app");
    expect(() => composeReason({ purpose: "" })).toThrow("Pick what the access is for.");
    expect(() => composeReason({ purpose: "other", details: "  " })).toThrow("Tell what the access is for.");
    expect(composeReason({ purpose: "other", details: "Audit" })).toBe("Other — Audit");
  });

  it("asks several apps at once and skips the ones already held or pending", async () => {
    const results = await requestAccessToApps(
      employee,
      { appIds: ["a-miro", "a-claude", "a-notion", "a-tableau"], answers: { purpose: "client-project" } },
      now,
    );
    expect(results.map((r) => [r.appName, r.outcome])).toEqual([
      ["Claude", "skipped"],
      ["Miro", "pending"],
      ["Notion", "skipped"],
      ["Tableau", "pending"],
    ]);
  });

  it("skips an app that left the catalog, the others still go through", async () => {
    const results = await requestAccessToApps(employee, { appIds: ["a-gone", "a-miro"], answers: { purpose: "training" } }, now);
    expect(results).toEqual([
      { appId: "a-gone", appName: "a-gone", outcome: "skipped", why: "This app is not in the catalog." },
      { appId: "a-miro", appName: "Miro", outcome: "pending" },
    ]);
  });

  it("needs at least one app", async () => {
    await expect(
      requestAccessToApps(employee, { appIds: [], answers: { purpose: "training" } }, now),
    ).rejects.toThrow("Pick at least one app.");
  });

  it("lists the apps I can ask first, my team's most used first, held or pending last", async () => {
    const apps = await listRequestableApps(employee);
    expect(apps.map((a) => a.state)).toEqual(["open", "open", "open", "pending", ...Array(6).fill("access")]);
    expect(apps[0]).toMatchObject({ id: "a-miro", usedByTeam: 1 });
    expect(apps.find((a) => a.id === "a-notion")?.state).toBe("access");
    expect(apps.find((a) => a.id === "a-claude")?.state).toBe("pending");
    expect(apps.find((a) => a.id === "a-figma")).toMatchObject({ state: "access", full: true });
  });
});

describe("dates", () => {
  it("read the same on the server and in the browser", () => {
    expect(formatDay(DOJO_DAY)).toBe("Tue 24 Nov");
    expect(formatDay("2026-11-10T00:00:00.000Z")).toBe("Tue 10 Nov");
  });
});

describe("following my requests", () => {
  it("lists only my requests, newest first, with the decision note", async () => {
    const mine = await listMyRequests(employee);
    expect(mine.map((r) => r.id)).toEqual(["r-2", "r-4"]);
    expect(mine[1]).toMatchObject({ status: "rejected", decidedBy: "Victoria C.", decisionNote: "Read-only links are enough for now." });
  });

  it("shows an admin only their own requests", async () => {
    expect((await listMyRequests(admin)).map((r) => r.id)).toEqual([]);
  });

  it("cancels my pending request", async () => {
    await cancelRequest(employee, "r-2");
    expect((await listMyRequests(employee))[0].status).toBe("cancelled");
    expect((await getAccessState(employee, "a-claude")).kind).toBe("open");
  });

  it("never cancels a decided request", async () => {
    await expect(cancelRequest(employee, "r-4")).rejects.toThrow("Only a pending");
  });

  it("never cancels the request of someone else, even as an admin", async () => {
    await expect(cancelRequest(admin, "r-2")).rejects.toBeInstanceOf(ForbiddenError);
  });
});
