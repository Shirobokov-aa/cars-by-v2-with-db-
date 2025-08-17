"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import ContactDialog from "@/components/ContactDialog";
import { cars } from "@/db/schema";

interface CarDetailClientProps {
  car: typeof cars.$inferSelect;
}

export default function CarDetailClient({ car }: CarDetailClientProps) {
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg lg:p-6 p-3 shadow-sm">
        <div className="text-3xl font-bold text-black mb-6">
          {car.price.toLocaleString("ru-RU", { style: "currency", currency: "RUB" })}
        </div>

        <div className="flex gap-4 mb-6">
          <Button
            onClick={() => setIsContactDialogOpen(true)}
            className="flex-1 bg-[#7B68EE] hover:bg-[#6A5ACD]"
          >
            Оставить заявку
          </Button>
          <Link href="/credit">
            <Button className="flex-1" variant="outline">
              Кредит
            </Button>
          </Link>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Технические характеристики:</h2>
          <div className="space-y-2 lg:text-base text-[13px]">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 text-green-500">✓</div>
              <span>{car.inStock ? "В наличии" : "Нет в наличии"}</span>
            </div>
            {[
              { label: "Год выпуска", value: car.year },
              { label: "Кузов", value: car.body },
              { label: "КПП", value: car.transmission },
              { label: "Привод", value: car.drive },
              { label: "Двигатель", value: car.engine },
              { label: "Пробег", value: car.mileage },
              { label: "Цвет", value: car.color },
              { label: "Состояние", value: car.condition },
              { label: "Документы", value: car.documents },
              { label: "История", value: car.history || "Нет информации" },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-4 h-4 text-gray-500">✓</div>
                <span className="flex justify-between w-full">
                  <span className="text-gray-600">{item.label}:</span>
                  <span className="font-medium">{item.value}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ContactDialog
        open={isContactDialogOpen}
        onOpenChange={setIsContactDialogOpen}
        carTitle={car.title}
      />
    </div>
  );
}
