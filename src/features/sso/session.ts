// Feature 1 · SSO — who is signed in?
// Return a user id when a valid session exists, null when SSO is on and nobody is signed in.
// undefined = "SSO is not built yet": src/lib/session.ts then uses the dojo user picker.
export async function sessionUserId(): Promise<string | null | undefined> {
  return undefined;
}
