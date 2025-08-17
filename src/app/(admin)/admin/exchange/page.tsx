import { getExchangeSection, getExchangeCarSellingBenefits } from "@/actions/query";
import ExchangeForm from "./components/exchange-form";
import ExchangeContentForm from "./components/exchange-content-form";
import { ExchangeBenefitsForm } from "./components/exchange-benefits-form";
import Link from "next/link";

export default async function ExchangeAdminPage() {
  const { section, content } = await getExchangeSection();
  const benefits = await getExchangeCarSellingBenefits();

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Управление страницей обмена автомобилей</h1>
        <p className="text-muted-foreground">Здесь вы можете управлять содержимым страницы</p>
      </div>
      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
      <div className="space-y-10">
        <div>
          <ExchangeForm section={section} />
        </div>
        <div>
          <ExchangeBenefitsForm benefits={benefits} />
        </div>
        <div>
          <ExchangeContentForm content={content} />
        </div>
      </div>
    </div>
  );
}
