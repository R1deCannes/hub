"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { requestAccessAction, type FormState } from "./actions";
import { REASON_MAX } from "./rules";

export function RequestAccessForm({ appId }: { appId: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(requestAccessAction, {});
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="appId" value={appId} />
      <div className="space-y-1.5">
        <Label htmlFor="reason" className="text-sm text-muted-foreground">Reason</Label>
        <Textarea id="reason" name="reason" required maxLength={REASON_MAX} placeholder="What do you need it for?"
          aria-invalid={!!state.error} aria-describedby={state.error ? "reason-error" : undefined} />
        {state.error && <p id="reason-error" className="text-sm text-destructive">{state.error}</p>}
      </div>
      <Button type="submit" size="lg" disabled={pending} className="h-11 rounded-full px-6">
        {pending ? "Sending…" : "Request access"}
      </Button>
    </form>
  );
}
