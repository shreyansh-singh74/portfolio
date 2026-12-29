export default function Loading() {
  return (
    <div className="flex items-center justify-center py-28" role="status" aria-live="polite">
      <div className="inline-flex items-center gap-2.5 rounded-full border border-[#e2e2e2] bg-white px-4 py-2 text-[13px] font-medium text-[#575757]">
        <span className="h-2 w-2 rounded-full bg-[#a8e4d6]" aria-hidden />
        <span>Loading…</span>
      </div>
    </div>
  );
}
