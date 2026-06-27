export function CaseCardSkeleton() {
  return (
    <div className="flex flex-col rounded-xl border border-border-default bg-surface-card p-4 shadow-card">
      <div className="flex gap-3">
        <div className="skeleton h-20 w-20" />
        <div className="flex-1 space-y-2 pt-1">
          <div className="skeleton h-4 w-3/4" />
          <div className="skeleton h-3 w-1/2" />
        </div>
      </div>
      <div className="mt-3 space-y-2">
        <div className="skeleton h-3 w-full" />
        <div className="skeleton h-3 w-2/3" />
      </div>
      <div className="mt-3 border-t border-border-default pt-3">
        <div className="skeleton h-3 w-1/3" />
      </div>
    </div>
  );
}
