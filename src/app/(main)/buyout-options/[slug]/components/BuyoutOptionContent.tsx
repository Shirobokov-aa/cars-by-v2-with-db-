import { notFound } from "next/navigation"
import Image from "next/image"
import CarSellingBenefits from "@/components/buyout-options/car-selling-benefits"
import AdvantageSection from "@/components/main/advantage-section"
import CarEvaluationForm from "@/components/main/CarEvaluationForm"
import TestimonialSection from "@/components/main/testimonial"
import CarEvaluationEnhanced from "@/components/CarEvaluationEnhanced"
import Procedure from "@/components/Procedure"
import {
  getAdvantagesSection,
  getAboutSection,
  getTestimonialSection,
  getCarEvaluationSection,
  getBuyoutOptionsCarSellingBenefits,
  getBuyoutOptionBySlug,
  getProcedureSection,
} from "@/actions/query"
import { buyoutOptions, buyoutOptionsContent } from "@/db/schema"
import { InferSelectModel } from "drizzle-orm"

type BuyoutOption = InferSelectModel<typeof buyoutOptions>
type BuyoutOptionContent = InferSelectModel<typeof buyoutOptionsContent>

type BuyoutOptionWithContent = BuyoutOption & {
  content: BuyoutOptionContent[]
}

interface BuyoutOptionContentProps {
  slug: string
}

const ContentBlock = ({ type, content, style }: { type: string; content: string; style?: string | null }) => {
  const styles = style ? JSON.parse(style) : {}

  switch (type) {
    case "title":
      return (
        <h2
          className={`font-${styles.weight || "normal"}
          ${styles.size === "large" ? "text-4xl mb-6" : "text-2xl mb-4"}`}
        >
          {content}
        </h2>
      )

    case "paragraph":
      return <p className="text-lg mb-6">{content}</p>

    case "list":
      const items = content.split("\n").filter(Boolean)
      return (
        <ul className="list-disc list-inside space-y-3 mb-6">
          {items.map((item, index) => (
            <li key={index} className="text-lg">
              {item}
            </li>
          ))}
        </ul>
      )

    default:
      return null
  }
}

export async function BuyoutOptionContent({ slug }: BuyoutOptionContentProps) {
  const initialAdvantagesData = await getAdvantagesSection()
  const initialAboutData = await getAboutSection()
  const initialTestimonialData = await getTestimonialSection()
  const initialCarEvaluationData = await getCarEvaluationSection()
  const initialBuyoutOptionsCarSellingBenefitsData = await getBuyoutOptionsCarSellingBenefits()
  const initialProcedureData = await getProcedureSection()

  const option = await getBuyoutOptionBySlug(slug)
  if (!option) notFound()

  return (
    <>
      <section className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-10">
        <h1 className="text-5xl font-bold mb-10">{option.title}</h1>
        <div className="relative">
          <div className="relative mt-10">
            <div className="absolute inset-0 -z-10">
            <Image
                src={option.imageBase64 || '/placeholder.svg'}
                alt={option.title}
                fill
                className="object-cover brightness-50 blur-sm rounded-[10px]"
              />
            </div>
            <div className="relative z-10 text-white px-10 py-20">
              <h2 className="text-4xl font-bold mb-4">{option.title}</h2>
              <p className="text-lg max-w-3xl">
                {option.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <AdvantageSection
          data={initialAdvantagesData}
          aboutData={initialAboutData?.section ?? null}
          showAbout={false}
        />
      </section>

      <section>
        <div className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-10">
          <h2 className="text-5xl font-bold mb-10">Почему продать авто лучше нашей компании?</h2>
          <div className="container mx-auto px-4 py-12">
            <CarSellingBenefits benefits={initialBuyoutOptionsCarSellingBenefitsData} />
          </div>
        </div>
      </section>

      <section>
        <CarEvaluationForm />
      </section>

      <section>
        <TestimonialSection data={initialTestimonialData} />
      </section>

      <section>
        <CarEvaluationEnhanced data={initialCarEvaluationData} />
      </section>

      <section id="stage">
        <Procedure data={initialProcedureData} />
      </section>

      {option.content && option.content.length > 0 && (
        <section className="max-w-[1440px] mx-auto lg:px-10 px-5 pt-10">
          {option.content.map((block) => (
            <ContentBlock key={block.id} type={block.type} content={block.content} style={block.style} />
          ))}
        </section>
      )}
    </>
  )
}

