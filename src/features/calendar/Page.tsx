import { ComingSoon } from "@/components/coming-soon";

// Feature 7 · Team calendar — the page. Keep the default export.
export default async function Page() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">Team calendar</h1>
      <ComingSoon feature={7} title="Team calendar" />
    </main>
  );
}
