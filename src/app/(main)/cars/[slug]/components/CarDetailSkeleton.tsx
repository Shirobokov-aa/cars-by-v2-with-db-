import { Skeleton } from "@/components/ui/skeleton"

export function CarDetailSkeleton() {
  return (
    <div className="mt-8">
      <Skeleton className="h-12 w-3/4 mb-8" />

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Скелетон для галереи */}
        <div className="space-y-4">
          <div className="relative h-[400px]">
            <Skeleton className="h-full w-full rounded-lg" />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((_, index) => (
              <Skeleton key={index} className="h-24 rounded-lg" />
            ))}
          </div>
        </div>

        {/* Скелетон для деталей */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg lg:p-6 p-3 shadow-sm">
            <Skeleton className="h-10 w-1/2 mb-6" />
            <div className="flex gap-4 mb-6">
              <Skeleton className="h-10 flex-1 rounded-md" />
              <Skeleton className="h-10 flex-1 rounded-md" />
            </div>
            <Skeleton className="h-6 w-3/4 mb-4" />
            <div className="space-y-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((_, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Skeleton className="w-4 h-4 rounded-full" />
                  <div className="flex justify-between w-full">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-4 w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <Skeleton className="h-8 w-1/4 mb-4" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-3/4" />
      </div>

      <div className="mt-8">
        <Skeleton className="h-8 w-1/4 mb-4" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </div>
    </div>
  )
}

