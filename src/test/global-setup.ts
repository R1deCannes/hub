import { execSync } from "node:child_process";

// Creates a fresh test database from the schema before the test run.
export default function setup() {
  execSync("node scripts/db-reset.mjs test", { stdio: "inherit" });
}
