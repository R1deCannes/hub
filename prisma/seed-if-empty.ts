// Production start (Railway): load the fictional seed only into an empty database,
// so a redeploy never erases what people did in the app. A changed list of people reloads it.
import { PrismaClient } from "@prisma/client";
import { seed, USERS } from "./seed";

async function main() {
  const db = new PrismaClient();
  try {
    const users = await db.user.count();
    const known = await db.user.count({ where: { id: { in: USERS.map((u) => u.id) } } });
    if (users === 0) {
      await seed(db);
      console.log("Empty database: fictional seed loaded.");
    } else if (known < USERS.length) {
      // The people of the seed changed (a new seed version): start again from the new seed.
      await seed(db);
      console.log(`Database came from an older seed (${known}/${USERS.length} people): seed reloaded.`);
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
