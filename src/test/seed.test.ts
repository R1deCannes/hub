// Example tests at a seam: they read through the database, the same way a feature test does.
import { beforeEach, describe, expect, it } from "vitest";
import { db, resetDb, USERS, APPS, LEAVES } from "./db";

describe("seed", () => {
  beforeEach(resetDb);

  it("loads the fictional company", async () => {
    expect(await db.user.count()).toBe(USERS.length);
    expect(await db.app.count()).toBe(APPS.length);
    expect(await db.leave.count()).toBe(LEAVES.length);
  });

  it("fills every Figma seat", async () => {
    const used = await db.access.count({ where: { appId: "a-figma", revokedAt: null } });
    expect(used).toBe(3);
  });

  it("counts leave in working days, without the holidays", async () => {
    const days = Object.fromEntries((await db.leave.findMany()).map((l) => [l.id, l.days]));
    expect(days).toMatchObject({ "l-1": 5, "l-2": 8, "l-3": 1, "l-4": 5 });
  });
});
