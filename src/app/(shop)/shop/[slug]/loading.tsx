import { Skeleton } from "@/components/ui/skeleton";

export default function ProductLoading() {
  return (
    <div aria-busy="true">
      <div className="h-14 bg-[#2f3915]" />
      <div className="grid md:grid-cols-2">
        <Skeleton className="aspect-square w-full" />
        <div className="flex flex-col gap-6 p-6 md:p-12">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      </div>
    </div>
  );
}
