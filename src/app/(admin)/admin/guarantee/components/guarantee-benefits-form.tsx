"use client";

import { CarSellingBenefitsForm } from "../../components/car-selling-benefits-form";
import { createGuaranteeCarSellingBenefit, updateGuaranteeCarSellingBenefit, deleteGuaranteeCarSellingBenefit } from "@/actions/inserts";
import { guaranteeCarSellingBenefits } from "@/db/schema";
import { InferSelectModel } from "drizzle-orm";

type Benefit = InferSelectModel<typeof guaranteeCarSellingBenefits>;

export function GuaranteeBenefitsForm({ benefits }: { benefits: Benefit[] }) {
  return (
    <CarSellingBenefitsForm
      benefits={benefits}
      onCreateBenefit={async (data) => { await createGuaranteeCarSellingBenefit(data); }}
      onUpdateBenefit={async (id, data) => { await updateGuaranteeCarSellingBenefit(id, data); }}
      onDeleteBenefit={async (id) => { await deleteGuaranteeCarSellingBenefit(id); }}
    />
  );
}
