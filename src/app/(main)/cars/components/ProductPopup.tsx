import { cars } from "@/db/schema";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

interface ProductPopupProps {
  car: typeof cars.$inferSelect;
  onClose: () => void;
}

export default function ProductPopup({ car, onClose }: ProductPopupProps) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative aspect-[4/3]">
            {car.images && car.images.length > 0 ? (
              <Image
                src={car.images[0]}
                alt={car.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover rounded-lg hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-200 rounded-lg">
                <span className="text-gray-400">Нет изображения</span>
              </div>
            )}
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">{car.title}</h2>
            <div className="space-y-2">
              <p>Год выпуска: {car.year}</p>
              <p>Пробег: {car.mileage}</p>
              <p>Двигатель: {car.engine}</p>
              <p>КПП: {car.transmission}</p>
              <p>Привод: {car.drive}</p>
              <p>Кузов: {car.body}</p>
              <p>Цвет: {car.color}</p>
              <p>Состояние: {car.condition}</p>
              <p>Документы: {car.documents}</p>
              {car.history && <p>История: {car.history}</p>}
            </div>
            <p className="text-3xl font-bold text-primary">{formatPrice(car.price)}</p>
            <div className="flex gap-4">
              <Link href={`/cars/${car.slug}`} className="flex-1">
                <Button className="w-full">Подробнее</Button>
              </Link>
              <Link href="/rate-car" className="flex-1">
                <Button variant="outline" className="w-full">Оценить свой автомобиль</Button>
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
