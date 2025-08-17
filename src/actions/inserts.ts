"use server"

import { db } from "@/db"
import { heroSection } from "@/db/schema"
import { revalidatePath } from "next/cache"
import { writeFile } from "fs/promises"
import path from "path"
import { mkdir } from "fs/promises"
import {
  advantagesSection,
  aboutSection,
  aboutContent,
  aboutFeatures,
  type ICON_NAMES,
  type CONTENT_TYPES,
  carsBuySection,
  carsBuySectionItems,
  regionsSection,
  regions,
  regionsContent,
  faqSection,
  faqItems,
  procedureSection,
  procedureItems,
  teamSection,
  teamMembers,
  testimonialSection,
  testimonials,
  carEvaluationSection,
  carEvaluationBenefits,
  buyoutOptionsSection,
  buyoutOptions,
  buyoutOptionsContent,
  stateNumbersSection,
  stateNumbersContent,
  buyoutOptionsCarSellingBenefits,
  regionsCarSellingBenefits,
  stateNumbersCarSellingBenefits,
  insuranceSection,
  insuranceContent,
  insuranceCarSellingBenefits,
  insuranceFeatures,
  insurancePartners,
  exchangeSection,
  exchangeContent,
  exchangeCarSellingBenefits,
  creditContent,
  creditCarSellingBenefits,
  creditFeatures,
  creditPartners,
  creditSection,
  guaranteeSection,
  guaranteeContent,
  guaranteeCarSellingBenefits,
  guaranteeFeatures,
  guaranteeTariffs,
  docsSection,
  docsRequiredItems,
  docsValueIncreaseItems,
  docsDownloadableItems,
  contactsSection,
  contactsOffices,
  contactsSocials,
  carsSection,
  cars,
} from "@/db/schema"
import { eq, desc } from "drizzle-orm"
import { auth } from "@/lib/auth/auth"

export type HeroSectionData = {
  title: string
  description: string
  buttonText: string
  imageBase64: string
}

export type AdvantageData = {
  icon: (typeof ICON_NAMES)[number]
  title: string
  order?: number
}

export type AboutSectionData = {
  title: string;
  description: string;
  imageBase64?: string;
}

export type AboutContentData = {
  type: (typeof CONTENT_TYPES)[number]
  content: string
  style?: string
  order?: number
}

export type AboutFeatureData = {
  content: string
  order?: number
}

async function saveFile(file: File): Promise<string> {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  // Создаем уникальное имя файла
  const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`
  const filename = `${uniqueSuffix}-${file.name}`

  // Убедимся, что директория существует
  const uploadDir = path.join(process.cwd(), "public", "uploads")
  try {
    await mkdir(uploadDir, { recursive: true })
  } catch {
    // Игнорируем ошибку, если директория уже существует
  }

  const filePath = path.join(uploadDir, filename)
  await writeFile(filePath, buffer)
  return `/uploads/${filename}`
}

export async function updateHeroSection(data: HeroSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    console.log("Saving hero section data:", {
      title: data.title,
      description: data.description,
      buttonText: data.buttonText,
      imageBase64Length: data.imageBase64?.length || 0,
    })

    // Проверяем, что imageBase64 действительно содержит base64 строку
    if (!data.imageBase64.startsWith("data:image/")) {
      throw new Error("Invalid image data format")
    }

    // Сначала получаем текущую запись, чтобы узнать ID
    const currentRecord = await db.query.heroSection.findFirst({
      orderBy: desc(heroSection.createdAt),
    })

    if (currentRecord) {
      // Обновляем существующую запись
      const result = await db
        .update(heroSection)
        .set({
          title: data.title,
          description: data.description,
          buttonText: data.buttonText,
          imageBase64: data.imageBase64, // Сохраняем полную base64 строку
          updatedAt: new Date(),
        })
        .where(eq(heroSection.id, currentRecord.id)) // Используем ID из найденной записи
        .returning()

      console.log("Updated hero section:", result)
    } else {
      // Если запись не существует, создаем новую
      const result = await db
        .insert(heroSection)
        .values({
          title: data.title,
          description: data.description,
          buttonText: data.buttonText,
          imageBase64: data.imageBase64,
        })
        .returning()

      console.log("Created hero section:", result)
    }

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to update hero section:", error)
    return { error: `Failed to update hero section: ${error}` }
  }
}

export async function updateAdvantage(id: number, data: AdvantageData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(advantagesSection)
      .set({
        icon: data.icon,
        title: data.title,
        updatedAt: new Date(),
      })
      .where(eq(advantagesSection.id, id))

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to update advantage:", error)
    return { error: "Failed to update advantage" }
  }
}

export async function createAdvantage(data: AdvantageData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(advantagesSection).values({
      icon: data.icon,
      title: data.title,
    })

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to create advantage:", error)
    return { error: "Failed to create advantage" }
  }
}

export async function deleteAdvantage(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(advantagesSection).where(eq(advantagesSection.id, id))

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete advantage:", error)
    return { error: "Failed to delete advantage" }
  }
}

export async function createAboutSection(data: AboutSectionData) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    // Используем стандартное прозрачное изображение, если не предоставлено
    const imageBase64 = data.imageBase64 ||
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

    await db.insert(aboutSection).values({
      title: data.title,
      description: data.description,
      imageBase64: imageBase64,
    });

    revalidatePath("/about-us");
    return { success: true };
  } catch (error) {
    console.error("Failed to create about section:", error);
    return { error: "Failed to create about section" };
  }
}

export async function updateAboutSection(id: number, data: AboutSectionData) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    await db
      .update(aboutSection)
      .set({
        title: data.title,
        description: data.description,
        ...(data.imageBase64 ? { imageBase64: data.imageBase64 } : {}),
        updatedAt: new Date(),
      })
      .where(eq(aboutSection.id, id));

    revalidatePath("/about-us");
    return { success: true };
  } catch (error) {
    console.error("Failed to update about section:", error);
    return { error: "Failed to update about section" };
  }
}

export async function createAboutContent(data: AboutContentData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(aboutContent).values({
      type: data.type,
      content: data.content,
      style: data.style,
      order: data.order || 0,
    })

    return { success: true }
  } catch (error) {
    console.error("Failed to create about content:", error)
    return { error: "Failed to create about content" }
  }
}

export async function updateAboutContent(id: number, data: AboutContentData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(aboutContent)
      .set({
        type: data.type,
        content: data.content,
        style: data.style,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(aboutContent.id, id))

    return { success: true }
  } catch (error) {
    console.error("Failed to update about content:", error)
    return { error: "Failed to update about content" }
  }
}

export async function deleteAboutContent(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(aboutContent).where(eq(aboutContent.id, id))
    return { success: true }
  } catch (error) {
    console.error("Failed to delete about content:", error)
    return { error: "Failed to delete about content" }
  }
}

export async function createAboutFeature(data: AboutFeatureData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(aboutFeatures).values({
      content: data.content,
      order: data.order || 0,
    })

    return { success: true }
  } catch (error) {
    console.error("Failed to create about feature:", error)
    return { error: "Failed to create about feature" }
  }
}

export async function updateAboutFeature(id: number, data: AboutFeatureData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(aboutFeatures)
      .set({
        content: data.content,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(aboutFeatures.id, id))

    return { success: true }
  } catch (error) {
    console.error("Failed to update about feature:", error)
    return { error: "Failed to update about feature" }
  }
}

export async function deleteAboutFeature(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(aboutFeatures).where(eq(aboutFeatures.id, id))
    return { success: true }
  } catch (error) {
    console.error("Failed to delete about feature:", error)
    return { error: "Failed to delete about feature" }
  }
}

export type CarsBuySectionData = {
  title: string
}

export type CarsBuyItemData = {
  title: string
  slug: string
}

export async function updateCarsBuySection(id: number, data: CarsBuySectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(carsBuySection)
      .set({
        title: data.title,
        updatedAt: new Date(),
      })
      .where(eq(carsBuySection.id, id))

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to update cars buy section:", error)
    return { error: "Failed to update cars buy section" }
  }
}

export async function createCarsBuySection(data: CarsBuySectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(carsBuySection).values({
      title: data.title,
    })

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to create cars buy section:", error)
    return { error: "Failed to create cars buy section" }
  }
}

export async function createCarsBuyItem(data: CarsBuyItemData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(carsBuySectionItems).values({
      title: data.title,
      slug: data.slug,
    })

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to create cars buy item:", error)
    return { error: "Failed to create cars buy item" }
  }
}

export async function updateCarsBuyItem(id: number, data: CarsBuyItemData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(carsBuySectionItems)
      .set({
        title: data.title,
        updatedAt: new Date(),
      })
      .where(eq(carsBuySectionItems.id, id))

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to update cars buy item:", error)
    return { error: "Failed to update cars buy item" }
  }
}

export async function deleteCarsBuyItem(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(carsBuySectionItems).where(eq(carsBuySectionItems.id, id))

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete cars buy item:", error)
    return { error: "Failed to delete cars buy item" }
  }
}

export type RegionsSectionData = {
  title: string
  subtitle: string
}

export type RegionData = {
  name: string
  slug: string
  description?: string
  advantages?: string[]
  image?: File
  imageBase64?: string // Меняем imageUrl на imageBase64
  order?: number
}

export async function updateRegionsSection(id: number, data: RegionsSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(regionsSection)
      .set({
        title: data.title,
        subtitle: data.subtitle,
        updatedAt: new Date(),
      })
      .where(eq(regionsSection.id, id))

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to update regions section:", error)
    return { error: "Failed to update regions section" }
  }
}

export async function createRegionsSection(data: RegionsSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(regionsSection).values({
      title: data.title,
      subtitle: data.subtitle,
    })

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to create regions section:", error)
    return { error: "Failed to create regions section" }
  }
}

export async function createRegion(data: RegionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    let imageBase64 =
      data.imageBase64 ||
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
    let imageName = null
    let imageSize = null

    if (data.image) {
      // Конвертируем файл в base64
      const bytes = await data.image.arrayBuffer()
      const buffer = Buffer.from(bytes)
      const base64String = `data:${data.image.type};base64,${buffer.toString("base64")}`

      imageBase64 = base64String
      imageName = data.image.name
      imageSize = data.image.size.toString()
    }

    await db.insert(regions).values({
      name: data.name,
      slug: data.slug,
      description: data.description,
      advantages: data.advantages,
      imageBase64: imageBase64,
      imageName,
      imageSize,
      order: data.order || 0,
    })

    revalidatePath("/regions")
    return { success: true }
  } catch (error) {
    console.error("Failed to create region:", error)
    return { error: "Failed to create region" }
  }
}

export async function updateRegion(id: number, data: RegionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    let imageBase64 = data.imageBase64
    let imageName = null
    let imageSize = null

    if (data.image) {
      // Конвертируем файл в base64
      const bytes = await data.image.arrayBuffer()
      const buffer = Buffer.from(bytes)
      const base64String = `data:${data.image.type};base64,${buffer.toString("base64")}`

      imageBase64 = base64String
      imageName = data.image.name
      imageSize = data.image.size.toString()
    }

    await db
      .update(regions)
      .set({
        name: data.name,
        slug: data.slug,
        description: data.description,
        advantages: data.advantages,
        ...(imageBase64 ? { imageBase64, imageName, imageSize } : {}),
        updatedAt: new Date(),
      })
      .where(eq(regions.id, id))

    revalidatePath("/regions")
    return { success: true }
  } catch (error) {
    console.error("Failed to update region:", error)
    return { error: "Failed to update region" }
  }
}

export async function deleteRegion(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(regions).where(eq(regions.id, id))

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete region:", error)
    return { error: "Failed to delete region" }
  }
}

export async function createFaqSection(data: { title: string }) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(faqSection).values(data)
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to create FAQ section:", error)
    return { error: "Failed to create FAQ section" }
  }
}

export async function updateFaqSection(id: number, data: { title: string }) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(faqSection)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(faqSection.id, id))
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to update FAQ section:", error)
    return { error: "Failed to update FAQ section" }
  }
}

export async function createFaqItem(data: { title: string; description: string; order: number }) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(faqItems).values(data)
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to create FAQ item:", error)
    return { error: "Failed to create FAQ item" }
  }
}

export async function updateFaqItem(id: number, data: { title: string; description: string; order: number }) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(faqItems)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(faqItems.id, id))
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to update FAQ item:", error)
    return { error: "Failed to update FAQ item" }
  }
}

export async function deleteFaqItem(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(faqItems).where(eq(faqItems.id, id))
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete FAQ item:", error)
    return { error: "Failed to delete FAQ item" }
  }
}

export type ProcedureSectionData = {
  title: string
}

export type ProcedureItemData = {
  stage: string
  icon: string
  time: string
  title: string
  description: string
  button?: string
  order: number
}

export async function createProcedureSection(data: ProcedureSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(procedureSection).values(data)
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to create procedure section:", error)
    return { error: "Failed to create procedure section" }
  }
}

export async function updateProcedureSection(id: number, data: ProcedureSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(procedureSection)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(procedureSection.id, id))
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to update procedure section:", error)
    return { error: "Failed to update procedure section" }
  }
}

export async function createProcedureItem(data: ProcedureItemData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(procedureItems).values(data)
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to create procedure item:", error)
    return { error: "Failed to create procedure item" }
  }
}

export async function updateProcedureItem(id: number, data: ProcedureItemData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(procedureItems)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(procedureItems.id, id))
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to update procedure item:", error)
    return { error: "Failed to update procedure item" }
  }
}

export async function deleteProcedureItem(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(procedureItems).where(eq(procedureItems.id, id))
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete procedure item:", error)
    return { error: "Failed to delete procedure item" }
  }
}

// Обновляем тип TeamMemberData
export type TeamMemberData = {
  name: string
  position: string
  imageBase64?: string
  order?: number
}

export type TeamSectionData = {
  title: string
  description: string
}

export async function createTeamSection(data: TeamSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(teamSection).values(data)
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to create team section:", error)
    return { error: "Failed to create team section" }
  }
}

export async function updateTeamSection(id: number, data: TeamSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(teamSection)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(teamSection.id, id))
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to update team section:", error)
    return { error: "Failed to update team section" }
  }
}

export async function createTeamMember(data: TeamMemberData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(teamMembers).values({
      name: data.name,
      position: data.position,
      imageBase64: data.imageBase64,
      order: data.order || 0,
    })

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to create team member:", error)
    return { error: "Failed to create team member" }
  }
}

export async function updateTeamMember(id: number, data: TeamMemberData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(teamMembers)
      .set({
        name: data.name,
        position: data.position,
        ...(data.imageBase64 ? { imageBase64: data.imageBase64 } : {}),
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(teamMembers.id, id))

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to update team member:", error)
    return { error: "Failed to update team member" }
  }
}

export async function deleteTeamMember(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(teamMembers).where(eq(teamMembers.id, id))
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete team member:", error)
    return { error: "Failed to delete team member" }
  }
}

export type TestimonialSectionData = {
  title: string
}

export type TestimonialData = {
  name: string
  text: string
  rating: number
  imageBase64?: string
  order?: number
}

export async function createTestimonialSection(data: TestimonialSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(testimonialSection).values(data)
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to create testimonial section:", error)
    return { error: "Failed to create testimonial section" }
  }
}

export async function updateTestimonialSection(id: number, data: TestimonialSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(testimonialSection)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(testimonialSection.id, id))
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to update testimonial section:", error)
    return { error: "Failed to update testimonial section" }
  }
}

export async function createTestimonial(data: TestimonialData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    // Используем стандартное прозрачное изображение, если не предоставлено
    const imageBase64 = data.imageBase64 ||
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

    await db.insert(testimonials).values({
      name: data.name,
      text: data.text,
      rating: data.rating,
      imageBase64: imageBase64,
      order: data.order || 0,
    })

    revalidatePath("/testimonials")
    return { success: true }
  } catch (error) {
    console.error("Failed to create testimonial:", error)
    return { error: "Failed to create testimonial" }
  }
}

export async function updateTestimonial(id: number, data: TestimonialData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(testimonials)
      .set({
        name: data.name,
        text: data.text,
        rating: data.rating,
        ...(data.imageBase64 ? { imageBase64: data.imageBase64 } : {}),
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(testimonials.id, id))

    revalidatePath("/testimonials")
    return { success: true }
  } catch (error) {
    console.error("Failed to update testimonial:", error)
    return { error: "Failed to update testimonial" }
  }
}

export async function deleteTestimonial(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(testimonials).where(eq(testimonials.id, id))
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete testimonial:", error)
    return { error: "Failed to delete testimonial" }
  }
}

export type CarEvaluationSectionData = {
  title: string
  description: string
  buttonText: string
  phoneNumber: string
}

export type CarEvaluationBenefitData = {
  icon: (typeof ICON_NAMES)[number]
  title: string
  description: string
  order?: number
}

export async function createCarEvaluationSection(data: CarEvaluationSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(carEvaluationSection).values(data)
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to create car evaluation section:", error)
    return { error: "Failed to create car evaluation section" }
  }
}

export async function updateCarEvaluationSection(id: number, data: CarEvaluationSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(carEvaluationSection)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(carEvaluationSection.id, id))
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to update car evaluation section:", error)
    return { error: "Failed to update car evaluation section" }
  }
}

export async function createCarEvaluationBenefit(data: CarEvaluationBenefitData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(carEvaluationBenefits).values({
      icon: data.icon,
      title: data.title,
      description: data.description,
      order: data.order || 0,
    })
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to create car evaluation benefit:", error)
    return { error: "Failed to create car evaluation benefit" }
  }
}

export async function updateCarEvaluationBenefit(id: number, data: CarEvaluationBenefitData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(carEvaluationBenefits)
      .set({
        icon: data.icon,
        title: data.title,
        description: data.description,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(carEvaluationBenefits.id, id))
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to update car evaluation benefit:", error)
    return { error: "Failed to update car evaluation benefit" }
  }
}

export async function deleteCarEvaluationBenefit(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(carEvaluationBenefits).where(eq(carEvaluationBenefits.id, id))
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete car evaluation benefit:", error)
    return { error: "Failed to delete car evaluation benefit" }
  }
}

export type BuyoutOptionsSectionData = {
  title: string
  subtitle?: string
}

export type BuyoutOptionData = {
  title: string
  slug: string
  description: string
  imageBase64?: string
  order?: number
}

export type BuyoutOptionContentData = {
  type: (typeof CONTENT_TYPES)[number]
  content: string
  style?: string
  order?: number
}

export type CarSellingBenefitData = {
  icon: string
  title: string
  description: string
  order?: number
}

export async function createBuyoutOptionsSection(data: BuyoutOptionsSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(buyoutOptionsSection).values(data)
    revalidatePath("/buyout-options")
    return { success: true }
  } catch (error) {
    console.error("Failed to create buyout options section:", error)
    return { error: "Failed to create buyout options section" }
  }
}

export async function updateBuyoutOptionsSection(id: number, data: BuyoutOptionsSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(buyoutOptionsSection)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(buyoutOptionsSection.id, id))
    revalidatePath("/buyout-options")
    return { success: true }
  } catch (error) {
    console.error("Failed to update buyout options section:", error)
    return { error: "Failed to update buyout options section" }
  }
}

export async function createBuyoutOption(data: BuyoutOptionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    const result = await db
      .insert(buyoutOptions)
      .values({
        title: data.title,
        slug: data.slug,
        description: data.description,
        imageBase64:
          data.imageBase64 ||
          "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
        order: data.order || 0,
      })
      .returning()

    revalidatePath("/admin/main/buyout-options")
    revalidatePath("/buyout-options")
    return { success: true, data: result[0] }
  } catch (error) {
    console.error("Failed to create buyout option:", error)
    return { error: "Failed to create buyout option" }
  }
}

export async function updateBuyoutOption(id: number, data: BuyoutOptionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(buyoutOptions)
      .set({
        title: data.title,
        slug: data.slug,
        description: data.description,
        imageBase64: data.imageBase64,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(buyoutOptions.id, id))

    revalidatePath("/buyout-options")
    return { success: true }
  } catch (error) {
    console.error("Failed to update buyout option:", error)
    return { error: "Failed to update buyout option" }
  }
}

export async function deleteBuyoutOption(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(buyoutOptions).where(eq(buyoutOptions.id, id))
    revalidatePath("/buyout-options")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete buyout option:", error)
    return { error: "Failed to delete buyout option" }
  }
}

export async function createBuyoutOptionContent(
  data: {
    optionId: number
  } & BuyoutOptionContentData,
) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    const option = await db
      .select({ slug: buyoutOptions.slug })
      .from(buyoutOptions)
      .where(eq(buyoutOptions.id, data.optionId))
      .then((rows) => rows[0])

    if (!option) {
      throw new Error("Option not found")
    }

    await db.insert(buyoutOptionsContent).values({
      optionId: data.optionId,
      type: data.type,
      content: data.content,
      style: data.style,
      order: data.order || 0,
    })

    revalidatePath("/admin/main/buyout-options")
    revalidatePath(`/admin/main/buyout-options/${option.slug}`)
    revalidatePath("/buyout-options")
    revalidatePath(`/buyout-options/${option.slug}`)
    return { error: null }
  } catch (error) {
    console.error("Failed to create buyout option content:", error)
    return { error: "Не удалось создать контент" }
  }
}

export async function updateBuyoutOptionContent(id: number, data: BuyoutOptionContentData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    const content = await db
      .select({
        optionId: buyoutOptionsContent.optionId,
      })
      .from(buyoutOptionsContent)
      .where(eq(buyoutOptionsContent.id, id))
      .then((rows) => rows[0])

    if (!content) {
      throw new Error("Content not found")
    }

    const option = await db
      .select({ slug: buyoutOptions.slug })
      .from(buyoutOptions)
      .where(eq(buyoutOptions.id, content.optionId))
      .then((rows) => rows[0])

    if (!option) {
      throw new Error("Option not found")
    }

    await db
      .update(buyoutOptionsContent)
      .set({
        type: data.type,
        content: data.content,
        style: data.style,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(buyoutOptionsContent.id, id))

    revalidatePath("/admin/main/buyout-options")
    revalidatePath(`/admin/main/buyout-options/${option.slug}`)
    revalidatePath("/buyout-options")
    revalidatePath(`/buyout-options/${option.slug}`)
    return { error: null }
  } catch (error) {
    console.error("Failed to update buyout option content:", error)
    return { error: "Не удалось обновить контент" }
  }
}

export async function deleteBuyoutOptionContent(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(buyoutOptionsContent).where(eq(buyoutOptionsContent.id, id))

    revalidatePath("/admin/main/buyout-options")
    revalidatePath("/buyout-options")
    return { error: null }
  } catch (error) {
    console.error("Failed to delete buyout option content:", error)
    return { error: "Не удалось удалить контент" }
  }
}

export async function createBuyoutOptionsCarSellingBenefit(data: CarSellingBenefitData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(buyoutOptionsCarSellingBenefits).values({
      icon: data.icon,
      title: data.title,
      description: data.description,
      order: data.order || 0,
    })
    revalidatePath("/buyout-options")
    return { success: true }
  } catch (error) {
    console.error("Failed to create buyout options car selling benefit:", error)
    return { error: "Failed to create benefit" }
  }
}

export async function updateBuyoutOptionsCarSellingBenefit(id: number, data: CarSellingBenefitData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(buyoutOptionsCarSellingBenefits)
      .set({
        icon: data.icon,
        title: data.title,
        description: data.description,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(buyoutOptionsCarSellingBenefits.id, id))
    revalidatePath("/buyout-options")
    return { success: true }
  } catch (error) {
    console.error("Failed to update buyout options car selling benefit:", error)
    return { error: "Failed to update benefit" }
  }
}

export async function createRegionsCarSellingBenefit(data: CarSellingBenefitData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(regionsCarSellingBenefits).values({
      icon: data.icon,
      title: data.title,
      description: data.description,
      order: data.order || 0,
    })
    revalidatePath("/regions")
    return { success: true }
  } catch (error) {
    console.error("Failed to create regions car selling benefit:", error)
    return { error: "Failed to create benefit" }
  }
}

export async function updateRegionsCarSellingBenefit(id: number, data: CarSellingBenefitData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(regionsCarSellingBenefits)
      .set({
        icon: data.icon,
        title: data.title,
        description: data.description,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(regionsCarSellingBenefits.id, id))
    revalidatePath("/regions")
    return { success: true }
  } catch (error) {
    console.error("Failed to update regions car selling benefit:", error)
    return { error: "Failed to update benefit" }
  }
}

export async function createStateNumbersCarSellingBenefit(data: CarSellingBenefitData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(stateNumbersCarSellingBenefits).values({
      icon: data.icon,
      title: data.title,
      description: data.description,
      order: data.order || 0,
    })
    revalidatePath("/state-numbers")
    return { success: true }
  } catch (error) {
    console.error("Failed to create state numbers car selling benefit:", error)
    return { error: "Failed to create benefit" }
  }
}

export async function updateStateNumbersCarSellingBenefit(id: number, data: CarSellingBenefitData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(stateNumbersCarSellingBenefits)
      .set({
        icon: data.icon,
        title: data.title,
        description: data.description,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(stateNumbersCarSellingBenefits.id, id))
    revalidatePath("/state-numbers")
    return { success: true }
  } catch (error) {
    console.error("Failed to update state numbers car selling benefit:", error)
    return { error: "Failed to update benefit" }
  }
}

export async function deleteStateNumbersCarSellingBenefit(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(stateNumbersCarSellingBenefits).where(eq(stateNumbersCarSellingBenefits.id, id))
    revalidatePath("/admin/main/state-numbers")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete state numbers car selling benefit:", error)
    return { error: "Не удалось удалить преимущество" }
  }
}

export async function deleteBuyoutOptionsCarSellingBenefit(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(buyoutOptionsCarSellingBenefits).where(eq(buyoutOptionsCarSellingBenefits.id, id))
    revalidatePath("/admin/main/buyout-options")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete buyout options car selling benefit:", error)
    return { error: "Не удалось удалить преимущество" }
  }
}

export type RegionContentData = {
  type: (typeof CONTENT_TYPES)[number]
  content: string
  style?: string
  order?: number
}

export async function createRegionContent(
  data: {
    regionId: number
  } & RegionContentData,
) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    const region = await db
      .select({ slug: regions.slug })
      .from(regions)
      .where(eq(regions.id, data.regionId))
      .then((rows) => rows[0])

    if (!region) {
      throw new Error("Region not found")
    }

    await db.insert(regionsContent).values({
      regionId: data.regionId,
      type: data.type,
      content: data.content,
      style: data.style,
      order: data.order || 0,
    })

    revalidatePath("/admin/main/regions")
    revalidatePath(`/admin/main/regions/${region.slug}`)
    revalidatePath("/regions")
    revalidatePath(`/regions/${region.slug}`)
    return { error: null }
  } catch (error) {
    console.error("Failed to create region content:", error)
    return { error: "Не удалось создать контент" }
  }
}

export async function updateRegionContent(id: number, data: RegionContentData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    const content = await db
      .select({
        regionId: regionsContent.regionId,
      })
      .from(regionsContent)
      .where(eq(regionsContent.id, id))
      .then((rows) => rows[0])

    if (!content) {
      throw new Error("Content not found")
    }

    const region = await db
      .select({ slug: regions.slug })
      .from(regions)
      .where(eq(regions.id, content.regionId))
      .then((rows) => rows[0])

    if (!region) {
      throw new Error("Region not found")
    }

    await db
      .update(regionsContent)
      .set({
        type: data.type,
        content: data.content,
        style: data.style,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(regionsContent.id, id))

    revalidatePath("/admin/main/regions")
    revalidatePath(`/admin/main/regions/${region.slug}`)
    revalidatePath("/regions")
    revalidatePath(`/regions/${region.slug}`)
    return { error: null }
  } catch (error) {
    console.error("Failed to update region content:", error)
    return { error: "Не удалось обновить контент" }
  }
}

export async function deleteRegionContent(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(regionsContent).where(eq(regionsContent.id, id))

    revalidatePath("/admin/main/regions")
    revalidatePath("/regions")
    return { error: null }
  } catch (error) {
    console.error("Failed to delete region content:", error)
    return { error: "Не удалось удалить контент" }
  }
}

export type StateNumbersSectionData = {
  title: string;
  description: string;
  imageBase64?: string;  // Только поле для base64
};

export type StateNumbersContentData = {
  type: (typeof CONTENT_TYPES)[number]
  content: string
  style?: string
  order?: number
}

export async function createStateNumbersSection(data: StateNumbersSectionData) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    // Используем стандартное прозрачное изображение, если не предоставлено
    const imageBase64 = data.imageBase64 ||
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

    await db.insert(stateNumbersSection).values({
      title: data.title,
      description: data.description,
      imageBase64: imageBase64,
      // Метаданные изображения не используются с base64
      imageName: null,
      imageSize: null,
    });

    revalidatePath("/state-numbers");
    return { success: true };
  } catch (error) {
    console.error("Failed to create state numbers section:", error);
    return { error: "Failed to create state numbers section" };
  }
}

export async function updateStateNumbersSection(id: number, data: StateNumbersSectionData) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    await db
      .update(stateNumbersSection)
      .set({
        title: data.title,
        description: data.description,
        ...(data.imageBase64 ? { imageBase64: data.imageBase64 } : {}),
        updatedAt: new Date(),
      })
      .where(eq(stateNumbersSection.id, id));

    revalidatePath("/state-numbers");
    return { success: true };
  } catch (error) {
    console.error("Failed to update state numbers section:", error);
    return { error: "Failed to update state numbers section" };
  }
}

export async function createStateNumbersContent(data: StateNumbersContentData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(stateNumbersContent).values({
      type: data.type,
      content: data.content,
      style: data.style,
      order: data.order || 0,
    })

    revalidatePath("/state-numbers")
    return { success: true }
  } catch (error) {
    console.error("Failed to create state numbers content:", error)
    return { error: "Failed to create state numbers content" }
  }
}

export async function updateStateNumbersContent(id: number, data: StateNumbersContentData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(stateNumbersContent)
      .set({
        type: data.type,
        content: data.content,
        style: data.style,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(stateNumbersContent.id, id))

    revalidatePath("/state-numbers")
    return { success: true }
  } catch (error) {
    console.error("Failed to update state numbers content:", error)
    return { error: "Failed to update state numbers content" }
  }
}

export async function deleteStateNumbersContent(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(stateNumbersContent).where(eq(stateNumbersContent.id, id))

    revalidatePath("/state-numbers")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete state numbers content:", error)
    return { error: "Failed to delete state numbers content" }
  }
}

export type InsuranceSectionData = {
  title: string;
  description: string;
  imageBase64?: string;
};

export async function createInsuranceSection(data: InsuranceSectionData) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    // Используем стандартное прозрачное изображение, если не предоставлено
    const imageBase64 = data.imageBase64 ||
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

    await db.insert(insuranceSection).values({
      title: data.title,
      description: data.description,
      imageBase64: imageBase64,
      imageName: null,
      imageSize: null,
    });

    revalidatePath("/insurance");
    return { success: true };
  } catch (error) {
    console.error("Failed to create insurance section:", error);
    return { error: "Failed to create insurance section" };
  }
}

export async function updateInsuranceSection(id: number, data: InsuranceSectionData) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    await db
      .update(insuranceSection)
      .set({
        title: data.title,
        description: data.description,
        ...(data.imageBase64 ? { imageBase64: data.imageBase64 } : {}),
        updatedAt: new Date(),
      })
      .where(eq(insuranceSection.id, id));

    revalidatePath("/insurance");
    return { success: true };
  } catch (error) {
    console.error("Failed to update insurance section:", error);
    return { error: "Failed to update insurance section" };
  }
}

export async function createInsuranceContent(data: StateNumbersContentData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(insuranceContent).values({
      type: data.type,
      content: data.content,
      style: data.style,
      order: data.order || 0,
    })

    revalidatePath("/insurance")
    return { success: true }
  } catch (error) {
    console.error("Failed to create insurance content:", error)
    return { error: "Failed to create insurance content" }
  }
}

export async function updateInsuranceContent(id: number, data: StateNumbersContentData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(insuranceContent)
      .set({
        type: data.type,
        content: data.content,
        style: data.style,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(insuranceContent.id, id))

    revalidatePath("/insurance")
    return { success: true }
  } catch (error) {
    console.error("Failed to update insurance content:", error)
    return { error: "Failed to update insurance content" }
  }
}

export async function deleteInsuranceContent(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(insuranceContent).where(eq(insuranceContent.id, id))

    revalidatePath("/insurance")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete insurance content:", error)
    return { error: "Failed to delete insurance content" }
  }
}

export async function createInsuranceCarSellingBenefit(data: CarSellingBenefitData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(insuranceCarSellingBenefits).values({
      icon: data.icon,
      title: data.title,
      description: data.description,
      order: data.order || 0,
    })
    revalidatePath("/insurance")
    return { success: true }
  } catch (error) {
    console.error("Failed to create insurance car selling benefit:", error)
    return { error: "Failed to create benefit" }
  }
}

export async function updateInsuranceCarSellingBenefit(id: number, data: CarSellingBenefitData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(insuranceCarSellingBenefits)
      .set({
        icon: data.icon,
        title: data.title,
        description: data.description,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(insuranceCarSellingBenefits.id, id))
    revalidatePath("/insurance")
    return { success: true }
  } catch (error) {
    console.error("Failed to update insurance car selling benefit:", error)
    return { error: "Failed to update benefit" }
  }
}

export async function deleteInsuranceCarSellingBenefit(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(insuranceCarSellingBenefits).where(eq(insuranceCarSellingBenefits.id, id))
    revalidatePath("/insurance")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete insurance car selling benefit:", error)
    return { error: "Failed to delete benefit" }
  }
}

export type InsuranceFeatureData = {
  content: string
  order?: number
}

export type InsurancePartnerData = {
  name: string;
  imageBase64?: string;
  order?: number;
};
export async function createInsuranceFeature(data: InsuranceFeatureData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(insuranceFeatures).values({
      content: data.content,
      order: data.order || 0,
    })
    revalidatePath("/insurance")
    return { success: true }
  } catch (error) {
    console.error("Failed to create insurance feature:", error)
    return { error: "Failed to create feature" }
  }
}

export async function updateInsuranceFeature(id: number, data: InsuranceFeatureData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(insuranceFeatures)
      .set({
        content: data.content,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(insuranceFeatures.id, id))
    revalidatePath("/insurance")
    return { success: true }
  } catch (error) {
    console.error("Failed to update insurance feature:", error)
    return { error: "Failed to update feature" }
  }
}

export async function deleteInsuranceFeature(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(insuranceFeatures).where(eq(insuranceFeatures.id, id))
    revalidatePath("/insurance")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete insurance feature:", error)
    return { error: "Failed to delete feature" }
  }
}

export async function createInsurancePartner(data: InsurancePartnerData) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    const imageBase64 = data.imageBase64 ||
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

    await db.insert(insurancePartners).values({
      name: data.name,
      imageBase64: imageBase64,
      imageName: null,
      imageSize: null,
      order: data.order || 0,
    });

    revalidatePath("/insurance");
    return { success: true };
  } catch (error) {
    console.error("Failed to create insurance partner:", error);
    return { error: "Failed to create partner" };
  }
}

export async function updateInsurancePartner(id: number, data: InsurancePartnerData) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    await db
      .update(insurancePartners)
      .set({
        name: data.name,
        ...(data.imageBase64 ? { imageBase64: data.imageBase64 } : {}),
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(insurancePartners.id, id));

    revalidatePath("/insurance");
    return { success: true };
  } catch (error) {
    console.error("Failed to update insurance partner:", error);
    return { error: "Failed to update partner" };
  }
}

export async function deleteInsurancePartner(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(insurancePartners).where(eq(insurancePartners.id, id))
    revalidatePath("/insurance")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete insurance partner:", error)
    return { error: "Failed to delete partner" }
  }
}

export type ExchangeSectionData = {
  title: string
  description: string
  imageBase64?: string
}

export async function createExchangeSection(data: ExchangeSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(exchangeSection).values({
      title: data.title,
      description: data.description,
      imageBase64: data.imageBase64 || undefined,
    })

    revalidatePath("/exchange")
    return { success: true }
  } catch (error) {
    console.error("Failed to create exchange section:", error)
    return { error: "Failed to create exchange section" }
  }
}

export async function updateExchangeSection(id: number, data: ExchangeSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    const updateData: any = {
      title: data.title,
      description: data.description,
      updatedAt: new Date(),
    };

    if (data.imageBase64) {
      updateData.imageBase64 = data.imageBase64;

      // Вы можете определить тип и размер изображения из base64 строки
      const matches = data.imageBase64.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      if (matches && matches.length === 3) {
        const type = matches[1];
        updateData.imageName = `image.${type.split('/')[1]}`;
        updateData.imageSize = Math.round(matches[2].length * 0.75).toString();
      }
    }

    await db
      .update(exchangeSection)
      .set(updateData)
      .where(eq(exchangeSection.id, id))

    revalidatePath("/exchange")
    return { success: true }
  } catch (error) {
    console.error("Failed to update exchange section:", error)
    return { error: "Failed to update exchange section" }
  }
}

export async function createExchangeContent(data: StateNumbersContentData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(exchangeContent).values({
      type: data.type,
      content: data.content,
      style: data.style,
      order: data.order || 0,
    })

    revalidatePath("/exchange")
    return { success: true }
  } catch (error) {
    console.error("Failed to create exchange content:", error)
    return { error: "Failed to create exchange content" }
  }
}

export async function updateExchangeContent(id: number, data: StateNumbersContentData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(exchangeContent)
      .set({
        type: data.type,
        content: data.content,
        style: data.style,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(exchangeContent.id, id))

    revalidatePath("/exchange")
    return { success: true }
  } catch (error) {
    console.error("Failed to update exchange content:", error)
    return { error: "Failed to update exchange content" }
  }
}

export async function deleteExchangeContent(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(exchangeContent).where(eq(exchangeContent.id, id))
    revalidatePath("/exchange")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete exchange content:", error)
    return { error: "Failed to delete exchange content" }
  }
}

export async function createExchangeCarSellingBenefit(data: CarSellingBenefitData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(exchangeCarSellingBenefits).values({
      icon: data.icon,
      title: data.title,
      description: data.description,
      order: data.order || 0,
    })
    revalidatePath("/exchange")
    return { success: true }
  } catch (error) {
    console.error("Failed to create exchange car selling benefit:", error)
    return { error: "Failed to create benefit" }
  }
}

export async function updateExchangeCarSellingBenefit(id: number, data: CarSellingBenefitData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(exchangeCarSellingBenefits)
      .set({
        icon: data.icon,
        title: data.title,
        description: data.description,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(exchangeCarSellingBenefits.id, id))
    revalidatePath("/exchange")
    return { success: true }
  } catch (error) {
    console.error("Failed to update exchange car selling benefit:", error)
    return { error: "Failed to update benefit" }
  }
}

export async function deleteExchangeCarSellingBenefit(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(exchangeCarSellingBenefits).where(eq(exchangeCarSellingBenefits.id, id))
    revalidatePath("/exchange")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete exchange car selling benefit:", error)
    return { error: "Failed to delete benefit" }
  }
}

// Функции для работы с контентом
export async function createCreditContent(data: StateNumbersContentData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(creditContent).values({
      type: data.type,
      content: data.content,
      style: data.style,
      order: data.order || 0,
    })

    revalidatePath("/credit")
    return { success: true }
  } catch (error) {
    console.error("Failed to create credit content:", error)
    return { error: "Failed to create credit content" }
  }
}

export async function updateCreditContent(id: number, data: StateNumbersContentData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(creditContent)
      .set({
        type: data.type,
        content: data.content,
        style: data.style,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(creditContent.id, id))

    revalidatePath("/credit")
    return { success: true }
  } catch (error) {
    console.error("Failed to update credit content:", error)
    return { error: "Failed to update credit content" }
  }
}

export async function deleteCreditContent(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(creditContent).where(eq(creditContent.id, id))
    revalidatePath("/credit")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete credit content:", error)
    return { error: "Failed to delete credit content" }
  }
}

// Функции для работы с преимуществами
export async function createCreditCarSellingBenefit(data: CarSellingBenefitData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(creditCarSellingBenefits).values({
      icon: data.icon,
      title: data.title,
      description: data.description,
      order: data.order || 0,
    })
    revalidatePath("/credit")
    return { success: true }
  } catch (error) {
    console.error("Failed to create credit car selling benefit:", error)
    return { error: "Failed to create benefit" }
  }
}

export async function updateCreditCarSellingBenefit(id: number, data: CarSellingBenefitData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(creditCarSellingBenefits)
      .set({
        icon: data.icon,
        title: data.title,
        description: data.description,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(creditCarSellingBenefits.id, id))
    revalidatePath("/credit")
    return { success: true }
  } catch (error) {
    console.error("Failed to update credit car selling benefit:", error)
    return { error: "Failed to update benefit" }
  }
}

export async function deleteCreditCarSellingBenefit(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(creditCarSellingBenefits).where(eq(creditCarSellingBenefits.id, id))
    revalidatePath("/credit")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete credit car selling benefit:", error)
    return { error: "Failed to delete benefit" }
  }
}

// Функции для работы с особенностями
export type CreditFeatureData = {
  content: string
  order?: number
}

export async function createCreditFeature(data: CreditFeatureData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(creditFeatures).values({
      content: data.content,
      order: data.order || 0,
    })
    revalidatePath("/credit")
    return { success: true }
  } catch (error) {
    console.error("Failed to create credit feature:", error)
    return { error: "Failed to create feature" }
  }
}

export async function updateCreditFeature(id: number, data: CreditFeatureData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(creditFeatures)
      .set({
        content: data.content,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(creditFeatures.id, id))
    revalidatePath("/credit")
    return { success: true }
  } catch (error) {
    console.error("Failed to update credit feature:", error)
    return { error: "Failed to update feature" }
  }
}

export async function deleteCreditFeature(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(creditFeatures).where(eq(creditFeatures.id, id))
    revalidatePath("/credit")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete credit feature:", error)
    return { error: "Failed to delete feature" }
  }
}

// Функции для работы с партнерами
export type CreditPartnerData = {
  name: string;
  imageBase64?: string;
  order?: number;
}

export async function createCreditPartner(data: CreditPartnerData) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    const imageBase64 = data.imageBase64 ||
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

    await db.insert(creditPartners).values({
      name: data.name,
      imageBase64: imageBase64,
      imageName: null,
      imageSize: null,
      order: data.order || 0,
    });

    revalidatePath("/credit");
    return { success: true };
  } catch (error) {
    console.error("Failed to create credit partner:", error);
    return { error: "Failed to create partner" };
  }
}

export async function updateCreditPartner(id: number, data: CreditPartnerData) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    const updateData: any = {
      name: data.name,
      order: data.order,
      updatedAt: new Date(),
    };

    if (data.imageBase64) {
      updateData.imageBase64 = data.imageBase64;

      // Добавляем метаданные изображения из base64
      const matches = data.imageBase64.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      if (matches && matches.length === 3) {
        const type = matches[1];
        updateData.imageName = `image.${type.split('/')[1]}`;
        updateData.imageSize = Math.round(matches[2].length * 0.75).toString();
      }
    }

    await db
      .update(creditPartners)
      .set(updateData)
      .where(eq(creditPartners.id, id));

    revalidatePath("/credit");
    return { success: true };
  } catch (error) {
    console.error("Failed to update credit partner:", error);
    return { error: "Failed to update partner" };
  }
}

export async function deleteCreditPartner(id: number) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    await db.delete(creditPartners).where(eq(creditPartners.id, id));
    revalidatePath("/credit");
    return { success: true };
  } catch (error) {
    console.error("Failed to delete credit partner:", error);
    return { error: "Failed to delete partner" };
  }
}

export type CreditSectionData = {
  title: string;
  description: string;
  imageBase64?: string;
}

export async function createCreditSection(data: CreditSectionData) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    // Используем стандартное прозрачное изображение, если не предоставлено
    const imageBase64 = data.imageBase64 ||
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

    await db.insert(creditSection).values({
      title: data.title,
      description: data.description,
      imageBase64: imageBase64,
      imageName: null,
      imageSize: null,
    });

    revalidatePath("/credit");
    return { success: true };
  } catch (error) {
    console.error("Failed to create credit section:", error);
    return { error: "Failed to create credit section" };
  }
}

export async function updateCreditSection(id: number, data: CreditSectionData) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    const updateData: any = {
      title: data.title,
      description: data.description,
      updatedAt: new Date(),
    };

    if (data.imageBase64) {
      updateData.imageBase64 = data.imageBase64;

      // Добавляем метаданные изображения из base64
      const matches = data.imageBase64.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      if (matches && matches.length === 3) {
        const type = matches[1];
        updateData.imageName = `image.${type.split('/')[1]}`;
        updateData.imageSize = Math.round(matches[2].length * 0.75).toString();
      }
    }

    await db
      .update(creditSection)
      .set(updateData)
      .where(eq(creditSection.id, id));

    revalidatePath("/credit");
    return { success: true };
  } catch (error) {
    console.error("Failed to update credit section:", error);
    return { error: "Failed to update credit section" };
  }
}

export type GuaranteeSectionData = {
  title: string;
  description: string;
  imageBase64?: string;
}

export async function createGuaranteeSection(data: GuaranteeSectionData) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    // Используем стандартное прозрачное изображение, если не предоставлено
    const imageBase64 = data.imageBase64 ||
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

    await db.insert(guaranteeSection).values({
      title: data.title,
      description: data.description,
      imageBase64: imageBase64,
      // Метаданные изображения не используются с base64
      imageName: null,
      imageSize: null,
    });

    revalidatePath("/guarantee");
    return { success: true };
  } catch (error) {
    console.error("Failed to create guarantee section:", error);
    return { error: "Failed to create guarantee section" };
  }
}

export async function updateGuaranteeSection(id: number, data: GuaranteeSectionData) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    await db
      .update(guaranteeSection)
      .set({
        title: data.title,
        description: data.description,
        ...(data.imageBase64 ? { imageBase64: data.imageBase64 } : {}),
        updatedAt: new Date(),
      })
      .where(eq(guaranteeSection.id, id));

    revalidatePath("/guarantee");
    return { success: true };
  } catch (error) {
    console.error("Failed to update guarantee section:", error);
    return { error: "Failed to update guarantee section" };
  }
}

export async function createGuaranteeContent(data: StateNumbersContentData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(guaranteeContent).values({
      type: data.type,
      content: data.content,
      style: data.style,
      order: data.order || 0,
    })

    revalidatePath("/guarantee")
    return { success: true }
  } catch (error) {
    console.error("Failed to create guarantee content:", error)
    return { error: "Failed to create guarantee content" }
  }
}

export async function updateGuaranteeContent(id: number, data: StateNumbersContentData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(guaranteeContent)
      .set({
        type: data.type,
        content: data.content,
        style: data.style,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(guaranteeContent.id, id))

    revalidatePath("/guarantee")
    return { success: true }
  } catch (error) {
    console.error("Failed to update guarantee content:", error)
    return { error: "Failed to update guarantee content" }
  }
}

export async function deleteGuaranteeContent(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(guaranteeContent).where(eq(guaranteeContent.id, id))
    revalidatePath("/guarantee")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete guarantee content:", error)
    return { error: "Failed to delete guarantee content" }
  }
}

export async function createGuaranteeCarSellingBenefit(data: CarSellingBenefitData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(guaranteeCarSellingBenefits).values({
      icon: data.icon,
      title: data.title,
      description: data.description,
      order: data.order || 0,
    })
    revalidatePath("/guarantee")
    return { success: true }
  } catch (error) {
    console.error("Failed to create guarantee car selling benefit:", error)
    return { error: "Failed to create benefit" }
  }
}

export async function updateGuaranteeCarSellingBenefit(id: number, data: CarSellingBenefitData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(guaranteeCarSellingBenefits)
      .set({
        icon: data.icon,
        title: data.title,
        description: data.description,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(guaranteeCarSellingBenefits.id, id))
    revalidatePath("/guarantee")
    return { success: true }
  } catch (error) {
    console.error("Failed to update guarantee car selling benefit:", error)
    return { error: "Failed to update benefit" }
  }
}

export async function deleteGuaranteeCarSellingBenefit(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(guaranteeCarSellingBenefits).where(eq(guaranteeCarSellingBenefits.id, id))
    revalidatePath("/guarantee")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete guarantee car selling benefit:", error)
    return { error: "Failed to delete benefit" }
  }
}

export type GuaranteeFeatureData = {
  content: string
  order?: number
}

export async function createGuaranteeFeature(data: GuaranteeFeatureData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(guaranteeFeatures).values({
      content: data.content,
      order: data.order || 0,
    })
    revalidatePath("/guarantee")
    return { success: true }
  } catch (error) {
    console.error("Failed to create guarantee feature:", error)
    return { error: "Failed to create feature" }
  }
}

export async function updateGuaranteeFeature(id: number, data: GuaranteeFeatureData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(guaranteeFeatures)
      .set({
        content: data.content,
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(guaranteeFeatures.id, id))
    revalidatePath("/guarantee")
    return { success: true }
  } catch (error) {
    console.error("Failed to update guarantee feature:", error)
    return { error: "Failed to update feature" }
  }
}

export async function deleteGuaranteeFeature(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(guaranteeFeatures).where(eq(guaranteeFeatures.id, id))
    revalidatePath("/guarantee")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete guarantee feature:", error)
    return { error: "Failed to delete feature" }
  }
}

export type GuaranteeTariffData = {
  title: string;
  description: string;
  price: string;
  imageBase64?: string;
  order?: number;
}

export async function createGuaranteeTariff(data: GuaranteeTariffData) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    // Используем стандартное прозрачное изображение, если не предоставлено
    const imageBase64 = data.imageBase64 ||
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

    await db.insert(guaranteeTariffs).values({
      title: data.title,
      description: data.description,
      price: data.price,
      imageBase64: imageBase64,
      // Метаданные изображения не используются с base64
      imageName: null,
      imageSize: null,
      order: data.order || 0,
    });

    revalidatePath("/guarantee");
    return { success: true };
  } catch (error) {
    console.error("Failed to create guarantee tariff:", error);
    return { error: "Failed to create guarantee tariff" };
  }
}

export async function updateGuaranteeTariff(id: number, data: GuaranteeTariffData) {
  const session = await auth();
  if (!session) {
    throw new Error("Unauthorized: User not logged in");
  }
  try {
    await db
      .update(guaranteeTariffs)
      .set({
        title: data.title,
        description: data.description,
        price: data.price,
        ...(data.imageBase64 ? { imageBase64: data.imageBase64 } : {}),
        order: data.order,
        updatedAt: new Date(),
      })
      .where(eq(guaranteeTariffs.id, id));

    revalidatePath("/guarantee");
    return { success: true };
  } catch (error) {
    console.error("Failed to update guarantee tariff:", error);
    return { error: "Failed to update tariff" };
  }
}

export async function deleteGuaranteeTariff(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(guaranteeTariffs).where(eq(guaranteeTariffs.id, id))
    revalidatePath("/guarantee")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete guarantee tariff:", error)
    return { error: "Failed to delete tariff" }
  }
}

export type DocsSectionData = {
  title: string
  description: string
}

export type DocsRequiredItemData = {
  title: string
  description?: string
  highlight?: boolean
  order?: number
}

export type DocsValueIncreaseItemData = {
  title: string
  description?: string
  order?: number
}

export type DocsDownloadableItemData = {
  title: string
  description: string
  file?: File
  fileUrl?: string
  order?: number
}

export async function createDocsSection(data: DocsSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(docsSection).values(data)
    revalidatePath("/docs")
    return { success: true }
  } catch (error) {
    console.error("Failed to create docs section:", error)
    return { error: "Failed to create docs section" }
  }
}

export async function updateDocsSection(id: number, data: DocsSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.update(docsSection).set(data).where(eq(docsSection.id, id))
    revalidatePath("/docs")
    return { success: true }
  } catch (error) {
    console.error("Failed to update docs section:", error)
    return { error: "Failed to update docs section" }
  }
}

export async function createDocsRequiredItem(data: DocsRequiredItemData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(docsRequiredItems).values(data)
    revalidatePath("/docs")
    return { success: true }
  } catch (error) {
    console.error("Failed to create required item:", error)
    return { error: "Failed to create required item" }
  }
}

export async function updateDocsRequiredItem(id: number, data: DocsRequiredItemData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.update(docsRequiredItems).set(data).where(eq(docsRequiredItems.id, id))
    revalidatePath("/docs")
    return { success: true }
  } catch (error) {
    console.error("Failed to update required item:", error)
    return { error: "Failed to update required item" }
  }
}

export async function deleteDocsRequiredItem(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(docsRequiredItems).where(eq(docsRequiredItems.id, id))
    revalidatePath("/docs")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete required item:", error)
    return { error: "Failed to delete required item" }
  }
}

export async function createDocsValueIncreaseItem(data: DocsValueIncreaseItemData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(docsValueIncreaseItems).values(data)
    revalidatePath("/docs")
    return { success: true }
  } catch (error) {
    console.error("Failed to create value increase item:", error)
    return { error: "Failed to create value increase item" }
  }
}

export async function updateDocsValueIncreaseItem(id: number, data: DocsValueIncreaseItemData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.update(docsValueIncreaseItems).set(data).where(eq(docsValueIncreaseItems.id, id))
    revalidatePath("/docs")
    return { success: true }
  } catch (error) {
    console.error("Failed to update value increase item:", error)
    return { error: "Failed to update value increase item" }
  }
}

export async function deleteDocsValueIncreaseItem(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(docsValueIncreaseItems).where(eq(docsValueIncreaseItems.id, id))
    revalidatePath("/docs")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete value increase item:", error)
    return { error: "Failed to delete value increase item" }
  }
}

export async function createDocsDownloadableItem(data: DocsDownloadableItemData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    let fileUrl = data.fileUrl
    if (data.file) {
      fileUrl = await saveFile(data.file)
    }

    await db.insert(docsDownloadableItems).values({
      title: data.title,
      description: data.description,
      fileUrl: fileUrl || "",
      order: data.order,
    })
    revalidatePath("/docs")
    return { success: true }
  } catch (error) {
    console.error("Failed to create downloadable item:", error)
    return { error: "Failed to create downloadable item" }
  }
}

export async function updateDocsDownloadableItem(id: number, data: DocsDownloadableItemData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    let fileUrl = data.fileUrl
    if (data.file) {
      fileUrl = await saveFile(data.file)
    }

    await db
      .update(docsDownloadableItems)
      .set({
        title: data.title,
        description: data.description,
        fileUrl: fileUrl || data.fileUrl,
        order: data.order,
      })
      .where(eq(docsDownloadableItems.id, id))
    revalidatePath("/docs")
    return { success: true }
  } catch (error) {
    console.error("Failed to update downloadable item:", error)
    return { error: "Failed to update downloadable item" }
  }
}

export async function deleteDocsDownloadableItem(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(docsDownloadableItems).where(eq(docsDownloadableItems.id, id))
    revalidatePath("/docs")
    return { success: true }
  } catch (error) {
    console.error("Failed to delete downloadable item:", error)
    return { error: "Failed to delete downloadable item" }
  }
}

export type ContactsSectionData = {
  title: string
  description: string
  phone: string
  email: string
}

export type ContactsOfficeData = {
  address: string
  coordinates: string
  order?: number
}

export type ContactsSocialData = {
  name: string
  url: string
  icon: string
  order?: number
}

export async function createContactsSection(data: ContactsSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(contactsSection).values({
      ...data,
    })

    return { success: true }
  } catch (error) {
    console.error("Failed to create contacts section:", error)
    return { error: "Failed to create contacts section" }
  }
}

export async function updateContactsSection(id: number, data: ContactsSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(contactsSection)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(contactsSection.id, id))

    return { success: true }
  } catch (error) {
    console.error("Failed to update contacts section:", error)
    return { error: "Failed to update contacts section" }
  }
}

export async function createContactsOffice(data: ContactsOfficeData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(contactsOffices).values({
      ...data,
      order: data.order || 0,
    })

    return { success: true }
  } catch (error) {
    console.error("Failed to create contacts office:", error)
    return { error: "Failed to create contacts office" }
  }
}

export async function updateContactsOffice(id: number, data: ContactsOfficeData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(contactsOffices)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(contactsOffices.id, id))

    return { success: true }
  } catch (error) {
    console.error("Failed to update contacts office:", error)
    return { error: "Failed to update contacts office" }
  }
}

export async function deleteContactsOffice(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(contactsOffices).where(eq(contactsOffices.id, id))
    return { success: true }
  } catch (error) {
    console.error("Failed to delete contacts office:", error)
    return { error: "Failed to delete contacts office" }
  }
}

export async function createContactsSocial(data: ContactsSocialData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(contactsSocials).values({
      ...data,
      order: data.order || 0,
    })

    return { success: true }
  } catch (error) {
    console.error("Failed to create contacts social:", error)
    return { error: "Failed to create contacts social" }
  }
}

export async function updateContactsSocial(id: number, data: ContactsSocialData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db
      .update(contactsSocials)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(contactsSocials.id, id))

    return { success: true }
  } catch (error) {
    console.error("Failed to update contacts social:", error)
    return { error: "Failed to update contacts social" }
  }
}

export async function deleteContactsSocial(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.delete(contactsSocials).where(eq(contactsSocials.id, id))
    return { success: true }
  } catch (error) {
    console.error("Failed to delete contacts social:", error)
    return { error: "Failed to delete contacts social" }
  }
}

export type CarsSectionData = {
  title: string
  description: string
}

export type CarData = {
  title: string
  slug: string
  description: string
  price: number
  features: string[]
  images: string[]
  order?: number
  year: number
  mileage: string
  engine: string
  transmission: string
  drive: string
  body: string
  color: string
  condition: string
  documents: string
  history?: string
  inStock?: boolean
}

export async function createCarsSection(data: CarsSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.insert(carsSection).values(data)
    return { success: true }
  } catch (error) {
    console.error("Failed to create cars section:", error)
    return { error: "Failed to create cars section" }
  }
}

export async function updateCarsSection(id: number, data: CarsSectionData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    await db.update(carsSection).set(data).where(eq(carsSection.id, id))
    return { success: true }
  } catch (error) {
    console.error("Failed to update cars section:", error)
    return { error: "Failed to update cars section" }
  }
}

export async function createCar(data: CarData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    console.log("Creating car with data:", {
      ...data,
      images: data.images?.length || 0,
      features: data.features?.length || 0,
    })

    // Валидация обязательных полей
    if (!data.title || !data.slug || !data.description || !data.price) {
      return { error: "Не заполнены обязательные поля" }
    }

    // Проверка уникальности slug
    const existingCar = await db.query.cars.findFirst({
      where: eq(cars.slug, data.slug),
    })

    if (existingCar) {
      return { error: "Автомобиль с таким slug уже существует" }
    }

    // Преобразование типов данных
    const carData = {
      ...data,
      price: Number(data.price),
      year: Number(data.year),
      order: Number(data.order) || 0,
      features: Array.isArray(data.features) ? data.features : [],
      images: Array.isArray(data.images) ? data.images : [],
    }

    // Проверка корректности данных
    if (isNaN(carData.price) || isNaN(carData.year) || carData.price < 0 || carData.year < 1900) {
      return { error: "Некорректные числовые значения" }
    }

    const result = await db.insert(cars).values(carData).returning()

    console.log("Database insert result:", result)

    if (result.length > 0) {
      revalidatePath("/admin/cars")
      revalidatePath("/cars")
      return { success: true }
    }
    return { error: "Не удалось создать автомобиль" }
  } catch (error) {
    console.error("Failed to create car:", error)
    if (error instanceof Error) {
      if (error.message.includes("duplicate key")) {
        return { error: "Автомобиль с таким slug уже существует" }
      }
      return { error: "Не удалось создать автомобиль: " + error.message }
    }
    return { error: "Произошла неизвестная ошибка" }
  }
}

export async function updateCar(id: number, data: CarData) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    const result = await db
      .update(cars)
      .set({
        ...data,
        order: data.order || 0,
      })
      .where(eq(cars.id, id))
      .returning()

    if (result.length > 0) {
      revalidatePath("/admin/cars")
      revalidatePath("/cars")
      return { success: true }
    }
    return { error: "Не удалось обновить автомобиль" }
  } catch (error) {
    console.error("Failed to update car:", error)
    return { error: "Не удалось обновить автомобиль: " + (error as Error).message }
  }
}

export async function deleteCar(id: number) {
  const session = await auth()
  if (!session) {
    throw new Error("Unauthorized: User not logged in")
  }
  try {
    const result = await db.delete(cars).where(eq(cars.id, id)).returning()

    if (result.length > 0) {
      revalidatePath("/admin/cars")
      revalidatePath("/cars")
      return { success: true }
    }
    return { error: "Не удалось удалить автомобиль" }
  } catch (error) {
    console.error("Failed to delete car:", error)
    return { error: "Не удалось удалить автомобиль" }
  }
}

