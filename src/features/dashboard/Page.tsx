import { ComingSoon } from "@/components/coming-soon";

// Feature 9 · Admin dashboard — the page. Keep the default export.
export default async function Page() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">Admin dashboard</h1>
      <ComingSoon feature={9} title="Admin dashboard" />
    </main>
  );
}
