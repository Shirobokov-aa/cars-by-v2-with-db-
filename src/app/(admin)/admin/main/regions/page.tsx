import { getRegionsSection } from "@/actions/query";
import { RegionsSectionForm } from "./components/regions-section-form";
import { RegionsForm } from "./components/regions-form";
import Link from "next/link";

export default async function RegionsPage() {
  const { section, regions } = await getRegionsSection();

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Редактирование секции &quot;Регионы&quot;</h1>
        <p className="text-muted-foreground">Здесь вы можете изменить заголовок, подзаголовок и список регионов</p>
      </div>
      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
      <div className="space-y-10">
        <div>
          <h2 className="text-2xl font-bold mb-4">Основные настройки</h2>
          <RegionsSectionForm initialData={section} />
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Управление регионами</h2>
          <RegionsForm regions={regions} />
        </div>
      </div>
    </div>
  );
}
