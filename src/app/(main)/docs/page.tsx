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
import { Button } from "@/components/ui/button";

export default function DocsPage() {
  const requiredDocs = [
    {
      title: "Паспорт владельца автотранспорта",
      description: "Удостоверяющий личность владельца документ"
    },
    {
      title: "Паспорт транспортного средства ПТС",
      description: "Можете предоставить как оригинал, так и дубликат"
    },
    {
      title: "Свидетельство о регистрации транспортного средства СТС",
      description: "Если автомобиль не был снят с учета в МРЭО"
    },
    {
      title: "Рассматриваем автомобиль без документов или прочими проблемами",
      description: "",
      highlight: true
    }
  ];

  const valueIncreaseDocs = [
    {
      title: "Все комплекты ключей",
      description: ""
    },
    {
      title: "Второй комплект колёс или резины",
      description: ""
    },
    {
      title: "Сервисная книжка с отметками о прохождении плановых ТО",
      description: ""
    }
  ];

  const downloadableDocs = [
    {
      title: "Договор купли-продажи автомобиля",
      description: "Основной документ при покупке или продаже автомобиля",
      fileUrl: "/docs/contract-sale.pdf"
    },
    {
      title: "Акт приема-передачи автомобиля",
      description: "Документ, подтверждающий передачу автомобиля",
      fileUrl: "/docs/act-priema-peredachi.pdf"
    },
    {
      title: "Заявление на выкуп автомобиля",
      description: "Документ для оформления выкупа автомобиля",
      fileUrl: "/docs/arenda-dogovor.pdf"
    }
  ];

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
              <BreadcrumbPage>Документы</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <main>
        <section className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-10">
          <div className="mb-20">
            <h1 className="lg:text-5xl text-3xl font-bold leading-tight mb-16">
              Какие <span className="text-[#141720]">документы</span> нужны
            </h1>
            <div className="space-y-8">
              {requiredDocs.map((doc, index) => (
                <div key={index} className="flex items-start border-b border-gray-200 pb-8">
                  <div className="w-3 h-3 mt-2 rounded-full bg-[#141720] flex-shrink-0" />
                  <div className="ml-6 flex-grow">
                    <h3 className={`text-xl ${doc.highlight ? 'text-[#141720]' : ''}`}>{doc.title}</h3>
                    {doc.description && (
                      <p className="text-gray-500 mt-1">{doc.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-20">
            <h2 className="lg:text-5xl text-3xl font-bold leading-tight mb-16">
              Как <span className="text-[#141720]">увеличить стоимость</span> машины
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {valueIncreaseDocs.map((doc, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-3 h-3 mt-2 rounded-full bg-[#141720] flex-shrink-0" />
                  <div className="ml-6">
                    <h3 className="text-xl">{doc.title}</h3>
                    {doc.description && (
                      <p className="text-gray-500 mt-1">{doc.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-20">
            <h2 className="lg:text-5xl text-3xl font-bold leading-tight mb-16">
              Скачать <span className="text-[#141720]">документы</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {downloadableDocs.map((doc, index) => (
                <div key={index} className="bg-[#141720] rounded-[10px] p-6 text-white flex flex-col h-full relative overflow-hidden">
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-20 -right-20 w-48 h-48 bg-yellow-400 rounded-full opacity-10 blur-3xl" />
                    <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-blue-400 rounded-full opacity-10 blur-3xl" />
                  </div>
                  <div className="flex-grow relative">
                    <h3 className="text-xl mb-3">{doc.title}</h3>
                    <p className="text-gray-400">{doc.description}</p>
                  </div>
                  <div className="mt-6 relative">
                    <Button
                      className="w-full bg-white hover:bg-white/80 text-black"
                      asChild
                    >
                      <a href={doc.fileUrl} download>Скачать документ</a>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <div className="mt-20">
        <Footer />
      </div>
    </>
  );
}
