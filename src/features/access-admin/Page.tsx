import { ComingSoon } from "@/components/coming-soon";

// Feature 5 · Manage access — the page. Keep the default export.
export default async function Page() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">Manage access</h1>
      <ComingSoon feature={5} title="Manage access" />
    </main>
  );
}
