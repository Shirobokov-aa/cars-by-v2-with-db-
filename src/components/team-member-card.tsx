import { Card, CardContent } from "@/components/ui/card"
import type { TeamMember } from "@/types/types"
import Image from "next/image"

interface TeamMemberCardProps {
  member: TeamMember
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <Card className="overflow-hidden border-none shadow-md">
      <div className="aspect-[4/3] w-full overflow-hidden">
      <Image
          src={member.imageBase64 || "/img/placeholder.svg"}
          alt={`Фото ${member.name}`}
          className="h-full w-full object-cover"
          width={400}
          height={400}
        />
      </div>
      <CardContent className="p-6 bg-gray-50">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{member.name}</h3>
        <p className="text-gray-600 mb-1">{member.position}</p>
      </CardContent>
    </Card>
  )
}
