import { ComingSoon } from "@/components/coming-soon";

// Feature 7 · Who is off — slot rendered by a shared page. Keep the name and the props.
export async function WhoIsOff({ day }: { day: string }) {
  void day;
  return <ComingSoon feature={7} title="Who is off" />;
}
