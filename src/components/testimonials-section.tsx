import { TestimonialCard } from "@/components/testimonial-card"
import { PhotoCarousel } from "@/components/photo-carousel"
import { testimonials } from "@/mock/testimonials"

export function TestimonialsSection() {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-10 md:mb-16">
          <span className="text-green-500">Отзывы</span> <span className="text-gray-800">о нашей работе</span>
        </h2>

        <div className="grid lg:grid-cols-[400px,1fr] gap-8 lg:gap-12">
          <div className="w-full max-w-[400px] mx-auto lg:mx-0">
            <PhotoCarousel />
          </div>

          <div className="grid gap-6">
            <div className="grid gap-6 sm:grid-cols-2">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
