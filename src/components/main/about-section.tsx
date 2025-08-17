"use client";

import CardApl from "../CardApl";

type AboutSectionProps = {
  data?: {
    id: number;
    title: string;
    description: string;
  } | null;
};

export default function AboutSection({ data }: AboutSectionProps) {
  return (
    <section>
      <div className="max-w-[1440px] mx-auto lg:px-10">
        <div className="flex lg:flex-row flex-col-reverse items-center justify-between">
          <div className="lg:max-w-[50%] w-full lg:pt-0 pt-10">
            <div className="flex items-center justify-center">
              <CardApl />
            </div>
          </div>
          <div className="lg:max-w-[50%] lg:pt-0 pt-10">
            <div className="">
              <h2 className="lg:text-5xl text-4xl font-bold mb-8 py-2 px-2 text-[#141720] lg:text-left text-center w-fit rounded-md">
                {data?.title || "Почему мы?"}
              </h2>
              <p className="lg:text-lg">
                {data?.description ||
                  "Наша компания занимается выкупом автомобилей в кратчайшие сроки, предлагая клиентам удобный и быстрый процесс продажи. Мы гарантируем честную оценку вашего автомобиля, причем возможна оценка по фото, что позволяет значительно ускорить процесс. Мы понимаем, как важна скорость при продаже авто, поэтому предлагаем вам мгновенные предложения и выкуп в тот же день. Все сделки прозрачны, а наша команда обеспечивает полную юридическую безопасность и оформление всех документов. С нами вы можете продать свой автомобиль быстро, удобно и по выгодной цене."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
