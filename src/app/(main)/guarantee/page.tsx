import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import Image from "next/image";
import { getGuaranteeSection, getGuaranteeCarSellingBenefits, getGuaranteeFeatures, getGuaranteeTariffs, getCarEvaluationSection } from "@/actions/query";
import CarSellingBenefits from "@/components/buyout-options/car-selling-benefits";
import CarEvaluationEnhanced from "@/components/CarEvaluationEnhanced";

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

export const metadata: Metadata = {
  title: "Гарантия | Твой Авто",
  description: "Гарантийное обслуживание автомобилей в компании Твой Авто",
};

export default async function Guarantee() {
  const { section, content } = await getGuaranteeSection();
  const benefits = await getGuaranteeCarSellingBenefits();
  const features = await getGuaranteeFeatures();
  const tariffs = await getGuaranteeTariffs();
  const initialCarEvaluationData = await getCarEvaluationSection();

  const defaultSection = {
    title: "Гарантия",
    description: "Гарантийное обслуживание автомобилей",
    imageBase64: "/img/bg-banner.png"
  };

  const displaySection = section || defaultSection;

  return (
    <div className="hidden">
      <div>
        <Header />
      </div>
      <main>
        <div className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-32 py-8">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Главная</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Гарантия</BreadcrumbPage>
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
          <div className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-10">
            <h2 className="lg:text-5xl text-3xl font-bold mb-10">Почему выбрать гарантию от нашей компании?</h2>
            <div className="container mx-auto px-4 py-12">
              <CarSellingBenefits benefits={benefits} />
            </div>
          </div>
        </section>

        <section className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-10">
          <h2 className="text-3xl font-bold mb-6">Особенности гарантии</h2>
          <ul className="list-disc list-inside space-y-3 mb-10 text-lg">
            {features.map((feature) => (
              <li key={feature.id} className="text-lg">
                {feature.content}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <CarEvaluationEnhanced data={initialCarEvaluationData} />
        </section>

        <section>
          <div className="max-w-[1440px] mx-auto lg:px-10 px-5 py-10">
            <h3 className="text-3xl font-bold mb-8">Наши тарифы</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {tariffs.map((tariff) => (
                <div key={tariff.id} className="flex flex-col items-start p-6 bg-white rounded-lg shadow-md">
                  {tariff.imageBase64 && (
                    <div className="w-full h-40 relative overflow-hidden mb-4 rounded-md">
                      <Image
                        src={tariff.imageBase64}
                        alt={tariff.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <h4 className="text-xl font-bold">{tariff.title}</h4>
                  <p className="text-gray-600 my-2">{tariff.description}</p>
                  <p className="text-2xl font-bold text-primary mt-auto">{tariff.price}</p>
                </div>
              ))}
            </div>
          </div>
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
      </main>
      <div>
        <Footer />
      </div>
    </div>
  );
}
