"use client"

import { useState } from "react";
import { Send, Car, FileText, DollarSign } from "lucide-react";
import ButtonCustom from "./ButtonCustom";
import ContactDialog from "@/components/ContactDialog";

const icons = {
  Send,
  Car,
  FileText,
  DollarSign,
} as const;

type Step = {
  stage: string;
  icon: keyof typeof icons;
  time: string;
  title: string;
  description: string;
  button?: string;
};

const steps: Step[] = [
  {
    stage: "1 этап",
    icon: "Send",
    time: "5 минут",
    title: "Оставить заявку",
    description: "Оставьте заявку на сайте или позвоните нам по номеру +79650523963",
    button: "ОСТАВИТЬ ЗАЯВКУ",
  },
  {
    stage: "2 этап",
    icon: "Car",
    time: "30 минут",
    title: "Техническая диагностика",
    description: "Мы бесплатно оценим и проведем техническую диагностику по 110 пунктам, проверим юридическую чистоту",
  },
  {
    stage: "3 этап",
    icon: "FileText",
    time: "2 часа",
    title: "Оформление документов",
    description: "Возьмем на себя оформление полного пакета документов для выкупа вашего авто.",
  },
  {
    stage: "Финальный этап",
    icon: "DollarSign",
    time: "5 минут",
    title: "Получение выплаты",
    description: "Вы получите максимальную выплату за свое авто в течение суток.",
  },
];

type ProcedureProps = {
  data?: {
    section: {
      id: number;
      title: string;
    } | null;
    items: {
      id: number;
      stage: string;
      icon: string;
      time: string;
      title: string;
      description: string;
      button: string | null;
      order: number;
    }[];
  };
};

export default function Procedure({ data }: ProcedureProps) {
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);
  const title = data?.section?.title || "Этапы выкупа автомобиля";
  const items = data?.items || steps;

  return (
    <section className="max-w-[1440px] mx-auto lg:px-10 px-5 lg:py-20 py-10 w-full ">
      <div className="container mx-auto">
        <div className="flex justify-center items-center">
          <h3 className="lg:text-5xl text-3xl font-bold mb-8 py-2 px-2 text-[#141720] w-fit rounded-md">{title}</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-10">
          {items.map((step, index) => {
            const IconComponent = icons[step.icon as keyof typeof icons] || Send;

            return (
              <div key={index} className="relative border bg-white rounded-lg p-6 shadow-sm">
                <div className="absolute -top-3 left-4">
                  <span
                    className={`
                    px-3 py-1 text-base rounded-full
                    ${index === 3 ? "bg-[#141720] text-white" : "bg-white"}
                  `}
                  >
                    {step.stage}
                  </span>
                </div>
                <div className="mt-4 space-y-4">
                  <div className="flex justify-between items-start">
                    <IconComponent className="lg:w-12 lg:h-12 w-6 h-6 text-[#141720]" />
                    <span className="text-gray-500">{step.time}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                  {step.button && <ButtonCustom label={step.button} onClick={() => setIsContactDialogOpen(true)} />}
                </div>
              </div>
            );
          })}
        </div>
        <ContactDialog open={isContactDialogOpen} onOpenChange={setIsContactDialogOpen} />
      </div>

    </section>
  );
}
