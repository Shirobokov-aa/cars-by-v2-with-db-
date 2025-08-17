import { getBuyoutOptionsSection } from "@/actions/query";
import { BuyoutOptionsForm } from "./components/buyout-options-form";
import Link from "next/link";

export default async function BuyoutOptionsPage() {
  const { options } = await getBuyoutOptionsSection();

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Варианты выкупа</h1>
        <p className="text-muted-foreground">Управление списком вариантов выкупа автомобилей</p>
      </div>
      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
      <BuyoutOptionsForm options={options} />
    </div>
  );
}
