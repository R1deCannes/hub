// Placeholder that each feature replaces. Seeing it in the app means: not built yet.
export function ComingSoon({ feature, title }: { feature: number; title: string }) {
  return (
    <div className="rounded-md border border-dashed border-muted-foreground/40 px-3 py-2 text-sm text-muted-foreground">
      Feature {feature} · {title} — coming soon
    </div>
  );
}
