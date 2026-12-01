"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { cancelRequestAction } from "./actions";

/** Cancel in two steps: "Cancel", then "Confirm" or "Keep". 44 px high on a phone. */
export function CancelButton({ requestId, appName }: { requestId: string; appName: string }) {
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState<string>();
  const [pending, start] = useTransition();

  if (!asking) {
    return (
      <Button variant="outline" className="h-11 rounded-full md:h-8" onClick={() => setAsking(true)} aria-label={`Cancel the request for ${appName}`}>
        Cancel
      </Button>
    );
  }
  return (
    <span className="inline-flex flex-wrap items-center justify-end gap-2">
      <Button variant="destructive" className="h-11 rounded-full md:h-8" disabled={pending}
        onClick={() => start(async () => setError((await cancelRequestAction(requestId)).error))}>
        {pending ? "Cancelling…" : "Confirm"}
      </Button>
      <Button variant="ghost" className="h-11 rounded-full md:h-8" disabled={pending} onClick={() => setAsking(false)}>
        Keep
      </Button>
      {error && <span className="w-full text-right text-sm text-destructive">{error}</span>}
    </span>
  );
}
