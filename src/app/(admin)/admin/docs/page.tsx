import { getDocsSection } from "@/actions/query";
import DocsForm from "./components/docs-form";
import DocsContentForm from "./components/docs-content-form";
import DocsValueIncreaseForm from "./components/docs-value-increase-form";
import DocsDownloadableForm from "./components/docs-downloadable-form";
import Link from "next/link";

export default async function DocsAdminPage() {
  const data = await getDocsSection();
  const { section, requiredItems, valueIncreaseItems, downloadableItems } = {
    section: data?.section ?? null,
    requiredItems: data?.requiredItems ?? [],
    valueIncreaseItems: data?.valueIncreaseItems ?? [],
    downloadableItems: data?.downloadableItems ?? []
  };

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Управление страницей документов</h1>
        <p className="text-muted-foreground">Здесь вы можете управлять содержимым страницы</p>
      </div>
      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
      <div className="space-y-10">
        <div>
          <DocsForm section={section} />
        </div>
        <div>
          <DocsContentForm content={requiredItems.map(item => ({
            ...item,
            highlight: item.highlight ?? false
          }))} />
        </div>
        <div>
          <DocsValueIncreaseForm content={valueIncreaseItems} />
        </div>
        <div>
          <DocsDownloadableForm content={downloadableItems} />
        </div>
      </div>
    </div>
  );
}
