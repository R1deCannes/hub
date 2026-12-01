import { db } from "@/lib/db";
import { seed } from "../../prisma/seed";

export { db };
export { USERS, APPS, ACCESSES, ACCESS_REQUESTS, LEAVES, HOLIDAYS, DOJO_DAY } from "../../prisma/seed";

// Call in beforeEach: every test starts from the same fictional seed.
export async function resetDb() {
  await seed(db);
}

// The seeded actors, by role. Pass them to your seam functions.
export const employee = { id: "u-alice", role: "employee" }; // Product, manager: Maria
export const otherEmployee = { id: "u-beatriz", role: "employee" }; // Data, manager: Victoria
export const manager = { id: "u-maria", role: "manager" }; // manages Alice and Erwan
export const admin = { id: "u-jamil", role: "admin" };
