"use client";

import Link from "next/link";

type RegionsSectionProps = {
  data?: {
    section: {
      id: number;
      title: string;
      subtitle: string;
    } | null;
    regions: {
      id: number;
      name: string;
      slug: string;
      description: string | null;
      advantages: string[] | null;
      order: number;
      bannerUrl?: string;
    }[];
  };
};

export default function RegionsSection({ data }: RegionsSectionProps) {
  if (!data?.regions) return null;

  const columns = 5;
  const itemsPerColumn = Math.ceil(data.regions.length / columns);
  const regionColumns: (typeof data.regions)[] = [];

  for (let i = 0; i < columns; i++) {
    regionColumns.push(data.regions.slice(i * itemsPerColumn, (i + 1) * itemsPerColumn));
  }

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-5 lg:py-20 py-10">
      <div className="flex flex-col gap-4">
        <h1 className="lg:text-5xl text-3xl md:text-5xl font-bold mb-8 text-[#141720]">
          <span className="">{data.section?.title || "Выкупаем авто во всех районах"}</span>
          <br />
          <span className="">{data.section?.subtitle || "Санкт-Петербурга и Ленинградской области"}</span>
        </h1>
        <div className="bg-gradient-to-r from-[#141720] to-[#1E2028] text-white p-8 rounded-lg shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-8">
            {regionColumns.map((column, columnIndex) => (
              <div key={columnIndex} className="space-y-2">
                {column.map((region) => (
                  <Link
                    key={region.slug}
                    href={`/regions/${region.slug}`}
                    className="block text-lg text-white relative group p-2 rounded-md transition-all duration-300 hover:bg-white/10"
                  >
                    {region.name}
                    <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
