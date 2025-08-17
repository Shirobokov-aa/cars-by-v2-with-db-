import React, { Suspense } from "react";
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
import { BuyoutOptionSkeleton } from "./components/BuyoutOptionSkeleton";
import { BuyoutOptionContent } from "./components/BuyoutOptionContent";
import { getBuyoutOptionBySlug } from "@/actions/query";

type PageProps = {
  params: {
    slug: string;
  };
};

const BuyoutOptionLoader = async ({ slug }: { slug: string }) => {
  const option = await getBuyoutOptionBySlug(slug);
  if (!option) {
    return <div>Вариант выкупа не найден</div>;
  }
  return <BuyoutOptionContent slug={slug} />;
};

export async function generateMetadata({ params }: PageProps) {
  const { slug } = params;
  const option = await getBuyoutOptionBySlug(slug);
  if (!option) {
    return { title: "Вариант выкупа не найден" };
  }

  return {
    title: `${option.title} | Автовыкуп`,
    description: option.description,
  };
}

export default function BuyoutOptionPage({ params }: PageProps) {
  const { slug } = params;

  return (
    <>
      <Header />
      <div className="max-w-[1440px] mx-auto lg:px-10 px-5 mt-32">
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
              <BreadcrumbPage>Вариант выкупа</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <main>
        <Suspense fallback={<BuyoutOptionSkeleton />}>
          <BuyoutOptionLoader slug={slug} />
        </Suspense>
      </main>

      <Footer />
    </>
  );
}

