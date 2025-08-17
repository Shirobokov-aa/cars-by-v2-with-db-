"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";
import { IconName, Icons } from "@/components/ui/icons";

type CarEvaluationEnhancedProps = {
  data?: {
    section: {
      id: number;
      title: string;
      description: string;
      buttonText: string;
      phoneNumber: string;
    } | null;
    benefits: {
      id: number;
      icon: IconName;
      title: string;
      description: string;
      order: number;
    }[];
  };
};

const defaultBenefits = [
  {
    id: 1,
    icon: "clock" as IconName,
    title: "Быстрая оценка",
    description: "Получите точную оценку вашего авто в течение 15 минут",
    order: 0,
  },
  {
    id: 2,
    icon: "clock" as IconName,
    title: "Удобный процесс",
    description: "Оценка через мессенджер - никуда ехать не нужно",
    order: 1,
  },
  {
    id: 3,
    icon: "clock" as IconName,
    title: "Лучшая цена",
    description: "Гарантируем рыночную стоимость вашего автомобиля",
    order: 2,
  },
];

export default function CarEvaluationEnhanced({ data }: CarEvaluationEnhancedProps) {
  const title = data?.section?.title || "Оценим ваш автомобиль за 15 минут";
  const description =
    data?.section?.description ||
    "Отправьте фото вашего авто через любой удобный мессенджер и получите точную оценку с учетом состояния и рыночной стоимости";
  const buttonText = data?.section?.buttonText || "Напишите нам";
  const phoneNumber = data?.section?.phoneNumber || "+7 (965) 394-11-11";
  const benefits = data?.benefits || defaultBenefits;

  const renderIcon = (iconName: IconName) => {
    const Icon = Icons[iconName];
    return <Icon className="w-5 h-5" />;
  };

  return (
    <section className="relative overflow-hidden bg-[#141720] text-white py-24 px-4 rounded-lg">
      <div className="container mx-auto max-w-6xl relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="lg:text-5xl text-4xl font-bold leading-tight">{title}</h2>
              <p className="text-slate-300 text-lg max-w-xl">{description}</p>
            </div>
            <div className="flex lg:flex-row flex-col gap-4 items-center">
              <Button className="flex items-center gap-4 px-8 py-6 bg-white rounded-xl backdrop-blur-sm border border-white/10 hover:bg-white/80">
                <div>
                  <Link href="mailto:goodprice78@yandex.ru">
                    <p className="font-medium text-lg text-[#141720]">{buttonText}</p>
                  </Link>
                </div>
              </Button>
              <div className="">
                <Link href={"tel:+79119116697"} className="text-white text-2xl">
                  {phoneNumber}
                </Link>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="grid gap-6"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-6 bg-white rounded-xl border-white/10 hover:border-white/70 transition-all duration-300
                     hover:bg-[#D9D9D9]"
              >
                <div className="flex justify-between gap-4">
                  <div className="flex items-center justify-center">
                    <div
                      className="bg-[#D9D9D9] text-black w-10 h-10 rounded-full flex items-center justify-center
                              group-hover:bg-[#F9F9F9] transition-colors duration-300"
                    >
                      {renderIcon(benefit.icon)}
                    </div>
                  </div>
                  <div className="space-y-2 text-right text-black group-hover:text-black transition-colors duration-300">
                    <h3 className="font-semibold text-xl">{benefit.title}</h3>
                    <p className="text-sm">{benefit.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
