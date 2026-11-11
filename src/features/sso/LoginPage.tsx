import { ComingSoon } from "@/components/coming-soon";

// Feature 1 · SSO — /login : "Sign in with Nova ID". Keep the default export.
export default async function LoginPage() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">Sign in</h1>
      <ComingSoon feature={1} title="Single sign-on" />
    </main>
  );
}
