import { ComingSoon } from "@/components/coming-soon";

// Feature 6 · My vacations — slot rendered by a shared page. Keep the name and the props.
export async function LeaveSummary({ userId }: { userId: string }) {
  void userId;
  return <ComingSoon feature={6} title="My vacations" />;
}
