import { getCarsSection } from "@/actions/query";
import { CarsSectionForm } from "./components/cars-section-form";
import { CarsForm } from "./components/cars-form";
import Link from "next/link";

export default async function CarsAdminPage() {
  const { section, cars } = await getCarsSection();

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Управление автомобилями</h1>
        <p className="text-muted-foreground">Здесь вы можете управлять списком автомобилей и настройками раздела</p>
      </div>
      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
      <div className="space-y-10">
        <div>
          <h2 className="text-2xl font-bold mb-4">Настройки раздела</h2>
          <CarsSectionForm section={section} />
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Список автомобилей</h2>
          <CarsForm cars={cars} />
        </div>
      </div>
    </div>
  );
}
