export default function Loading() {
  return (
    <div className="flex items-center justify-center py-32">
      <div className="flex flex-col items-center gap-4">
        <div className="h-5 w-5 animate-pulse border border-border bg-tag" />
        <span className="font-ui text-xs uppercase tracking-[0.12em] text-muted">
          Loading
        </span>
      </div>
    </div>
  );
}
