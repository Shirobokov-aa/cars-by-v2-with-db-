import { getCarsBuySection } from "@/actions/query";
import { CarsBuyForm } from "./components/cars-buy-form";
import Link from "next/link";

export default async function CarsBuyPage() {
  const data = await getCarsBuySection();

  console.log(data);

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Редактирование секции &quot;Какие автомобили мы выкупаем&quot;</h1>
        <p className="text-muted-foreground">Здесь вы можете изменить заголовок секции и список автомобилей</p>
      </div>
      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
      <CarsBuyForm initialData={data}  />
    </div>
  );
}
