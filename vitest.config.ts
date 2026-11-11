import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  test: {
    environment: "node",
    env: { DATABASE_URL: "file:./test.db" },
    globalSetup: ["./src/test/global-setup.ts"],
    fileParallelism: false, // one SQLite file, so one test file at a time
  },
});
