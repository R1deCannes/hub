import { ComingSoon } from "@/components/coming-soon";

// Feature 1 · SSO — /sso/authorize : the fictional identity provider "Nova ID".
// It plays the company directory: it signs a person in and sends a one-time code to /sso/callback.
export default async function IdpPage() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">Nova ID</h1>
      <ComingSoon feature={1} title="Identity provider" />
    </main>
  );
}
