import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "./db";
import { sessionUserId } from "@/features/sso/session";

// Who is the current user?
// 1. Feature 1 (SSO) answers through sessionUserId(): a user id, or null = not signed in.
// 2. Until SSO is built it answers undefined, and the dojo user picker in the header decides.
// See docs/adr/0001.
export const DEV_COOKIE = "hub_dev_user";

export async function getCurrentUser() {
  const ssoId = await sessionUserId();
  if (ssoId === null) redirect("/login");
  if (ssoId) {
    const user = await db.user.findUnique({ where: { id: ssoId } });
    if (user) return user;
    redirect("/login");
  }
  const id = (await cookies()).get(DEV_COOKIE)?.value;
  const user = id ? await db.user.findUnique({ where: { id } }) : null;
  return user ?? (await db.user.findFirstOrThrow({ orderBy: { email: "asc" } }));
}

/** Same as getCurrentUser, but never redirects: null when SSO says nobody is signed in. */
export async function getOptionalUser() {
  const ssoId = await sessionUserId();
  if (ssoId === null) return null;
  if (ssoId) return db.user.findUnique({ where: { id: ssoId } });
  const id = (await cookies()).get(DEV_COOKIE)?.value;
  const user = id ? await db.user.findUnique({ where: { id } }) : null;
  return user ?? (await db.user.findFirstOrThrow({ orderBy: { email: "asc" } }));
}
