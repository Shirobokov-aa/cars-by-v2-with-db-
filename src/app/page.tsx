import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Main from "@/components/Main";
import {
  getHeroSection,
  getAdvantagesSection,
  getAboutSection,
  getCarsBuySection,
  getRegionsData,
  getFaqSection,
  getProcedureSection,
  getTeamSection,
  getTestimonialSection,
  getCarEvaluationSection,
  getCars
} from "@/actions/query";
// import Image from "next/image";

export const revalidate = 0; // Отключаем кэширование

export default async function HomePage() {
  const { data: heroData } = await getHeroSection();
  const advantagesData = await getAdvantagesSection();
  const aboutData = await getAboutSection();
  const carsBuyData = await getCarsBuySection();
  const regionsData = await getRegionsData();
  const faqData = await getFaqSection();
  const procedureData = await getProcedureSection();
  const teamData = await getTeamSection();
  const testimonialData = await getTestimonialSection();
  const carEvaluationData = await getCarEvaluationSection();
  const carsData = await getCars();

  return (
    <div>
      <Header />
      <Main
        initialHeroData={heroData || undefined}
        initialAdvantagesData={advantagesData}
        initialAboutData={aboutData?.section ?? null}
        initialCarsBuyData={carsBuyData}
        initialRegionsData={regionsData}
        initialFaqData={faqData}
        initialProcedureData={procedureData}
        initialTeamData={teamData}
        initialTestimonialData={testimonialData}
        initialCarEvaluationData={carEvaluationData}
        initialCarsData={carsData}
      />
      <Footer />
    </div>
  );
}
