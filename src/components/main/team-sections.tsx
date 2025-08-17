'use client';

import { TeamMemberCard } from "@/components/team-member-card";
import { teamMembers as defaultTeamMembers } from "@/mock/team-members";

type TeamSectionsProps = {
  data?: {
    section: {
      id: number;
      title: string;
    } | null;
    members: {
      id: number;
      name: string;
      position: string;
      imageBase64: string;
      order: number | null;
    }[];
  };
};

export function TeamSections({ data }: TeamSectionsProps) {
  const title = data?.section?.title || "Наша команда поможет оценить и продать авто";
  const members = data?.members || defaultTeamMembers;

  return (
    <section className="max-w-[1440px] mx-auto lg:px-10 px-5 py-20">
      <div className="flex justify-center items-center flex-col gap-8">
        <h3 className="lg:text-5xl text-3xl font-bold mb-8 py-2 px-2 text-[#141720] w-fit rounded-md">
          {title}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {members.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
