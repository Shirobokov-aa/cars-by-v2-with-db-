import Header from "@/components/Header";
import Footer from "@/components/Footer";
import YandexMap from "@/components/YandexMap";
import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getContactsSection } from "@/actions/query";
import ContactButtons from "@/components/contacts/contact-buttons";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Контакты | Выкуп автомобилей в Москве",
  description:
    "Свяжитесь с нами для оценки и выкупа вашего автомобиля. Мы доступны через WhatsApp, Telegram или по телефону.",
};

export default async function ContactsPage() {
  const { section, offices, socials } = await getContactsSection();

  return (
    <>
      <Header />

      {/* Breadcrumbs */}
      <div className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-32 py-8">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Главная</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Контакты</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="max-w-[1440px] mx-auto lg:px-10 px-5 lg:pt-10">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-[#141720]">{section?.title || "Контакты"}</h1>

        {/* Evaluation Options */}
        <div className="mb-12">
          <h2 className="text-xl mb-4">{section?.description || "Оценить свой автомобиль вы можете здесь:"}</h2>
          <div className="flex flex-wrap lg:flex-row flex-col gap-4">
            <ContactButtons />
          </div>
        </div>

        {/* Contact Info */}
        <h2 className="text-xl mb-4">Как связаться с нами:</h2>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
          {/* {offices && offices.length > 0 && (
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="bg-primary/10 p-3 rounded-full">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Адреса офисов</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {offices.map((office, index) => (
                    <div key={office.id}>
                      {office.address}
                      {index < offices.length - 1 && <br />}
                    </div>
                  ))}
                </CardDescription>
              </CardContent>
            </Card>
          )} */}
          <Link href={`tel:${section?.phone || "+7 (911) 911-66-97"}`} className="w-full">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Телефон</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{section?.phone || "+7 (911) 911-66-97"}</CardDescription>
              </CardContent>
            </Card>
          </Link>
          <Link href={`mailto:${section?.email || "Goodprice78@yandex.ru"}`}>
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Email</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{section?.email || "Goodprice78@yandex.ru"}</CardDescription>
              </CardContent>
            </Card>
          </Link>
          <Link href={`https://wa.me/79084263333`} target="_blank" rel="noopener noreferrer">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="bg-primary/10 p-3 rounded-full">
                  <MessageCircle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Whats App</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">+7 (908) 426-33-33</CardDescription>
              </CardContent>
            </Card>
          </Link>
          <Link href={`https://t.me/ibal13`} target="_blank" rel="noopener noreferrer">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="bg-primary/10 p-3 rounded-full">
                  <MessageCircle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Telegram</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">@ibal13</CardDescription>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Social Networks */}
        {socials && socials.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl mb-4">
              Присоединяйтесь к нашим социальным сетям,
              <br />
              чтобы быть в курсе всех событий
            </h2>
            <div className="flex flex-wrap gap-4">
              {socials.map((social) => (
                <Button
                  key={social.id}
                  className="h-12 px-6 text-base bg-[#229ED9] hover:bg-[#1c8abd] flex items-center gap-2"
                  asChild
                >
                  <a href={social.url} target="_blank" rel="noopener noreferrer">
                    {social.name}
                  </a>
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>
      <div>
        <div id="contacts" className="pt-10">
          <YandexMap />
        </div>
      </div>
      <Footer />
    </>
  );
}
