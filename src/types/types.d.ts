// Отзывы
export type Testimonial = {
  id: number
  name: string
  text: string
  rating: number
  imageBase64: string
  order: number
}

// Регионы
export interface Region {
  id: number
  name: string
  slug: string
  description: string | null
  advantages: string[] | null
  order: number
  createdAt: Date | null
  updatedAt: Date | null
}

export interface RegionsSection {
  title: string;
  subtitle: string;
}

// Команда
export type TeamMember = {
  id: number
  name: string
  position: string
  imageBase64: string
  order: number | null
  createdAt?: Date | null
  updatedAt?: Date | null
}

