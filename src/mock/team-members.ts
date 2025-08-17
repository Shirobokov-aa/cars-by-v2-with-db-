import type { TeamMember } from "@/types/types"

export const teamMembers: TeamMember[] = [
  {
    id: 1,  // Изменено на число
    name: "Кирилл",
    position: "Основатель компании «твой-авто.рф»",
    imageBase64: "/img/placeholder.svg",  // Переименовано в imageBase64
    order: 0,  // Добавлено обязательное поле order
  },
  {
    id: 2,
    name: "Игорь",
    position: "Старший менеджер по оценке и выкупу",
    imageBase64: "/img/placeholder.svg",
    order: 1,
  },
  {
    id: 3,
    name: "Александр",
    position: "Менеджер по продажам автомобилей",
    imageBase64: "/img/placeholder.svg",
    order: 2,
  }
]
