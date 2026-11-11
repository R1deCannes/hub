import { ComingSoon } from "@/components/coming-soon";

// Feature 2 · SaaS catalog — the page. Keep the default export.
export default async function Page() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">SaaS catalog</h1>
      <ComingSoon feature={2} title="SaaS catalog" />
    </main>
  );
}
