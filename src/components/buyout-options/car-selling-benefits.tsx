"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, CreditCard, FileText, Star, TrendingDown, User } from "lucide-react"

const iconMap = {
  User,
  Clock,
  FileText,
  Star,
  TrendingDown,
  CreditCard,
};

type Benefit = {
  id: number;
  icon: string;
  title: string;
  description: string;
};

interface CarSellingBenefitsProps {
  benefits: Benefit[];
}

export default function CarSellingBenefits({ benefits }: CarSellingBenefitsProps) {
  // const benefits = [
  //   {
  //     id: 1,
  //     icon: User,
  //     title: "Выезд специалиста бесплатный",
  //     description: "Оплачивать выезд специалиста не придется, даже если мы не договоримся о выкупе авто",
  //   },
  //   {
  //     id: 2,
  //     icon: TrendingDown,
  //     title: "Не занижаем цену",
  //     description: "У нас нет скрытых платежей и дополнительных комиссий. Оценка опирается на рыночную стоимость на авто.ру, авито и реальное состояние вашей машины",
  //   },
  //   {
  //     id: 3,
  //     icon: CreditCard,
  //     title: "Деньги выплачиваем сразу",
  //     description: "Вы получаете всю сумму при заключении сделки. Выплачиваем деньги наличными или переводом на карту, что гарантирует безопасность сделки",
  //   },
  //   {
  //     id: 4,
  //     icon: Star,
  //     title: "Предложим лучшую цену!",
  //     description: "Мы предлагаем 98% от реальной рыночной стоимости вашего авто",
  //   },
  //   {
  //     id: 5,
  //     icon: Clock,
  //     title: "Выкуп авто за 30 минут",
  //     description: "Оценка авто, заполнение документов, выдача денег занимает не больше 30 минут",
  //   },
  //   {
  //     id: 6,
  //     icon: FileText,
  //     title: "Оформление документов берём на себя",
  //     description: "Наш менеджер оформит все необходимые документы для скупки автомобиля в соответствии с законодательством РФ",
  //   },

  // ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {benefits.map((benefit) => {
        const Icon = iconMap[benefit.icon as keyof typeof iconMap];
        return (
          <Card key={benefit.id} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center gap-4 pb-2">
              <div className="bg-primary/10 p-3 rounded-full">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>{benefit.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                {benefit.description}
              </CardDescription>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

