import { ComingSoon } from "@/components/coming-soon";

// Feature 2 · App details — slot rendered by a shared page. Keep the name and the props.
export async function AppDetails({ appId }: { appId: string }) {
  void appId;
  return <ComingSoon feature={2} title="App details" />;
}
