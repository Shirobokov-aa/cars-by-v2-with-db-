"use client"

import * as React from "react"
import useEmblaCarousel from "embla-carousel-react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { customerPhotos } from "@/mock/customer-photos"
import Image from "next/image"
export function PhotoCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel()

  const scrollPrev = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-lg" ref={emblaRef}>
        <div className="flex">
          {customerPhotos.map((photo, index) => (
            <div key={index} className="relative flex-[0_0_100%] min-w-0">
              <Image src={photo.url || "/placeholder.svg"} alt={photo.alt} width={400} height={300} className="w-full aspect-[4/3] object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-4">
        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={scrollPrev}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={scrollNext}>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
