import { getStateNumbersSection, getStateNumbersCarSellingBenefits } from "@/actions/query";
import StateNumbersForm from "./components/state-numbers-form";
import StateNumbersContentForm from "./components/state-numbers-content-form";
import { StateNumbersBenefitsForm } from "./components/state-numbers-benefits-form";
import Link from "next/link";

export default async function StateNumbersAdminPage() {
  const { section, content } = await getStateNumbersSection();
  const benefits = await getStateNumbersCarSellingBenefits();

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Управление страницей выкупа госномеров</h1>
        <p className="text-muted-foreground">Здесь вы можете управлять содержимым страницы</p>
      </div>
      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
      <div className="space-y-10">
        <div>
          <StateNumbersForm section={section} />
        </div>
        <div>
          <StateNumbersBenefitsForm benefits={benefits} />
        </div>
        <div>
          <StateNumbersContentForm content={content} />
        </div>
      </div>
    </div>
  );
}
