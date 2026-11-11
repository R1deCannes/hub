import { ComingSoon } from "@/components/coming-soon";

// Feature 3 · My apps — slot rendered by a shared page. Keep the name and the props.
export async function MyAppsWidget({ userId }: { userId: string }) {
  void userId;
  return <ComingSoon feature={3} title="My apps" />;
}
