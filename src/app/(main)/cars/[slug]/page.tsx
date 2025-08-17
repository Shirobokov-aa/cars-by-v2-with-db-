// import { notFound } from "next/navigation";
// import { getCarBySlug } from "@/actions/query";
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";
// import {
//   Breadcrumb,
//   BreadcrumbItem,
//   BreadcrumbLink,
//   BreadcrumbList,
//   BreadcrumbPage,
//   BreadcrumbSeparator,
// } from "@/components/ui/breadcrumb";
// import { CarGallery } from "./components/CarGallery";
// import CarDetailClient from "./components/CarDetailClient";
// import { ReactElement, JSXElementConstructor, ReactNode, ReactPortal, Key } from "react";

// interface PageProps {
//   params: { slug: string };
//   searchParams?: { [key: string]: string | string[] | undefined };
// }

// export default async function CarDetailPage({ params }: PageProps) {
//   const { slug } = params;
//   const car = await getCarBySlug(slug);

//   if (!car) {
//     notFound();
//   }

//   const images: string[] = car.images || [];

//   return (
//     <div>
//       <Header />
//       <div className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-32 py-8">
//         <Breadcrumb>
//           <BreadcrumbList>
//             <BreadcrumbItem>
//               <BreadcrumbLink href="/">Главная</BreadcrumbLink>
//             </BreadcrumbItem>
//             <BreadcrumbSeparator />
//             <BreadcrumbItem>
//               <BreadcrumbLink href="/cars">Продажа авто</BreadcrumbLink>
//             </BreadcrumbItem>
//             <BreadcrumbSeparator />
//             <BreadcrumbItem>
//               <BreadcrumbPage>{car.title}</BreadcrumbPage>
//             </BreadcrumbItem>
//           </BreadcrumbList>
//         </Breadcrumb>

//         <div className="mt-8">
//           <h1 className="text-4xl font-bold mb-8">{car.title}</h1>

//           <div className="grid lg:grid-cols-2 gap-8">
//             <CarGallery images={images} title={car.title} />

//             <CarDetailClient car={car} />
//           </div>

//           <div className="mt-8">
//             <h2 className="text-2xl font-bold mb-4">Описание</h2>
//             <p className="text-gray-700">{car.description}</p>
//           </div>

//           {car.features && car.features.length > 0 && (
//             <div className="mt-8">
//               <h2 className="text-2xl font-bold mb-4">Особенности</h2>
//               <ul className="list-disc list-inside space-y-2">
//                 {car.features.map((feature: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined, index: Key | null | undefined) => (
//                   <li key={index} className="text-gray-700">{feature}</li>
//                 ))}
//               </ul>
//             </div>
//           )}
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// }


import { Suspense } from "react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { CarDetailSkeleton } from "./components/CarDetailSkeleton"
import { CarDetailLoader } from "./components/CarDetailLoader"

// Обновляем тип PageProps, чтобы searchParams также был Promise
interface PageProps {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

// Для компонента страницы используем async, чтобы соответствовать ожидаемому типу
export default async function CarDetailPage(props: PageProps) {
  const { slug } = await props.params
  // Мы не используем searchParams, но нужно его объявить для соответствия типу
  const searchParams = await props.searchParams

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
              <BreadcrumbLink href="/cars">Продажа авто</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Детали автомобиля</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Suspense fallback={<CarDetailSkeleton />}>
          <CarDetailLoader slug={slug} />
        </Suspense>
      </div>
      <Footer />
    </div>
  )
}
