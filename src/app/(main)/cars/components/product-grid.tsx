"use client";

import { useState, useEffect } from "react";
import { cars } from "@/db/schema";
import ProductCard from "./product-card";
import ProductPopup from "./ProductPopup";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";

interface ProductGridProps {
  initialCars?: typeof cars.$inferSelect[];
  maxItems?: number;
}

export default function ProductGrid({ initialCars = [], maxItems }: ProductGridProps) {
  const [selectedProduct, setSelectedProduct] = useState<typeof cars.$inferSelect | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const displayedCars = maxItems ? initialCars.slice(0, maxItems) : initialCars;

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  return (
    <>
      {isMobile ? (
        <div>
          <Carousel>
            <CarouselContent>
              {displayedCars.map((car) => (
                <CarouselItem className="relative top-5 min-h-[370px]" key={car.id}>
                  <ProductCard car={car} onClick={() => setSelectedProduct(car)} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
          {displayedCars.map((car) => (
            <ProductCard key={car.id} car={car} onClick={() => setSelectedProduct(car)} />
          ))}
        </div>
      )}

      {selectedProduct && (
        <ProductPopup car={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </>
  );
}
