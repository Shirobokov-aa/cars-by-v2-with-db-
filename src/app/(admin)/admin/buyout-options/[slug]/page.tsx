import { notFound } from "next/navigation";
import { getBuyoutOptionBySlug, getBuyoutOptionsCarSellingBenefits } from "@/actions/query";
import { BuyoutOptionDetailsForm } from "../components/buyout-option-details-form";
import { BuyoutOptionContentList } from "../components/buyout-option-content-list";
import { BuyoutOptionsBenefitsForm } from "../components/buyout-options-benefits-form";
import Link from "next/link";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BuyoutOptionPage({ params }: PageProps) {
  const { slug } = await params;
  const option = await getBuyoutOptionBySlug(slug);
  const benefits = await getBuyoutOptionsCarSellingBenefits();

  if (!option) {
    notFound();
  }

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div>
        <h3 className="text-lg font-medium">Редактирование варианта выкупа</h3>
        <p className="text-sm text-muted-foreground">Управление основными настройками и контентом варианта выкупа</p>
      </div>
      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
      <div className="space-y-4">
        <div>
          <h4 className="text-base font-medium mb-2">Основные настройки</h4>
          <BuyoutOptionDetailsForm option={option} />
        </div>
        <div>
          <h4 className="text-base font-medium mb-2">Преимущества</h4>
          <BuyoutOptionsBenefitsForm benefits={benefits} />
        </div>
        <div>
          <h4 className="text-base font-medium mb-2">Контент</h4>
          <BuyoutOptionContentList option={option} />
        </div>
      </div>
    </div>
  );
}
