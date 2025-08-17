"use client";

import { CarSellingBenefitsForm } from "../../components/car-selling-benefits-form";
import { createStateNumbersCarSellingBenefit, updateStateNumbersCarSellingBenefit, deleteStateNumbersCarSellingBenefit } from "@/actions/inserts";
import { stateNumbersCarSellingBenefits } from "@/db/schema";
import { InferSelectModel } from "drizzle-orm";

type Benefit = InferSelectModel<typeof stateNumbersCarSellingBenefits>;

export function StateNumbersBenefitsForm({ benefits }: { benefits: Benefit[] }) {
  return (
    <CarSellingBenefitsForm
      benefits={benefits}
      onCreateBenefit={async (data) => { await createStateNumbersCarSellingBenefit(data); }}
      onUpdateBenefit={async (id, data) => { await updateStateNumbersCarSellingBenefit(id, data); }}
      onDeleteBenefit={async (id) => { await deleteStateNumbersCarSellingBenefit(id); }}
    />
  );
}
