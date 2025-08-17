"use client";

import { CarSellingBenefitsForm } from "../../components/car-selling-benefits-form";
import { createInsuranceCarSellingBenefit, updateInsuranceCarSellingBenefit, deleteInsuranceCarSellingBenefit } from "@/actions/inserts";
import { insuranceCarSellingBenefits } from "@/db/schema";
import { InferSelectModel } from "drizzle-orm";

type Benefit = InferSelectModel<typeof insuranceCarSellingBenefits>;

export function InsuranceBenefitsForm({ benefits }: { benefits: Benefit[] }) {
  return (
    <CarSellingBenefitsForm
      benefits={benefits}
      onCreateBenefit={async (data) => { await createInsuranceCarSellingBenefit(data); }}
      onUpdateBenefit={async (id, data) => { await updateInsuranceCarSellingBenefit(id, data); }}
      onDeleteBenefit={async (id) => { await deleteInsuranceCarSellingBenefit(id); }}
    />
  );
}
