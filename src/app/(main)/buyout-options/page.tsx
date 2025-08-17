import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CarsBuySection from "@/components/main/cars-buy-section";
import { getCarsBuySection, getBuyoutOptionsSection } from "@/actions/query";

import Link from "next/link";
import Image from "next/image";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default async function BuyoutOptionsPage() {
  const initialCarsBuySectionData = await getCarsBuySection();
  const { section, options } = await getBuyoutOptionsSection();

  console.log('Page - Section:', section);
  console.log('Page - Options:', options);

  return (
    <>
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
              <BreadcrumbLink href="/buyout-options">Выкуп авто</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Варианты выкупа</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <section className="max-w-[1440px] mx-auto lg:px-10 px-5 lg:pt-10 pt-5">
        <h1 className="lg:text-5xl text-3xl font-bold">{section?.title || "Срочный выкуп автомобилей в Санкт-Петербурге и Ленинградской области"}</h1>
        {section?.subtitle && (
          <p className="text-xl mt-4">{section.subtitle}</p>
        )}
        <div className="pt-10">
          <CarsBuySection data={initialCarsBuySectionData} />
        </div>
      </section>
      <section>
        <div className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {options?.map((option) => {
              console.log('Rendering option:', option);
              return (
                <div key={option.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="relative h-48">
                    <Image
                      src={option.imageBase64 || '/placeholder.jpg'}
                      alt={option.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h2 className="text-2xl font-bold mb-4">{option.title}</h2>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {option.description}
                    </p>
                    <Link
                      href={`/buyout-options/${option.slug}`}
                      className="inline-flex items-center px-4 py-2 bg-[#141720] text-white rounded-md hover:bg-[#1f2937] transition-colors"
                    >
                      Подробнее
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <div className="mt-20">
        <Footer />
      </div>
    </>
  );
}
