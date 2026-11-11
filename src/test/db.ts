import { db } from "@/lib/db";
import { seed } from "../../prisma/seed";

export { db };
export { USERS, APPS, ACCESSES, ACCESS_REQUESTS, LEAVES, HOLIDAYS, DOJO_DAY } from "../../prisma/seed";

// Call in beforeEach: every test starts from the same fictional seed.
export async function resetDb() {
  await seed(db);
}

// The seeded actors, by role. Pass them to your seam functions.
export const employee = { id: "u-alice", role: "employee" }; // Product, manager: Diane
export const otherEmployee = { id: "u-chen", role: "employee" }; // Data, manager: Farah
export const manager = { id: "u-diane", role: "manager" }; // manages Alice and Bilal
export const admin = { id: "u-emile", role: "admin" };
