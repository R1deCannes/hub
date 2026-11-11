import { ComingSoon } from "@/components/coming-soon";

// Feature 6 · My vacations — the page. Keep the default export.
export default async function Page() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">My vacations</h1>
      <ComingSoon feature={6} title="My vacations" />
    </main>
  );
}
