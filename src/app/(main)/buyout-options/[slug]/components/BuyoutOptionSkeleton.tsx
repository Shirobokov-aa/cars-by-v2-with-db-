import { Skeleton } from "@/components/ui/skeleton"

export function BuyoutOptionSkeleton() {
  return (
    <>
      <section className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-10">
        <Skeleton className="h-14 w-3/4 mb-10" />
        <div className="relative">
          <div className="relative mt-10">
            <Skeleton className="h-[300px] w-full rounded-[10px]" />
          </div>
        </div>

        <div className="mt-10 bg-white p-8 rounded-lg shadow-md">
          <Skeleton className="h-8 w-2/3 mb-4" />
          <div className="space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <Skeleton className="h-4 w-4 rounded-full" />
                <Skeleton className="h-6 w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Скелетон для AdvantageSection */}
      <section className="py-16">
        <div className="max-w-[1440px] mx-auto lg:px-10 px-5">
          <Skeleton className="h-12 w-1/2 mb-10" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-md">
                <Skeleton className="h-10 w-10 rounded-full mb-4" />
                <Skeleton className="h-6 w-3/4 mb-3" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Скелетон для CarSellingBenefits */}
      <section>
        <div className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-10">
          <Skeleton className="h-12 w-3/4 mb-10" />
          <div className="container mx-auto px-4 py-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white p-6 rounded-lg shadow-md">
                  <Skeleton className="h-8 w-8 rounded-full mb-4" />
                  <Skeleton className="h-6 w-2/3 mb-3" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Скелетон для CarEvaluationForm */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-[1440px] mx-auto lg:px-10 px-5">
          <Skeleton className="h-12 w-1/2 mx-auto mb-8" />
          <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-12 w-full rounded-md" />
              ))}
            </div>
            <Skeleton className="h-12 w-full mt-6 rounded-md" />
          </div>
        </div>
      </section>

      {/* Скелетон для TestimonialSection */}
      <section className="py-16">
        <div className="max-w-[1440px] mx-auto lg:px-10 px-5">
          <Skeleton className="h-12 w-1/3 mx-auto mb-10" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <Skeleton className="h-12 w-12 rounded-full mr-4" />
                  <div>
                    <Skeleton className="h-5 w-32 mb-2" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                </div>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Скелетон для CarEvaluationEnhanced */}
      <section className="py-16">
        <div className="max-w-[1440px] mx-auto lg:px-10 px-5">
          <Skeleton className="h-12 w-2/3 mx-auto mb-8" />
          <div className="grid md:grid-cols-2 gap-10">
            <Skeleton className="h-[400px] rounded-lg" />
            <div className="space-y-6">
              <Skeleton className="h-8 w-3/4 mb-4" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-3/4 mb-6" />
              <Skeleton className="h-12 w-1/2 rounded-md" />
            </div>
          </div>
        </div>
      </section>

      {/* Скелетон для ContentBlock */}
      <section className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-10">
        <div className="space-y-8">
          <Skeleton className="h-10 w-2/3 mb-6" />
          <Skeleton className="h-5 w-full mb-2" />
          <Skeleton className="h-5 w-full mb-2" />
          <Skeleton className="h-5 w-3/4 mb-8" />

          <Skeleton className="h-8 w-1/2 mb-6" />
          <div className="space-y-3">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-3/4" />
          </div>
        </div>
      </section>
    </>
  )
}

