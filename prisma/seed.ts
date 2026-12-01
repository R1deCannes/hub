// Fictional data. "Nova Conseil" does not exist. The people carry the first names of the dojo
// participants (first name + initial only); their emails, roles and data are invented.
// The tests reuse this seed: the numbers here are the expected values of the features.
// All dates are fixed, around the dojo day (Tuesday 24 November 2026), so the tests never drift.
import { PrismaClient } from "@prisma/client";
import { countWorkingDays, toDay } from "../src/lib/leave";

export const DOJO_DAY = toDay("2026-11-24");

export const USERS = [
  { id: "u-alice", name: "Alice B.", email: "alice@nova.test", role: "employee", team: "Product", managerId: "u-maria" },
  { id: "u-erwan", name: "Erwan C.", email: "erwan@nova.test", role: "employee", team: "Product", managerId: "u-maria" },
  { id: "u-beatriz", name: "Beatriz P.", email: "beatriz@nova.test", role: "employee", team: "Data", managerId: "u-victoria" },
  { id: "u-maria", name: "Maria A.", email: "maria@nova.test", role: "manager", team: "Product", managerId: null },
  { id: "u-jamil", name: "Jamil A.", email: "jamil@nova.test", role: "admin", team: "IT", managerId: null },
  { id: "u-victoria", name: "Victoria C.", email: "victoria@nova.test", role: "manager", team: "Data", managerId: null },
  { id: "u-agathe", name: "Agathe Z.", email: "agathe@nova.test", role: "employee", team: "Product", managerId: "u-maria" },
  { id: "u-axel", name: "Axel L.", email: "axel@nova.test", role: "employee", team: "Product", managerId: "u-maria" },
  { id: "u-alienor", name: "Aliénor G.", email: "alienor@nova.test", role: "employee", team: "Data", managerId: "u-victoria" },
  { id: "u-sergio", name: "Sergio P.", email: "sergio@nova.test", role: "employee", team: "Data", managerId: "u-victoria" },
] as const;

export const APPS = [
  { id: "a-slack", name: "Slack", category: "communication", url: "https://slack.com", seats: null, requiresApproval: false, ownerId: "u-jamil", description: "Team chat, channels and huddles." },
  { id: "a-google", name: "Google Workspace", category: "productivity", url: "https://workspace.google.com", seats: null, requiresApproval: false, ownerId: "u-jamil", description: "Mail, calendar, docs and drive." },
  { id: "a-1password", name: "1Password", category: "security", url: "https://1password.com", seats: null, requiresApproval: false, ownerId: "u-jamil", description: "Shared vaults for team passwords." },
  { id: "a-notion", name: "Notion", category: "productivity", url: "https://www.notion.so", seats: null, requiresApproval: true, ownerId: "u-maria", description: "Wiki, specs and meeting notes." },
  { id: "a-jira", name: "Jira", category: "delivery", url: "https://www.atlassian.com/software/jira", seats: 20, requiresApproval: true, ownerId: "u-maria", description: "Backlogs, sprints and tickets." },
  { id: "a-figma", name: "Figma", category: "design", url: "https://www.figma.com", seats: 3, requiresApproval: true, ownerId: "u-maria", description: "Interface design and prototypes." },
  { id: "a-miro", name: "Miro", category: "design", url: "https://miro.com", seats: 10, requiresApproval: true, ownerId: "u-maria", description: "Whiteboards for workshops." },
  { id: "a-github", name: "GitHub", category: "engineering", url: "https://github.com", seats: 10, requiresApproval: true, ownerId: "u-victoria", description: "Code, pull requests and CI." },
  { id: "a-tableau", name: "Tableau", category: "data", url: "https://www.tableau.com", seats: 2, requiresApproval: true, ownerId: "u-victoria", description: "Dashboards on the data warehouse." },
  { id: "a-claude", name: "Claude", category: "ai", url: "https://claude.ai", seats: 3, requiresApproval: true, ownerId: "u-jamil", description: "AI assistant and Claude Code." },
] as const;

const EVERYONE = USERS.map((u) => u.id);

// Active accesses. Figma and Tableau are full: every seat is taken.
export const ACCESSES: { userId: string; appId: string; grantedAt: string; revokedAt?: string }[] = [
  ...EVERYONE.flatMap((userId) => ["a-slack", "a-google", "a-1password"].map((appId) => ({ userId, appId, grantedAt: "2026-01-05" }))),
  ...["u-alice", "u-erwan", "u-maria"].map((userId) => ({ userId, appId: "a-notion", grantedAt: "2026-02-02" })),
  ...["u-alice", "u-erwan", "u-beatriz", "u-maria"].map((userId) => ({ userId, appId: "a-jira", grantedAt: "2026-02-02" })),
  ...["u-alice", "u-erwan", "u-maria"].map((userId) => ({ userId, appId: "a-figma", grantedAt: "2026-03-09" })),
  { userId: "u-maria", appId: "a-miro", grantedAt: "2026-03-09" },
  { userId: "u-erwan", appId: "a-miro", grantedAt: "2026-03-09", revokedAt: "2026-09-30" },
  ...["u-beatriz", "u-victoria"].map((userId) => ({ userId, appId: "a-github", grantedAt: "2026-04-06" })),
  ...["u-beatriz", "u-victoria"].map((userId) => ({ userId, appId: "a-tableau", grantedAt: "2026-04-06" })),
  { userId: "u-jamil", appId: "a-claude", grantedAt: "2026-06-01" },
  { userId: "u-victoria", appId: "a-claude", grantedAt: "2026-10-12" },
];

export const ACCESS_REQUESTS = [
  { id: "r-1", userId: "u-beatriz", appId: "a-figma", reason: "I join the design reviews of the Product squad.", status: "pending", createdAt: "2026-11-09" },
  { id: "r-2", userId: "u-alice", appId: "a-claude", reason: "I want to write specs and tickets faster.", status: "pending", createdAt: "2026-11-10" },
  { id: "r-3", userId: "u-erwan", appId: "a-tableau", reason: "I need the churn dashboard for the roadmap review.", status: "pending", createdAt: "2026-11-11" },
  { id: "r-4", userId: "u-alice", appId: "a-github", reason: "I want to read the pull requests.", status: "rejected", createdAt: "2026-10-01", decidedById: "u-victoria", decidedAt: "2026-10-02", decisionNote: "Read-only links are enough for now." },
  { id: "r-5", userId: "u-victoria", appId: "a-claude", reason: "Data team pilot.", status: "approved", createdAt: "2026-10-10", decidedById: "u-jamil", decidedAt: "2026-10-12" },
  { id: "r-6", userId: "u-erwan", appId: "a-miro", reason: "Workshop next week.", status: "cancelled", createdAt: "2026-10-20" },
] as const;

export const HOLIDAYS = [
  { date: "2026-11-11", name: "Armistice Day" },
  { date: "2026-12-25", name: "Christmas Day" },
  { date: "2027-01-01", name: "New Year's Day" },
] as const;

const holidayDays = HOLIDAYS.map((h) => toDay(h.date));

export const LEAVES = [
  { id: "l-1", userId: "u-erwan", kind: "paid", start: "2026-11-23", end: "2026-11-27", status: "approved", decidedById: "u-maria" }, // off on the dojo day
  { id: "l-2", userId: "u-alice", kind: "paid", start: "2026-12-21", end: "2026-12-31", status: "pending" }, // 8 days: Christmas is a holiday
  { id: "l-3", userId: "u-beatriz", kind: "rtt", start: "2026-11-30", end: "2026-11-30", status: "approved", decidedById: "u-victoria" },
  { id: "l-4", userId: "u-maria", kind: "paid", start: "2026-12-24", end: "2027-01-01", status: "approved", decidedById: "u-jamil" }, // 5 days
  { id: "l-5", userId: "u-victoria", kind: "paid", start: "2026-11-16", end: "2026-11-20", status: "approved", decidedById: "u-jamil" },
  { id: "l-6", userId: "u-beatriz", kind: "paid", start: "2026-12-14", end: "2026-12-18", status: "pending" },
  { id: "l-7", userId: "u-erwan", kind: "unpaid", start: "2026-10-05", end: "2026-10-06", status: "rejected", decidedById: "u-maria" },
].map((l) => ({ ...l, days: countWorkingDays(toDay(l.start), toDay(l.end), holidayDays) }));

export const SIGN_INS = [
  { userId: "u-alice", at: "2026-11-10T08:55:00Z" },
  { userId: "u-jamil", at: "2026-11-10T07:40:00Z" },
  { userId: "u-maria", at: "2026-11-11T09:10:00Z" },
] as const;

export async function seed(db: PrismaClient) {
  await db.signIn.deleteMany();
  await db.authCode.deleteMany();
  await db.accessRequest.deleteMany();
  await db.access.deleteMany();
  await db.leave.deleteMany();
  await db.holiday.deleteMany();
  await db.app.deleteMany();
  await db.user.updateMany({ data: { managerId: null } });
  await db.user.deleteMany();

  for (const u of USERS) await db.user.create({ data: { ...u, managerId: null } });
  for (const u of USERS) if (u.managerId) await db.user.update({ where: { id: u.id }, data: { managerId: u.managerId } });

  await db.app.createMany({ data: APPS.map((a) => ({ ...a })) });
  await db.access.createMany({
    data: ACCESSES.map((a) => ({
      userId: a.userId,
      appId: a.appId,
      grantedById: "u-jamil",
      grantedAt: new Date(a.grantedAt),
      revokedAt: a.revokedAt ? new Date(a.revokedAt) : null,
    })),
  });
  await db.accessRequest.createMany({
    data: ACCESS_REQUESTS.map((r) => ({
      ...r,
      createdAt: new Date(r.createdAt),
      decidedAt: "decidedAt" in r ? new Date(r.decidedAt) : null,
    })),
  });
  await db.holiday.createMany({ data: HOLIDAYS.map((h) => ({ date: toDay(h.date), name: h.name })) });
  await db.leave.createMany({
    data: LEAVES.map(({ start, end, ...l }) => ({
      ...l,
      startDate: toDay(start),
      endDate: toDay(end),
      createdAt: new Date("2026-11-02"),
      decidedAt: l.decidedById ? new Date("2026-11-03") : null,
    })),
  });
  await db.signIn.createMany({ data: SIGN_INS.map((s) => ({ ...s, at: new Date(s.at), method: "sso" })) });
}

if (process.argv[1]?.endsWith("seed.ts")) {
  const db = new PrismaClient();
  seed(db)
    .then(() => console.log(`Seeded ${USERS.length} users, ${APPS.length} apps, ${LEAVES.length} leaves.`))
    .finally(() => db.$disconnect());
}
