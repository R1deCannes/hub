// FROZEN for the dojo: the home page. Three features plug in through slots.
import { getCurrentUser } from "@/lib/session";
import { toDay } from "@/lib/leave";
import { MyAppsWidget } from "@/features/my-apps/MyAppsWidget";
import { LeaveSummary } from "@/features/leave/LeaveSummary";
import { WhoIsOff } from "@/features/calendar/WhoIsOff";

export default async function Home() {
  const me = await getCurrentUser();
  const today = toDay(new Date()).toISOString().slice(0, 10);
  return (
    <main className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Hello {me.name.split(" ")[0]}</h1>
        <p className="text-sm text-muted-foreground">{me.team} · {me.role}</p>
      </div>
      <section className="space-y-2">
        <h2 className="font-medium">My apps</h2>
        <MyAppsWidget userId={me.id} />
      </section>
      <section className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <h2 className="font-medium">My vacations</h2>
          <LeaveSummary userId={me.id} />
        </div>
        <div className="space-y-2">
          <h2 className="font-medium">Who is off today</h2>
          <WhoIsOff day={today} />
        </div>
      </section>
    </main>
  );
}
