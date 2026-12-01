import { Suspense } from "react";
import Link from "next/link";
import { Clock, ExternalLink, KeyRound } from "lucide-react";
import { getCurrentUser } from "@/lib/session";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { AccessRequestError, formatDay, getAccessState, type AccessState } from ".";
import { RequestAccessForm } from "./RequestAccessForm";

const FULL = "This app is full: your request waits for a free seat.";

// Feature 4 · Request access — slot rendered by a shared page. Keep the name and the props.
export async function RequestAccess({ appId }: { appId: string }) {
  return (
    <section className="space-y-4 rounded-2xl border bg-card p-5">
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <KeyRound className="size-5 text-primary" />Access
      </h2>
      <Suspense fallback={<div className="h-24 animate-pulse rounded-xl bg-muted" aria-busy="true" aria-label="Loading" />}>
        <Body appId={appId} />
      </Suspense>
    </section>
  );
}

async function Body({ appId }: { appId: string }) {
  let state: AccessState;
  try {
    state = await getAccessState(await getCurrentUser(), appId);
  } catch (error) {
    if (error && typeof error === "object" && "digest" in error) throw error; // let Next redirects through
    if (!(error instanceof AccessRequestError)) console.error(error);
    const message = error instanceof AccessRequestError ? error.message : "Your access could not be loaded.";
    return <p className="text-sm text-destructive">{message} Reload the page, or open your access requests.</p>;
  }

  if (state.kind === "access") {
    return (
      <div className="space-y-3">
        <p className="flex flex-wrap items-center gap-2">
          <Badge className="bg-success/15 text-success">You have access</Badge>
          <span className="text-sm text-muted-foreground">Since {formatDay(state.grantedAt)}</span>
        </p>
        <a href={state.url} target="_blank" rel="noreferrer" className={buttonVariants({ size: "lg", className: "h-11 rounded-full px-6" })}>
          Open <ExternalLink />
        </a>
      </div>
    );
  }

  if (state.kind === "pending") {
    return (
      <div className="space-y-2">
        <p className="flex flex-wrap items-center gap-2">
          <Badge className="bg-warning/15 text-warning"><Clock />Request pending</Badge>
          <span className="text-sm text-muted-foreground">{formatDay(state.createdAt)}</span>
        </p>
        <p className="text-sm">“{state.reason}”</p>
        {state.full && <p className="text-sm text-muted-foreground">{FULL}</p>}
        <Link href="/requests" className={buttonVariants({ variant: "link", className: "px-0" })}>Access requests</Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {state.lastRejection && (
        <p className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
          Your last request was rejected{state.lastRejection.note ? `: ${state.lastRejection.note}` : "."}
        </p>
      )}
      {(state.full || state.selfService) && (
        <p className="text-sm text-muted-foreground">{state.full ? FULL : "Self-service: access at once."}</p>
      )}
      <RequestAccessForm appId={appId} />
    </div>
  );
}
