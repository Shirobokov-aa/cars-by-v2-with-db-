import { notFound } from "next/navigation";
import { getRegionBySlug } from "@/actions/query";
import { RegionContentForm } from "../components/region-content-form";
import Link from "next/link";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function RegionPage(props: PageProps) {
  const { slug } = await props.params;
  const region = await getRegionBySlug(slug);
  if (!region) notFound();

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Редактирование региона &quot;{region.name}&quot;</h1>
        <p className="text-muted-foreground">Здесь вы можете управлять контентом региона</p>
      </div>
      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
      <div className="space-y-10">
        <RegionContentForm regionId={region.id} content={region.content} />
      </div>
    </div>
  );
}
