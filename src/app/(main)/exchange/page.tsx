import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import CarEvaluationEnhanced from "@/components/CarEvaluationEnhanced";
import AdvantageSection from "@/components/main/advantage-section";
import CarSellingBenefits from "@/components/buyout-options/car-selling-benefits";
import CarEvaluationForm from "@/components/main/CarEvaluationForm";
import TestimonialSection from "@/components/main/testimonial";
import Procedure from "@/components/Procedure";
import {
  getExchangeSection,
  getAdvantagesSection,
  getAboutSection,
  getExchangeCarSellingBenefits,
  getCarEvaluationSection,
  getTestimonialSection,
  getProcedureSection,
} from "@/actions/query";

const ContentBlock = ({ type, content, style }: { type: string; content: string; style?: string | null }) => {
  const styles = style ? JSON.parse(style) : {};

  switch (type) {
    case 'title':
      return (
        <h2 className={`font-${styles.weight || 'normal'} ${styles.size === 'large' ? 'text-4xl mb-6' : 'text-2xl mb-4'}`}>
          {content}
        </h2>
      );
    case 'paragraph':
      return <p className="text-lg mb-6">{content}</p>;
    case 'list':
      const items = content.split('\n').filter(Boolean);
      return (
        <ul className="list-disc list-inside space-y-3 mb-6">
          {items.map((item, index) => (
            <li key={index} className="text-lg">{item}</li>
          ))}
        </ul>
      );
    default:
      return null;
  }
};

export default async function ExchangePage() {
  const { section, content } = await getExchangeSection();
  const initialAdvantagesData = await getAdvantagesSection();
  const initialAboutData = await getAboutSection();
  const initialExchangeCarSellingBenefitsData = await getExchangeCarSellingBenefits();
  const initialCarEvaluationData = await getCarEvaluationSection();
  const initialTestimonialData = await getTestimonialSection();
  const initialProcedureData = await getProcedureSection();

  const defaultSection = {
    title: "Обмен автомобилей",
    description: "Быстрый и выгодный обмен вашего автомобиля на новый",
    imageBase64: "/img/bg-banner.png" // Запасной путь, если нет base64
  };

  const displaySection = section || defaultSection;

  return (
    <div className="hidden">
      <div>
        <Header />
      </div>
      <div className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-32 py-8">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Главная</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Обмен авто</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <section>
        <div className="max-w-[1440px] mx-auto lg:px-10 px-5 lg:pt-10">
          <div className="relative">
            <div className="relative mt-10">
              <div className="absolute inset-0 -z-10">
                <Image
                  src={displaySection.imageBase64}
                  alt={displaySection.title}
                  fill
                  className="object-cover brightness-50 blur-sm rounded-[10px]"
                />
              </div>
              <div className="relative z-10 text-white px-10 py-20">
                <h2 className="lg:text-5xl text-3xl font-bold mb-4">{displaySection.title}</h2>
                <p className="text-lg max-w-3xl">{displaySection.description}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <AdvantageSection
          data={initialAdvantagesData}
          aboutData={initialAboutData.section}
          showAbout={false}
        />
      </section>

      <section>
        <div className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-10">
          <h2 className="lg:text-5xl text-3xl font-bold mb-10">Почему обменять авто лучше с нашей компанией?</h2>
          <div className="container mx-auto px-4 py-12">
            <CarSellingBenefits benefits={initialExchangeCarSellingBenefitsData} />
          </div>
        </div>
      </section>

      <section>
        <div className="py-32">
          <CarEvaluationForm />
        </div>
      </section>

      <section>
        <div>
          <TestimonialSection data={initialTestimonialData} />
        </div>
      </section>

      <section id="stage">
        <Procedure data={initialProcedureData} />
      </section>

      <section>
        <CarEvaluationEnhanced data={initialCarEvaluationData} />
      </section>

      <section className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-10">
        {content?.map((block) => (
          <ContentBlock
            key={block.id}
            type={block.type}
            content={block.content}
            style={block.style}
          />
        ))}
      </section>

      <div className="mt-20">
        <Footer />
      </div>
    </div>
  );
}
