"use client";

import HeroSection from "./main/hero-section";
import AdvantageSection from "./main/advantage-section";
import CarsBuySection from "./main/cars-buy-section";
import RegionsSection from "./main/regions-section";
import Procedure from "./Procedure";
import { TeamSections } from "./main/team-sections";
import TestimonialSection from "./main/testimonial";
import { cars } from "@/db/schema";
import ProductGrid from "../app/(main)/cars/components/product-grid";
import CarEvaluationEnhanced from "./CarEvaluationEnhanced";
import AccordionContainer from "./AccordionContainer";
import YandexMap from "./YandexMap";
import ButtonCustom from "./ButtonCustom";
import Link from "next/link";
import CarEvaluationForm from "./main/CarEvaluationForm";
import { IconName } from "@/components/ui/icons";

import ContactButtons from "./contacts/contact-buttons";

type MainClientProps = {
  initialHeroData?: {
    title: string;
    description: string;
    buttonText: string;
    imageBase64: string;
  };
  initialAdvantagesData?: {
    id: number;
    icon: IconName;
    title: string;
  }[];
  initialAboutData?: {
    id: number;
    title: string;
    description: string;
  } | null;
  initialCarsBuyData?: {
    section: {
      title: string;
    } | null;
    items: {
      id: number;
      title: string;
      slug: string;
    }[];
  };
  initialRegionsData?: {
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
    }[];
  };
  initialFaqData?: {
    section: {
      id: number;
      title: string;
    } | null;
    items: {
      id: number;
      title: string;
      description: string;
      order: number;
    }[];
  };
  initialProcedureData?: {
    section: {
      id: number;
      title: string;
    } | null;
    items: {
      id: number;
      stage: string;
      icon: string;
      time: string;
      title: string;
      description: string;
      button: string | null;
      order: number;
    }[];
  };
  initialTeamData?: {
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
  initialTestimonialData?: {
    section: {
      id: number;
      title: string;
    } | null;
    items: {
      id: number;
      name: string;
      text: string;
      rating: number;
      imageBase64: string; // Заменено imageUrl на imageBase64
      order: number;
    }[];
  };
  initialCarEvaluationData?: {
    section: {
      id: number;
      title: string;
      description: string;
      buttonText: string;
      phoneNumber: string;
    } | null;
    benefits: {
      id: number;
      icon: IconName;
      title: string;
      description: string;
      order: number;
    }[];
  };
  initialCarsData?: (typeof cars.$inferSelect)[];
};

export default function MainClient({
  initialHeroData,
  initialAdvantagesData,
  initialAboutData,
  initialCarsBuyData,
  initialRegionsData,
  initialFaqData,
  initialProcedureData,
  initialTeamData,
  initialTestimonialData,
  initialCarEvaluationData,
  initialCarsData = [],
}: MainClientProps) {
  return (
    <main>
      <div>
        <HeroSection initialData={initialHeroData} />
      </div>
      <div>
        <AdvantageSection data={initialAdvantagesData} aboutData={initialAboutData} />
        <Procedure data={initialProcedureData} />
      </div>
      <div>
        <div className="max-w-[1440px] mx-auto lg:px-10 px-5 lg:py-20 py-10">
          <div className="flex flex-col justify-center items-center">
            <h3 className="lg:text-5xl text-4xl font-bold mb-8 py-2 px-2 text-[#141720] w-fit rounded-md">
              Проведём оценку вашего авто в месcенджерах
            </h3>
            <p className="text-xl font-bold text-gray-900">
              Отправьте фото своего автомобиля и мы назовём предварительную цену выкупа в течении 5 минут.
            </p>
            <div className="flex flex-wrap lg:flex-row flex-col gap-4 pt-10">
              <ContactButtons />
            </div>
          </div>
        </div>
      </div>
      <div>
        <CarsBuySection data={initialCarsBuyData} />
      </div>
      <section>
        <div className="lg:py-32 py-12">
          <CarEvaluationForm />
        </div>
      </section>
      <section>
        <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
          <div className="flex justify-center items-center">
            <h3 className="lg:text-5xl text-4xl font-bold mb-8 py-2 px-2 text-[#141720] w-fit rounded-md">
              Примеры выкупленных автомобилей
            </h3>
          </div>
          <div>
            <ProductGrid initialCars={initialCarsData} maxItems={6} />
          </div>
          <div className="pt-10">
            <Link href={"/cars"}>
              <ButtonCustom label={"ПОКАЗАТЬ ВСЁ"} />
            </Link>
          </div>
        </div>
      </section>
      <section>
        <RegionsSection data={initialRegionsData} />
      </section>
      <section>
        <div className="max-w-[1440px] mx-auto lg:px-10 px-5 lg:py-20">
          <AccordionContainer data={initialFaqData} />
        </div>
      </section>
      <section id="stage"></section>
      <section>
        <TeamSections data={initialTeamData} />
      </section>
      <section>
        <div>
          <TestimonialSection data={initialTestimonialData} />
        </div>
      </section>
      <section id="link">
        <div className="max-w-[1440px] mx-auto lg:px-10 px-5">
          <CarEvaluationEnhanced data={initialCarEvaluationData} />
        </div>
      </section>
      <section>
        <div id="contacts" className=" pt-10">
          <YandexMap />
        </div>
      </section>
    </main>
  );
}
