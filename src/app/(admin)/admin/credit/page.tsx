import { getCreditSection, getCreditCarSellingBenefits, getCreditFeatures, getCreditPartners } from "@/actions/query";
import CreditForm from "./components/credit-form";
import CreditContentForm from "./components/credit-content-form";
import { CreditBenefitsForm } from "./components/credit-benefits-form";
import CreditFeaturesForm from "./components/credit-features-form";
import CreditPartnersForm from "./components/credit-partners-form";
import Link from "next/link";

export default async function CreditAdminPage() {
  const { section, content } = await getCreditSection();
  const benefits = await getCreditCarSellingBenefits();
  const features = await getCreditFeatures();
  const partners = await getCreditPartners();

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Управление страницей кредитования</h1>
        <p className="text-muted-foreground">Здесь вы можете управлять содержимым страницы</p>
      </div>
      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
      <div className="space-y-10">
        <div>
          <CreditForm section={section} />
        </div>
        <div>
          <CreditBenefitsForm benefits={benefits} />
        </div>
        <div>
          <CreditFeaturesForm features={features} />
        </div>
        <div>
          <CreditPartnersForm partners={partners} />
        </div>
        <div>
          <CreditContentForm content={content} />
        </div>
      </div>
    </div>
  );
}
