import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductGrid from "@/app/(main)/cars/components/product-grid";
import Image from "next/image";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getCarsSection } from "@/actions/query";
import ContactButtons from "@/components/contacts/contact-buttons";

export default async function Cars() {
  const { section, cars } = await getCarsSection();

  return (
    <div>
      <Header />
      <div>
        <div className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-32 py-8">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Главная</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Продажа авто</BreadcrumbPage>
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
                    src="/img/card-img2.jpg"
                    alt="Продажа авто"
                    fill
                    className="object-cover brightness-50 blur-sm rounded-[10px]"
                  />
                </div>
                <div className="relative z-10 text-white px-10 py-20">
                  <h2 className="text-4xl font-bold mb-4">{section?.title || "Продажа авто в Санкт-Петербурге и Ленинградской области"}</h2>
                  <p className="text-lg max-w-3xl">{section?.description || "Добро пожаловать в каталог автомобилей с пробегом от салона Твой Авто. У нас представлены автомобили, доступные к покупке за наличные или в кредит."}</p>
                </div>
              </div>
            </div>
            <div>
              <div>
                <h3 className="text-3xl font-bold pt-20">Оценить свой автомобиль для обмена вы можете здесь</h3>
              </div>
              <div className="flex lg:flex-row flex-col lg:items-center gap-4 pt-10">
<ContactButtons />
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className="max-w-[1440px] mx-auto lg:px-10 lg:py-20 px-5 py-10">
            <div className="flex justify-center items-center flex-col gap-4">
              <h3 className="lg:text-5xl text-4xl font-bold mb-8 py-2 px-2 text-[#141720] w-fit rounded-md">
                Автомобили с пробегом в наличии
              </h3>
            </div>
            <div>
              <ProductGrid initialCars={cars} />
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
