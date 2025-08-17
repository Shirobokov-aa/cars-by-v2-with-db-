"use client";

import { CarSellingBenefitsForm } from "../../components/car-selling-benefits-form";
import { createBuyoutOptionsCarSellingBenefit, updateBuyoutOptionsCarSellingBenefit, deleteBuyoutOptionsCarSellingBenefit } from "@/actions/inserts";
import { InferSelectModel } from "drizzle-orm";
import { buyoutOptionsCarSellingBenefits } from "@/db/schema";

type Benefit = InferSelectModel<typeof buyoutOptionsCarSellingBenefits>;

export function BuyoutOptionsBenefitsForm({ benefits }: { benefits: Benefit[] }) {
  return (
    <CarSellingBenefitsForm
      benefits={benefits}
      onCreateBenefit={async (data) => { await createBuyoutOptionsCarSellingBenefit(data); }}
      onUpdateBenefit={async (id, data) => { await updateBuyoutOptionsCarSellingBenefit(id, data); }}
      onDeleteBenefit={async (id) => { await deleteBuyoutOptionsCarSellingBenefit(id); }}
    />
  );
}
