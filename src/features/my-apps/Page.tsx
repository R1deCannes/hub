import { ComingSoon } from "@/components/coming-soon";

// Feature 3 · My apps — the page. Keep the default export.
export default async function Page() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">My apps</h1>
      <ComingSoon feature={3} title="My apps" />
    </main>
  );
}
