import { ComingSoon } from "@/components/coming-soon";

// Feature 4 · Request access — slot rendered by a shared page. Keep the name and the props.
export async function RequestAccess({ appId }: { appId: string }) {
  void appId;
  return <ComingSoon feature={4} title="Request access" />;
}
