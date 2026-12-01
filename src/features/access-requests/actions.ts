"use server";

// Feature 4 · server actions: read the current user, call the seam, refresh the pages that show it.
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/session";
import { ForbiddenError } from "@/lib/roles";
import { AccessRequestError, cancelRequest, requestAccess, requestAccessToApps, type WizardResult } from ".";

function refresh(appIds: string[]) {
  revalidatePath("/requests");
  revalidatePath("/my-apps");
  revalidatePath("/");
  for (const id of appIds) revalidatePath(`/apps/${id}`);
}

function messageOf(error: unknown): string {
  if (error instanceof AccessRequestError || error instanceof ForbiddenError) return error.message;
  console.error(error);
  return "Something went wrong. Try again in a moment.";
}

export type FormState = { error?: string; outcome?: "granted" | "pending" };

export async function requestAccessAction(_: FormState, form: FormData): Promise<FormState> {
  const appId = String(form.get("appId") ?? "");
  try {
    const me = await getCurrentUser();
    const outcome = await requestAccess(me, { appId, reason: String(form.get("reason") ?? "") }, new Date());
    refresh([appId]);
    return { outcome };
  } catch (error) {
    return { error: messageOf(error) };
  }
}

export type WizardState = { error?: string; results?: WizardResult[] };

export async function requestAppsAction(input: { appIds: string[]; purpose: string; details: string }): Promise<WizardState> {
  try {
    const me = await getCurrentUser();
    const results = await requestAccessToApps(me, { appIds: input.appIds, answers: input }, new Date());
    refresh(input.appIds);
    return { results };
  } catch (error) {
    return { error: messageOf(error) };
  }
}

export async function cancelRequestAction(requestId: string): Promise<{ error?: string }> {
  try {
    const me = await getCurrentUser();
    const { appId } = await cancelRequest(me, requestId);
    refresh([appId]);
    return {};
  } catch (error) {
    return { error: messageOf(error) };
  }
}
