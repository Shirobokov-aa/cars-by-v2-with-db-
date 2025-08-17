import { getCarEvaluationSection } from "@/actions/query";
import { CarEvaluationSectionForm } from "./components/car-evaluation-section-form";
import { CarEvaluationBenefitsForm } from "./components/car-evaluation-benefits-form";
import Link from "next/link";

export default async function CarEvaluationPage() {
  const data = await getCarEvaluationSection();

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="space-y-10">
        <div>
          <h2 className="text-2xl font-bold mb-6">Управление секцией оценки автомобиля</h2>
          <div className="mb-6">
            <Link href="/admin" className="hover:text-blue-800">
              ← Вернуться в админ-панель
            </Link>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <CarEvaluationSectionForm initialData={data.section} />
          </div>
        </div>

        <div>
          <div className="bg-white p-6 rounded-lg shadow">
            <CarEvaluationBenefitsForm benefits={data.benefits} />
          </div>
        </div>
      </div>
    </div>
  );
}
