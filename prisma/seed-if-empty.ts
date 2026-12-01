// Production start (Railway): load the fictional seed only into an empty database,
// so a redeploy never erases what people did in the app.
import { PrismaClient } from "@prisma/client";
import { seed } from "./seed";

async function main() {
  const db = new PrismaClient();
  try {
    const users = await db.user.count();
    if (users === 0) {
      await seed(db);
      console.log("Empty database: fictional seed loaded.");
    } else {
      console.log(`Database already holds ${users} users: seed skipped.`);
    }
  } finally {
    await db.$disconnect();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
