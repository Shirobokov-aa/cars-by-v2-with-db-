import { getRegionsSection, getProcedureSection, getTeamSection } from "@/actions/query";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RegionsSection from "@/components/main/regions-section";
import Procedure from "@/components/Procedure";
import { TeamSections } from "@/components/main/team-sections";
import CarEvaluationForm from "@/components/main/CarEvaluationForm";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
export default async function RegionsDetailSection() {
  const initialRegionsData = await getRegionsSection();
  const initialProcedureData = await getProcedureSection();
  const initialTeamData = await getTeamSection();

  return (
    <>
      <div>
        <Header />
      </div>
      <div className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-28 ">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Главная</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/regions">Выкуп авто</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Регионы</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <section>
        <RegionsSection data={initialRegionsData} />
      </section>
      <section id="stage">
        <Procedure data={initialProcedureData} />
      </section>
      <section>
        <TeamSections data={initialTeamData} />
      </section>
      <section>
        <div className="py-32">
          <CarEvaluationForm />
        </div>
      </section>
      <div>
        <Footer />
      </div>
    </>
  );
}
