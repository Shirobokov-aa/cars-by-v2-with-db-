import { useState } from "react"
import { type CarouselApi } from "@/components/ui/carousel"

export function useCarousel(images: string[]) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [api, setApi] = useState<CarouselApi>()

  const next = () => {
    if (api) {
      api.scrollNext()
    } else {
      setCurrentIndex((prevIndex) =>
        prevIndex + 1 === images.length ? 0 : prevIndex + 1
      )
    }
  }

  const prev = () => {
    if (api) {
      api.scrollPrev()
    } else {
      setCurrentIndex((prevIndex) =>
        prevIndex - 1 < 0 ? images.length - 1 : prevIndex - 1
      )
    }
  }

  const goTo = (index: number) => {
    if (api) {
      api.scrollTo(index)
    }
    setCurrentIndex(index)
  }

  return {
    currentIndex,
    api,
    setApi,
    next,
    prev,
    goTo,
  }
}
