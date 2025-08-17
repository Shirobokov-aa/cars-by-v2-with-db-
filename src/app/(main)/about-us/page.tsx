import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { TeamSections } from "@/components/main/team-sections";
import { getTeamSection, getTestimonialSection, getCarEvaluationSection, getAboutSection } from "@/actions/query";
import TestimonialSection from "@/components/main/testimonial";
import CarEvaluationEnhanced from "@/components/CarEvaluationEnhanced";
import Image from "next/image";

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

export default async function AboutUs() {
  const initialTeamData = await getTeamSection();
  const initialTestimonialData = await getTestimonialSection();
  const initialCarEvaluationData = await getCarEvaluationSection();
  const { section, content, features } = await getAboutSection();

  return (
    <div>
      <Header />
      <div className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-32 py-8">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Главная</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>О компании</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <main>
        <section className="max-w-[1440px] mx-auto lg:px-10 px-5 lg:pt-10">
          {section && (
            <div className="relative mb-10">
              <div className="relative">
                <div className="absolute inset-0 -z-10">
                  <Image
                    src={section.imageBase64}
                    alt={section.title}
                    fill
                    className="object-cover brightness-50 blur-sm rounded-[10px]"
                  />
                </div>
                <div className="relative z-10 text-white px-10 py-20">
                  <h1 className="lg:text-5xl text-3xl font-bold mb-4">{section.title}</h1>
                  <p className="text-lg max-w-3xl">{section.description}</p>
                </div>
              </div>
            </div>
          )}

          {content?.map((block) => (
            <ContentBlock
              key={block.id}
              type={block.type}
              content={block.content}
              style={block.style}
            />
          ))}

          {features && features.length > 0 && (
            <div className="mt-10">
              <h2 className="text-3xl font-bold mb-6">Особенности нашей компании</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature) => (
                  <div key={feature.id} className="p-6 bg-gray-50 rounded-lg">
                    <p className="text-lg">{feature.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <section>
          <TeamSections data={initialTeamData} />
        </section>
        <section>
          <div>
            <TestimonialSection data={initialTestimonialData} />
          </div>
        </section>
        <section id="link">
          <div className="max-w-[1440px] mx-auto lg:px-10 px-5 mb-20">
            <CarEvaluationEnhanced data={initialCarEvaluationData} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
