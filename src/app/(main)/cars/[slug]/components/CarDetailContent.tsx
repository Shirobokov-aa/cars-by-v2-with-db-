import { notFound } from "next/navigation";
import { getCarBySlug } from "@/actions/query";
import { CarGallery } from "./CarGallery";
import CarDetailClient from "./CarDetailClient";

interface CarDetailContentProps {
  slug: string;
}

export async function CarDetailContent({ slug }: CarDetailContentProps) {
  const car = await getCarBySlug(slug);

  if (!car) {
    notFound();
  }

  const images: string[] = car.images || [];

  return (
    <div className="mt-8">
      <h1 className="text-4xl font-bold mb-8">{car.title}</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        <CarGallery images={images} title={car.title} />
        <CarDetailClient car={car} />
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Описание</h2>
        <p className="text-gray-700">{car.description}</p>
      </div>

      {car.features && car.features.length > 0 && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Особенности</h2>
          <ul className="list-disc list-inside space-y-2">
            {car.features.map((feature, index) => (
              <li key={index} className="text-gray-700">
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
