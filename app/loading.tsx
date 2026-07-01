export default function Loading() {
  return (
    <div className="flex items-center justify-center py-32">
      <div className="flex flex-col items-center gap-4">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-foreground/20 border-t-foreground" />
        <span className="text-xs font-mono uppercase tracking-wider text-foreground/50">
          Loading
        </span>
      </div>
    </div>
  );
}
