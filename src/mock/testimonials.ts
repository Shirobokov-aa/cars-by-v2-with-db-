import { Testimonial } from "@/types/types";

// Прозрачный пиксель в формате base64
const defaultImage = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Александр",
    rating: 5,
    text: "Отличный сервис! Быстро оценили мой автомобиль и предложили хорошую цену. Все документы оформили в день обращения.",
    imageBase64: defaultImage,
    order: 1
  },
  {
    id: 2,
    name: "Мария",
    rating: 4,
    text: "Очень довольна работой компании. Профессиональный подход, прозрачные условия. Рекомендую всем, кто хочет быстро и без проблем продать машину.",
    imageBase64: defaultImage,
    order: 2
  },
  {
    id: 3,
    name: "Дмитрий",
    rating: 5,
    text: "Продал свой BMW через эту компанию. Всё прошло гладко и по-честному. Оценка соответствовала рыночной стоимости автомобиля. Спасибо за сервис!",
    imageBase64: defaultImage,
    order: 3
  },
  {
    id: 4,
    name: "Елена",
    rating: 5,
    text: "Выкупили мою Toyota после небольшой аварии. Думала, будет сложно продать, но компания предложила адекватную цену и оформила все быстро.",
    imageBase64: defaultImage,
    order: 4
  }
];
