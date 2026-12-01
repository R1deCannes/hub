import { Suspense } from "react";
import Link from "next/link";
import { Clock, Inbox } from "lucide-react";
import { getCurrentUser } from "@/lib/session";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDay, listMyRequests, listRequestableApps, type MyRequest } from ".";
import { CancelButton } from "./CancelButton";
import { NewRequestWizard } from "./NewRequestWizard";

type Tab = "pending" | "done";

// Feature 4 · My access requests — the page. Keep the default export.
export default async function Page({ searchParams }: { searchParams?: Promise<{ tab?: string }> }) {
  const tab: Tab = (await searchParams)?.tab === "done" ? "done" : "pending";
  return (
    <main className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Access requests</h1>
      <Suspense fallback={<Loading />}>
        <Content tab={tab} />
      </Suspense>
    </main>
  );
}

async function Content({ tab }: { tab: Tab }) {
  let data;
  try {
    const me = await getCurrentUser();
    data = await Promise.all([listRequestableApps(me), listMyRequests(me)]);
  } catch (error) {
    if (error && typeof error === "object" && "digest" in error) throw error; // let Next redirects through
    console.error(error);
    return (
      <p className="rounded-2xl border bg-card p-5 text-sm text-destructive">
        Your access requests could not be loaded. Reload the page in a moment.
      </p>
    );
  }
  const [apps, requests] = data;
  const pending = requests.filter((r) => r.status === "pending");
  const done = requests.filter((r) => r.status !== "pending");
  const shown = tab === "pending" ? pending : done;

  return (
    <>
      <NewRequestWizard apps={apps} pendingCount={pending.length} approvedCount={requests.filter((r) => r.status === "approved").length} />
      <section className="space-y-3">
        <nav className="flex gap-2" aria-label="Access requests">
          <TabLink href="/requests" active={tab === "pending"}><Clock />Pending · {pending.length}</TabLink>
          <TabLink href="/requests?tab=done" active={tab === "done"}>Done · {done.length}</TabLink>
        </nav>
        {shown.length === 0 ? <Empty any={requests.length > 0} /> : <List requests={shown} />}
      </section>
    </>
  );
}

function TabLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link href={href} aria-current={active ? "page" : undefined}
      className={buttonVariants({ variant: active ? "default" : "outline", className: "h-11 rounded-full px-4" })}>
      {children}
    </Link>
  );
}

function StatusBadge({ status }: { status: MyRequest["status"] }) {
  if (status === "pending") return <Badge className="bg-warning/15 text-warning">Pending</Badge>;
  if (status === "approved") return <Badge className="bg-success/15 text-success">Approved</Badge>;
  if (status === "rejected") return <Badge variant="destructive">Rejected</Badge>;
  return <Badge variant="secondary">Cancelled</Badge>;
}

function Decision({ r }: { r: MyRequest }) {
  if (!r.decidedAt) return <span className="text-muted-foreground">—</span>;
  return (
    <span>
      {r.decisionNote ?? "No note"}
      <span className="block text-xs text-muted-foreground">{r.decidedBy} · {formatDay(r.decidedAt)}</span>
    </span>
  );
}

function List({ requests }: { requests: MyRequest[] }) {
  return (
    <>
      <div className="hidden rounded-2xl border bg-card md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>App</TableHead><TableHead>Reason</TableHead><TableHead>Date</TableHead>
              <TableHead>Status</TableHead><TableHead>Decision</TableHead><TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium"><Link href={`/apps/${r.appId}`} className="hover:underline">{r.appName}</Link></TableCell>
                <TableCell className="max-w-72 truncate text-muted-foreground" title={r.reason}>{r.reason}</TableCell>
                <TableCell className="tabular-nums">{formatDay(r.createdAt)}</TableCell>
                <TableCell><StatusBadge status={r.status} /></TableCell>
                <TableCell className="whitespace-normal"><Decision r={r} /></TableCell>
                <TableCell className="text-right">{r.status === "pending" && <CancelButton requestId={r.id} appName={r.appName} />}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <ul className="space-y-3 md:hidden">
        {requests.map((r) => (
          <li key={r.id} className="space-y-2 rounded-2xl border bg-card p-5">
            <div className="flex items-center justify-between gap-2">
              <Link href={`/apps/${r.appId}`} className="font-semibold">{r.appName}</Link>
              <StatusBadge status={r.status} />
            </div>
            <p className="text-sm text-muted-foreground">{formatDay(r.createdAt)} · {r.reason}</p>
            {r.decidedAt && <p className="text-sm"><Decision r={r} /></p>}
            {r.status === "pending" && <CancelButton requestId={r.id} appName={r.appName} />}
          </li>
        ))}
      </ul>
    </>
  );
}

function Empty({ any }: { any: boolean }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border bg-card p-8 text-center">
      <Inbox className="size-8 text-muted-foreground" />
      <p className="text-sm">{any ? "Nothing here" : "No request yet"}</p>
      <Link href="/apps" className={buttonVariants({ variant: "outline", className: "h-11 rounded-full px-5" })}>Browse apps</Link>
    </div>
  );
}

function Loading() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading">
      <div className="h-24 animate-pulse rounded-2xl bg-muted" />
      <div className="flex gap-2"><div className="h-11 w-32 animate-pulse rounded-full bg-muted" /><div className="h-11 w-24 animate-pulse rounded-full bg-muted" /></div>
      <div className="h-40 animate-pulse rounded-2xl bg-muted" />
    </div>
  );
}
