"use client";

import { CarSellingBenefitsForm } from "../../components/car-selling-benefits-form";
import { createExchangeCarSellingBenefit, updateExchangeCarSellingBenefit, deleteExchangeCarSellingBenefit } from "@/actions/inserts";
import { exchangeCarSellingBenefits } from "@/db/schema";
import { InferSelectModel } from "drizzle-orm";

type Benefit = InferSelectModel<typeof exchangeCarSellingBenefits>;

export function ExchangeBenefitsForm({ benefits }: { benefits: Benefit[] }) {
  return (
    <CarSellingBenefitsForm
      benefits={benefits}
      onCreateBenefit={async (data) => { await createExchangeCarSellingBenefit(data); }}
      onUpdateBenefit={async (id, data) => { await updateExchangeCarSellingBenefit(id, data); }}
      onDeleteBenefit={async (id) => { await deleteExchangeCarSellingBenefit(id); }}
    />
  );
}
