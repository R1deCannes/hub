// FROZEN for the dojo: the page of one app. Two features plug in through slots.
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { CATEGORIES, type Category } from "@/lib/catalog";
import { Badge } from "@/components/ui/badge";
import { AppDetails } from "@/features/catalog/AppDetails";
import { RequestAccess } from "@/features/access-requests/RequestAccess";

export default async function AppPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const app = await db.app.findUnique({ where: { id } });
  if (!app) notFound();
  return (
    <main className="space-y-6">
      <div className="flex items-start gap-4">
        <div className="flex-1 space-y-2">
          <h1 className="text-2xl font-semibold">{app.name}</h1>
          <p>{app.description}</p>
        </div>
        <Badge variant="secondary">{CATEGORIES[app.category as Category] ?? app.category}</Badge>
      </div>
      <section className="grid gap-3 md:grid-cols-2">
        <AppDetails appId={app.id} />
        <RequestAccess appId={app.id} />
      </section>
    </main>
  );
}
