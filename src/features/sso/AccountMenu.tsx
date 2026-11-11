import { DevUserPicker } from "@/components/dev-user-picker";

// Feature 1 · SSO — slot in the header. Keep the name and the props.
// Until SSO is built it shows the dojo user picker. SSO replaces it: name, role, "Sign out".
export async function AccountMenu({ user }: { user: { id: string; name: string; role: string } }) {
  return <DevUserPicker meId={user.id} />;
}
