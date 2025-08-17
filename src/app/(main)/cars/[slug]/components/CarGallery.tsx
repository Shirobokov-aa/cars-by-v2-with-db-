'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCarousel } from '@/hooks/use-carousel';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import ImageGalleryModal from '../../components/ImageGalleryModal';

interface CarGalleryProps {
  images: string[];
  title: string;
}

export function CarGallery({ images, title }: CarGalleryProps) {
  const { currentIndex, setApi, goTo } = useCarousel([]);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  return (
    <div className="space-y-4">
      <Carousel className="w-full" setApi={setApi}>
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={index}>
              <div className="relative h-[400px]" onClick={() => setIsGalleryOpen(true)}>
                <Image
                  src={image}
                  alt={`${title} - изображение ${index + 1}`}
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className='lg:block hidden' />
        <CarouselNext className='lg:block hidden' />
      </Carousel>

      <div className="grid grid-cols-4 gap-2">
        {images.map((image, index) => (
          <div
            key={index}
            className={`relative h-24 cursor-pointer transition-all duration-200 ${
              currentIndex === index ? "ring-2 ring-[#7B68EE] ring-offset-2" : "hover:opacity-75"
            }`}
            onClick={() => goTo(index)}
          >
            <Image
              src={image}
              alt={`${title} - превью ${index + 1}`}
              fill
              className="object-cover rounded-lg"
            />
          </div>
        ))}
      </div>

      {isGalleryOpen && (
        <ImageGalleryModal
          images={images}
          title={title}
          currentIndex={currentIndex}
          onClose={() => setIsGalleryOpen(false)}
        />
      )}
    </div>
  );
}
