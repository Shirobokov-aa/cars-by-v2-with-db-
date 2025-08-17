import { getAdvantagesSection } from "@/actions/query";
import { AdvantageForm } from "./components/advantage-form";
import Link from "next/link";

export default async function AdvantagesPage() {
  const advantages = await getAdvantagesSection();

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Управление преимуществами</h1>
        <p className="text-muted-foreground">
          Здесь вы можете управлять списком преимуществ, которые отображаются на главной странице.
        </p>
      </div>
      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold mb-4">Добавить новое преимущество</h2>
          <AdvantageForm />
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Существующие преимущества</h2>
          <div className="grid gap-6">
            {advantages.map((advantage) => (
              <div key={advantage.id} className="border p-4 rounded-lg">
                <AdvantageForm initialData={advantage} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
