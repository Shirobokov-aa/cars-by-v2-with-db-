import { Metadata } from "next";
import {
  getGuaranteeSection,
  getGuaranteeCarSellingBenefits,
  getGuaranteeFeatures,
  getGuaranteeTariffs,
} from "@/actions/query";
import GuaranteeForm from "./components/guarantee-form";
import { GuaranteeBenefitsForm } from "./components/guarantee-benefits-form";
import GuaranteeContentForm from "./components/guarantee-content-form";
import GuaranteeFeaturesForm from "./components/guarantee-features-form";
import GuaranteeTariffsForm from "./components/guarantee-tariffs-form";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Управление страницей гарантии",
};

export default async function GuaranteeAdminPage() {
  const { section, content } = await getGuaranteeSection();
  const benefits = await getGuaranteeCarSellingBenefits();
  const features = await getGuaranteeFeatures();
  const tariffs = await getGuaranteeTariffs();

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Управление страницей гарантии</h1>
        <p className="text-muted-foreground">Здесь вы можете управлять содержимым страницы</p>
      </div>
      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
      <div className="space-y-10">
        <GuaranteeForm section={section} />
        <GuaranteeBenefitsForm benefits={benefits} />
        <GuaranteeFeaturesForm features={features} />
        <GuaranteeTariffsForm tariffs={tariffs} />
        <GuaranteeContentForm content={content} />
      </div>
    </div>
  );
}
