import { ComingSoon } from "@/components/coming-soon";

// Feature 8 · Vacations admin — the page. Keep the default export.
export default async function Page() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">Vacations admin</h1>
      <ComingSoon feature={8} title="Vacations admin" />
    </main>
  );
}
