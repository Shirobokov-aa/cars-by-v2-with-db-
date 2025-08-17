import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import AdvantageSection from "@/components/main/advantage-section";
import { getAdvantagesSection, getAboutSection } from "@/actions/query";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default async function RateCarPage() {
  const initialAdvantagesData = await getAdvantagesSection();
  const initialAboutData = await getAboutSection();
  return (
    <>
      <div>
        <Header />
      </div>
      <div className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-28 py-8">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Главная</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/regions">Выкуп авто</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Оценка автомобиля</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <section className="max-w-[1440px] mx-auto lg:px-10 px-5 lg:pt-10 pt-5">
        <div className="mb-10">
          <h1 className="text-4xl font-bold">Оцени автомобиль, не выходя из дома</h1>
        </div>
        <div className="flex flex-col">
          <form className="space-y-8">
            <div className="space-y-4">
              <div>
                <Label htmlFor="model">Марка и модель</Label>
                <Input id="model" placeholder="Например: Toyota Camry" />
              </div>

              <div>
                <Label htmlFor="mileage">Пробег (км)</Label>
                <Input id="mileage" type="number" placeholder="Например: 50000" />
              </div>

              <div>
                <Label htmlFor="year">Год выпуска</Label>
                <Input id="year" type="number" placeholder="Например: 2020" />
              </div>

              <div className="space-y-2">
                <Label>Коробка передач</Label>
                <RadioGroup defaultValue="automatic" className="flex lg:flex-row flex-col gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="automatic" id="automatic" />
                    <Label htmlFor="automatic">Автомат</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="manual" id="manual" />
                    <Label htmlFor="manual">Механика</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="robot" id="robot" />
                    <Label htmlFor="robot">Робот</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="variator" id="variator" />
                    <Label htmlFor="variator">Вариатор</Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="description">Краткое описание</Label>
                <Textarea
                  id="description"
                  placeholder="Опишите состояние автомобиля, комплектацию и другие важные детали"
                  className="h-32"
                />
              </div>

              <div>
                <Label htmlFor="phone">Телефон</Label>
                <Input id="phone" type="tel" placeholder="+7 (___) ___-__-__" />
              </div>

              <div>
                <Label htmlFor="images">Фотографии автомобиля</Label>
                <div className="mt-2">
                  <Input id="images" type="file" multiple accept="image/*" className="cursor-pointer" />
                  <p className="text-sm text-gray-500 mt-1">Вы можете загрузить несколько фотографий (максимум 10)</p>
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full bg-[#141720] hover:bg-[#1f2937]">
              Отправить на оценку
            </Button>
          </form>
        </div>
      </section>
      <section>
        <div>
          <AdvantageSection
            data={initialAdvantagesData}
            aboutData={initialAboutData?.section ?? null}
            showAbout={false}
          />
        </div>
      </section>
      <div className="mt-20">
        <Footer />
      </div>
    </>
  );
}
