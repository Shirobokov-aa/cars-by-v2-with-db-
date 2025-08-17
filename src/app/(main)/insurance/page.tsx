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
import {
  getCarEvaluationSection,
  getInsuranceSection,
  getInsuranceCarSellingBenefits,
  getInsuranceFeatures,
  getInsurancePartners,
} from "@/actions/query";
import CarSellingBenefits from "@/components/buyout-options/car-selling-benefits";

const ContentBlock = ({ type, content, style }: { type: string; content: string; style?: string | null }) => {
  const styles = style ? JSON.parse(style) : {};

  switch (type) {
    case "title":
      return (
        <h2
          className={`font-${styles.weight || "normal"}
          ${styles.size === "large" ? "lg:text-4xl text-3xl mb-6" : "text-2xl mb-4"}`}
        >
          {content}
        </h2>
      );

    case "paragraph":
      return <p className="text-lg mb-6">{content}</p>;

    case "list":
      const items = content.split("\n").filter(Boolean);
      return (
        <ul className="list-disc list-inside space-y-3 mb-6">
          {items.map((item, index) => (
            <li key={index} className="text-lg">
              {item}
            </li>
          ))}
        </ul>
      );

    default:
      return null;
  }
};

export default async function InsurancePage() {
  const { section, content } = await getInsuranceSection();
  const initialCarEvaluationData = await getCarEvaluationSection();
  const initialInsuranceCarSellingBenefitsData = await getInsuranceCarSellingBenefits();
  const features = await getInsuranceFeatures();
  const partners = await getInsurancePartners();

  // Fallback данные, если секция не создана
  const defaultSection = {
    title: "Страхование автомобилей",
    description: "Надежная защита вашего автомобиля с выгодными условиями",
    imageBase64:
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
  };

  // Используем section или defaultSection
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
              <BreadcrumbPage>Страхование</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <section>
        <div className="max-w-[1440px] mx-auto lg:px-10 px-5 lg:pt-10 pt-0">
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
          <h2 className="lg:text-5xl text-3xl font-bold mb-10">Почему продать авто лучше нашей компании?</h2>
          <div className="container mx-auto px-4 py-12">
            <CarSellingBenefits benefits={initialInsuranceCarSellingBenefitsData} />
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-10">
        <h2 className="lg:text-4xl text-3xl font-bold mb-6">Для вас</h2>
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

      <section className="max-w-[1440px] mx-auto lg:px-10 px-5 py-10">
        <h3 className="lg:text-4xl text-3xl font-bold mb-8">Наши надежные партнеры по страхованию</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {partners.map((partner) => (
            <div key={partner.id} className="flex items-center justify-center p-6 bg-white rounded-lg shadow-md">
              <Image src={partner.imageBase64} alt={partner.name} width={200} height={100} className="object-contain" />
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-10">
        {content?.map((block) => (
          <ContentBlock key={block.id} type={block.type} content={block.content} style={block.style} />
        ))}
      </section>

      <div className="mt-20">
        <Footer />
      </div>
    </div>
  );
}
