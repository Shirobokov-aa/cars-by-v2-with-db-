"use client";

import { CarSellingBenefitsForm } from "../../components/car-selling-benefits-form";
import { createCreditCarSellingBenefit, updateCreditCarSellingBenefit, deleteCreditCarSellingBenefit } from "@/actions/inserts";
import { creditCarSellingBenefits } from "@/db/schema";
import { InferSelectModel } from "drizzle-orm";

type Benefit = InferSelectModel<typeof creditCarSellingBenefits>;

export function CreditBenefitsForm({ benefits }: { benefits: Benefit[] }) {
  return (
    <CarSellingBenefitsForm
      benefits={benefits}
      onCreateBenefit={async (data) => { await createCreditCarSellingBenefit(data); }}
      onUpdateBenefit={async (id, data) => { await updateCreditCarSellingBenefit(id, data); }}
      onDeleteBenefit={async (id) => { await deleteCreditCarSellingBenefit(id); }}
    />
  );
}
