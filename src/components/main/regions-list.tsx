import Link from "next/link"
import type { Region } from "@/types/types"

interface RegionsListProps {
  regions: Region[]
}

export default function RegionsList({ regions }: RegionsListProps) {
  const columns = 5
  const itemsPerColumn = Math.ceil(regions.length / columns)

  const regionColumns: Region[][] = []

  for (let i = 0; i < columns; i++) {
    regionColumns.push(regions.slice(i * itemsPerColumn, (i + 1) * itemsPerColumn))
  }

  return (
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
  )
}
