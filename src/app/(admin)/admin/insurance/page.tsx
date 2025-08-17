import { getInsuranceSection, getInsuranceCarSellingBenefits, getInsuranceFeatures, getInsurancePartners } from "@/actions/query";
import InsuranceForm from "./components/insurance-form";
import InsuranceContentForm from "./components/insurance-content-form";
import { InsuranceBenefitsForm } from "./components/insurance-benefits-form";
import InsuranceFeaturesForm from "./components/insurance-features-form";
import InsurancePartnersForm from "./components/insurance-partners-form";
import Link from "next/link";

export default async function InsuranceAdminPage() {
  const { section, content } = await getInsuranceSection();
  const benefits = await getInsuranceCarSellingBenefits();
  const features = await getInsuranceFeatures();
  const partners = await getInsurancePartners();

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Управление страницей страхования</h1>
        <p className="text-muted-foreground">Здесь вы можете управлять содержимым страницы</p>
      </div>
      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
      <div className="space-y-10">
        <div>
          <InsuranceForm section={section} />
        </div>
        <div>
          <InsuranceBenefitsForm benefits={benefits} />
        </div>
        <div>
          <InsuranceFeaturesForm features={features} />
        </div>
        <div>
          <InsurancePartnersForm partners={partners} />
        </div>
        <div>
          <InsuranceContentForm content={content} />
        </div>
      </div>
    </div>
  );
}
