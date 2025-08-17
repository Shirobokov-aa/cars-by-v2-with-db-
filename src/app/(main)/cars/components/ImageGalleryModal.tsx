import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { X } from "lucide-react"; // Импортируем иконку закрытия
import Image from "next/image";
import { useEffect, useState } from "react";
import type { CarouselApi } from "@/components/ui/carousel";

interface ImageGalleryModalProps {
  images: string[];
  title: string;
  currentIndex: number;
  onClose: () => void;
}

export default function ImageGalleryModal({ images, title, currentIndex, onClose }: ImageGalleryModalProps) {
  const [api, setApi] = useState<CarouselApi>();

  useEffect(() => {
    if (api) {
      api.scrollTo(currentIndex);
    }
  }, [api, currentIndex]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="relative w-full h-screen flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-gray-300 z-50"
        >
          <X size={32} />
        </button>

        <div className="w-full max-w-[90vw] h-[80vh] relative">
          <Carousel className="w-full h-full" setApi={setApi}>
            <CarouselContent className="h-full">
              {images.map((image, index) => (
                <CarouselItem key={index} className="h-full">
                  <div className="relative w-full h-[80vh]">
                    <Image
                      src={image}
                      alt={`${title} - изображение ${index + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 90vw"
                      priority={index === currentIndex}
                      className="object-contain"
                      quality={100}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4 text-white hover:text-gray-300" />
            <CarouselNext className="right-4 text-white hover:text-gray-300" />
          </Carousel>
        </div>
      </div>
    </div>
  );
}
