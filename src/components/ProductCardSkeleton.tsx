export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-2 p-3 border border-border rounded-xl bg-card">
      <div className="w-full aspect-square rounded-lg bg-muted animate-pulse" />
      <div className="flex flex-col gap-1 mt-2">
        <div className="h-4 w-3/4 bg-muted rounded animate-pulse" />
        <div className="h-3 w-1/2 bg-muted rounded animate-pulse" />
      </div>
      <div className="flex items-center justify-between mt-2">
        <div className="h-5 w-1/3 bg-muted rounded animate-pulse" />
        <div className="h-10 w-10 bg-muted rounded-full animate-pulse" />
      </div>
    </div>
  );
}
