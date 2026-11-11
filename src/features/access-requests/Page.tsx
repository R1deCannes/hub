import { ComingSoon } from "@/components/coming-soon";

// Feature 4 · My access requests — the page. Keep the default export.
export default async function Page() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">My access requests</h1>
      <ComingSoon feature={4} title="My access requests" />
    </main>
  );
}
