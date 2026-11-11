// The dojo user picker: no password, real roles. Feature 1 (SSO) replaces it in the header.
import { db } from "@/lib/db";
import { switchUser } from "@/lib/actions";

export async function DevUserPicker({ meId }: { meId: string }) {
  const users = await db.user.findMany({ orderBy: { email: "asc" } });
  return (
    <form action={switchUser} className="flex items-center gap-2 text-sm">
      <label htmlFor="userId" className="text-muted-foreground">Dev user</label>
      <select id="userId" name="userId" defaultValue={meId} className="rounded border px-2 py-1">
        {users.map((u) => (
          <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
        ))}
      </select>
      <button className="rounded border px-2 py-1">Switch</button>
    </form>
  );
}
