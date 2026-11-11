// Rebuilds a local SQLite file from the schema. The files hold fictional seed data only.
// We delete the file and push the schema to an empty database: no destructive migration runs.
import { execSync } from "node:child_process";
import { rmSync } from "node:fs";

const name = process.argv[2] ?? "dev"; // dev | test
const file = `prisma/${name}.db`;
for (const f of [file, `${file}-journal`]) rmSync(f, { force: true });
execSync("npx prisma db push --skip-generate", {
  env: { ...process.env, DATABASE_URL: `file:./${name}.db` },
  stdio: name === "test" ? "ignore" : "inherit",
});
