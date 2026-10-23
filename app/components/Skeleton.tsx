import { cn } from "~/lib/utils";

const Skeleton = ({ className }: { className?: string }) => (
  <div className={cn("animate-pulse rounded-md bg-accent", className)} />
);

export const RowsSkeleton = ({ rows = 3 }: { rows?: number }) => (
  <div
    role="status"
    aria-label="Loading"
    className="divide-y overflow-hidden rounded-md border bg-panel"
  >
    {Array.from({ length: rows }, (_, index) => (
      <div key={index} className="flex items-center justify-between gap-4 p-5">
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-5 w-48 max-w-full" />
          <Skeleton className="h-4 w-72 max-w-full" />
        </div>
        <Skeleton className="h-10 w-20" />
      </div>
    ))}
  </div>
);

export default Skeleton;
