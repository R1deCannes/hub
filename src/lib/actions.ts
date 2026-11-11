"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { DEV_COOKIE } from "./session";

// The dojo user picker. Feature 1 (SSO) replaces it.
export async function switchUser(formData: FormData) {
  const id = String(formData.get("userId") ?? "");
  (await cookies()).set(DEV_COOKIE, id, { path: "/" });
  revalidatePath("/", "layout");
}
