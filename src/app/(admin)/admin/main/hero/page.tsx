import { getHeroSection } from "@/actions/query";
import { HeroForm } from "./components/hero-form";
import Link from "next/link";

export default async function HeroPage() {
  const { data, error } = await getHeroSection();

  return (
    <div className="container mx-auto py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Редактирование Hero секции</h1>
        <p className="text-gray-500 mt-2">Здесь вы можете изменить содержимое главной hero секции</p>
      </div>
      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
      {error ? (
        <div className="bg-red-50 p-4 rounded-md">
          <p className="text-red-500">Ошибка загрузки данных: {error}</p>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-md shadow-sm">
          <HeroForm initialData={data} />
        </div>
      )}
    </div>
  );
}
