import { getFaqSection } from "@/actions/query";
import { FaqSectionForm } from "./components/faq-section-form";
import { FaqItemsForm } from "./components/faq-items-form";
import Link from "next/link";

export default async function FaqPage() {
  const data = await getFaqSection();

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="space-y-10">
        <div>
          <h2 className="text-2xl font-bold mb-6">Управление секцией FAQ</h2>
          <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <FaqSectionForm initialData={data.section} />
          </div>
        </div>

        <div>
          <div className="bg-white p-6 rounded-lg shadow">
            <FaqItemsForm items={data.items} />
          </div>
        </div>
      </div>
    </div>
  );
}
