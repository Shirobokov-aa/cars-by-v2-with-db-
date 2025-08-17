import { getTeamSection } from "@/actions/query";
import { TeamSectionForm } from "./components/team-section-form";
import { TeamMembersForm } from "./components/team-members-form";
import Link from "next/link";

export default async function TeamPage() {
  const data = await getTeamSection();

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="space-y-10">
        <div>
          <h2 className="text-2xl font-bold mb-6">Управление секцией команды</h2>
          <div className="mb-6">
            <Link href="/admin" className="hover:text-blue-800">
              ← Вернуться в админ-панель
            </Link>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <TeamSectionForm initialData={data.section} />
          </div>
        </div>

        <div>
          <div className="bg-white p-6 rounded-lg shadow">
            <TeamMembersForm members={data.members} />
          </div>
        </div>
      </div>
    </div>
  );
}
