import { cars } from "@/db/schema";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { useState } from "react";
import ContactDialog from "@/components/ContactDialog";

interface ProductCardProps {
  car: typeof cars.$inferSelect;
  onClick?: () => void;
}

export default function ProductCard({ car, onClick }: ProductCardProps) {
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);

  return (
    <>
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="relative aspect-[4/3]">
          {car.images && car.images.length > 0 ? (
            <Image
              src={car.images[0]}
              alt={car.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200">
              <span className="text-gray-400">Нет изображения</span>
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-xl font-semibold mb-2">{car.title}</h3>
          <div className="space-y-2 mb-4">
            <p>Год выпуска: {car.year}</p>
            <p>Пробег: {car.mileage}</p>
            <p>Двигатель: {car.engine}</p>
            <p>КПП: {car.transmission}</p>
            <p>Привод: {car.drive}</p>
            <p className="text-2xl font-bold text-primary">{formatPrice(car.price)}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button className="flex-1" onClick={() => setIsContactDialogOpen(true)}>
              Оставить заявку
            </Button>
            <Link href={`/cars/${car.slug}`} className="flex-1">
              <Button variant="outline" className="w-full">Подробнее</Button>
            </Link>
            {onClick && (
              <Button variant="outline" onClick={onClick}>
                Быстрый просмотр
              </Button>
            )}
          </div>
        </div>
      </div>

      <ContactDialog
        open={isContactDialogOpen}
        onOpenChange={setIsContactDialogOpen}
        carTitle={car.title}
      />
    </>
  );
}
