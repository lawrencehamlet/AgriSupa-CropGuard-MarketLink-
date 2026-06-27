type SkeletonProps = {
  className?: string;
};

/** Shimmer placeholder block. Compose these to mirror real content layout. */
export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      className={`shimmer rounded-xl ${className}`}
      aria-hidden="true"
    />
  );
}
