'use client';

import { PhotoCarousel } from "@/components/photo-carousel";
import { TestimonialCard } from "@/components/testimonial-card";
import { testimonials as defaultTestimonials } from "@/mock/testimonials";

type TestimonialSectionProps = {
  data?: {
    section: {
      id: number;
      title: string;
    } | null;
    items: {
      id: number;
      name: string;
      text: string;
      rating: number;
      imageBase64: string;
      order: number;
    }[];
  };
};

export default function TestimonialSection({ data }: TestimonialSectionProps) {
  const title = data?.section?.title || "Отзывы о нашей работе";
  const testimonials = data?.items || defaultTestimonials;

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-5 py-20">
      <div className="flex justify-center items-center flex-col gap-8">
        <h3 className="lg:text-5xl text-4xl font-bold mb-8 py-2 px-2 text-[#141720] w-fit rounded-md">
          {title}
        </h3>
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
    </div>
  );
}
