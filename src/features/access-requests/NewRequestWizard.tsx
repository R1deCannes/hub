"use client";

// The New request wizard (prototype verdict on #27: variant B). Apps → What for? → Check → Sent.
import { useState, useTransition } from "react";
import { ArrowLeft, Ban, Briefcase, Building2, Check, Clock, GraduationCap, KeyRound, MoreHorizontal, Plus, UserPlus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { RequestableApp, WizardResult } from ".";
import { requestAppsAction } from "./actions";
import { AccessRequestError, PURPOSES, REASON_MAX, composeReason, type Purpose } from "./rules";

type Step = "closed" | "apps" | "purpose" | "check" | "sent";
const STEPS: Step[] = ["apps", "purpose", "check"];

const ICONS: Record<Purpose, typeof UserPlus> = {
  onboarding: UserPlus,
  "client-project": Briefcase,
  "internal-project": Building2,
  training: GraduationCap,
  other: MoreHorizontal,
};

const pill = "h-12 w-full rounded-full";
const chosen = "border-primary bg-secondary ring-2 ring-primary";

/** The reason the server will store, or null while the answers are not complete. */
function previewReason(purpose: string, details: string): string | null {
  try {
    return composeReason({ purpose, details });
  } catch (error) {
    if (error instanceof AccessRequestError) return null;
    throw error;
  }
}

export function NewRequestWizard({ apps, pendingCount, approvedCount }: { apps: RequestableApp[]; pendingCount: number; approvedCount: number }) {
  const [step, setStep] = useState<Step>("closed");
  const [ids, setIds] = useState<string[]>([]);
  const [purpose, setPurpose] = useState<Purpose | "">("");
  const [details, setDetails] = useState("");
  const [results, setResults] = useState<WizardResult[]>([]);
  const [error, setError] = useState<string>();
  const [sending, start] = useTransition();

  const askable = apps.filter((a) => a.state === "open");
  const notAskable = apps.filter((a) => a.state !== "open");
  const picked = askable.filter((a) => ids.includes(a.id));
  const reason = previewReason(purpose, details);
  const index = STEPS.indexOf(step);

  const back = () => setStep(index > 0 ? STEPS[index - 1] : "closed");
  const reset = () => { setStep("closed"); setIds([]); setPurpose(""); setDetails(""); setError(undefined); };
  const toggle = (id: string) => setIds((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const send = () =>
    start(async () => {
      const res = await requestAppsAction({ appIds: ids, purpose, details });
      if (res.error) return setError(res.error);
      setResults(res.results ?? []);
      setStep("sent");
    });

  if (step === "closed") {
    return (
      <section className="space-y-5 rounded-2xl bg-ink p-5 text-white">
        <dl className="grid grid-cols-3 gap-4">
          {[[pendingCount, "Pending"], [approvedCount, "Approved"], [askable.length, "Apps to ask"]].map(([value, label]) => (
            <div key={label}>
              <dd className="text-4xl font-bold tabular-nums">{value}</dd>
              <dt className="text-sm text-white/70">{label}</dt>
            </div>
          ))}
        </dl>
        <Button size="lg" onClick={() => setStep("apps")} disabled={askable.length === 0} className="h-12 rounded-full px-6">
          <Plus />New request
        </Button>
      </section>
    );
  }

  if (step === "sent") {
    return (
      <section className="space-y-3 rounded-2xl bg-sun p-6 text-ink" aria-live="polite">
        <p className="flex items-center gap-2 text-xl font-bold"><KeyRound className="size-6" />Sent</p>
        <ul className="space-y-1 text-sm">
          {results.map((r) => (
            <li key={r.appId} className="flex items-center gap-2">
              {r.outcome === "granted" ? <KeyRound className="size-4" /> : r.outcome === "pending" ? <Clock className="size-4" /> : <Ban className="size-4" />}
              <span className="font-semibold">{r.appName}</span>
              {r.outcome === "skipped" ? r.why : r.outcome === "granted" ? "Access granted" : "Pending"}
            </li>
          ))}
        </ul>
        <Button variant="outline" className="h-11 rounded-full bg-card" onClick={reset}>Done</Button>
      </section>
    );
  }

  return (
    <section className="space-y-5 rounded-2xl border bg-card p-5">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon-lg" aria-label="Back" onClick={back} disabled={sending}><ArrowLeft /></Button>
        <div className="flex flex-1 gap-1.5" aria-hidden>
          {STEPS.map((s, i) => <span key={s} className={`h-1.5 flex-1 rounded-full ${i <= index ? "bg-primary" : "bg-muted"}`} />)}
        </div>
        <span className="text-sm text-muted-foreground tabular-nums">{index + 1}/3</span>
      </div>

      {step === "apps" && (
        <>
          <h2 className="text-lg font-semibold">Which apps?</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {askable.map((a) => {
              const on = ids.includes(a.id);
              return (
                <Button key={a.id} type="button" variant="outline" aria-pressed={on} onClick={() => toggle(a.id)}
                  className={`relative h-auto min-h-24 flex-col items-start justify-start gap-2 rounded-2xl p-4 text-left whitespace-normal ${on ? chosen : ""}`}>
                  {on && <Check className="absolute top-3 right-3 size-5 text-primary" />}
                  <span className="font-semibold">{a.name}</span>
                  <span className="text-xs font-normal text-muted-foreground">
                    {[a.usedByTeam > 0 && `${a.usedByTeam} in your team`, a.full ? "Full" : a.selfService && "Self-service"].filter(Boolean).join(" · ")}
                  </span>
                </Button>
              );
            })}
            {notAskable.map((a) => (
              <Button key={a.id} type="button" variant="outline" disabled
                className="h-auto min-h-24 flex-col items-start justify-start gap-2 rounded-2xl p-4 text-left whitespace-normal">
                <span className="font-semibold">{a.name}</span>
                {a.state === "access"
                  ? <Badge className="bg-success/15 text-success">Access</Badge>
                  : <Badge className="bg-warning/15 text-warning">Pending</Badge>}
              </Button>
            ))}
          </div>
          <Button size="lg" className={pill} disabled={ids.length === 0} onClick={() => setStep("purpose")}>
            Next · {ids.length} app{ids.length === 1 ? "" : "s"}
          </Button>
        </>
      )}

      {step === "purpose" && (
        <>
          <h2 className="text-lg font-semibold">What for?</h2>
          <div className="grid gap-2 md:grid-cols-2">
            {(Object.keys(PURPOSES) as Purpose[]).map((p) => {
              const Icon = ICONS[p];
              return (
                <Button key={p} type="button" variant="outline" aria-pressed={purpose === p} onClick={() => setPurpose(p)}
                  className={`h-14 justify-start gap-3 rounded-2xl px-4 text-base ${purpose === p ? chosen : ""}`}>
                  <Icon className="size-5 text-primary" />{PURPOSES[p]}
                </Button>
              );
            })}
          </div>
          <Textarea aria-label="Details" placeholder={purpose === "other" ? "Details (required)" : "Details (optional)"}
            value={details} maxLength={REASON_MAX} onChange={(e) => setDetails(e.target.value)}
            aria-invalid={purpose === "other" && !reason} />
          <Button size="lg" className={pill} disabled={!reason} onClick={() => setStep("check")}>Next</Button>
        </>
      )}

      {step === "check" && reason && (
        <>
          <h2 className="text-lg font-semibold">Check and send</h2>
          <ul className="divide-y rounded-2xl border">
            {picked.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-2 p-3">
                <span className="font-medium">{a.name}</span>
                {a.selfService && !a.full
                  ? <span className="flex items-center gap-1 text-sm text-success"><KeyRound className="size-4" />Access at once</span>
                  : <span className="flex items-center gap-1 text-sm text-muted-foreground"><Clock className="size-4" />Waits for an admin</span>}
              </li>
            ))}
          </ul>
          <p className="rounded-xl bg-muted p-3 text-sm">“{reason}”</p>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button size="lg" className={pill} disabled={sending} onClick={send}>
            {sending ? "Sending…" : `Send ${ids.length} access request${ids.length === 1 ? "" : "s"}`}
          </Button>
        </>
      )}
    </section>
  );
}
