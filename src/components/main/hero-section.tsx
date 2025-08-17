"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import CarValuationDialog from "@/components/car-valuation-dialog"


type HeroSectionProps = {
  initialData?: {
    title: string;
    description: string;
    buttonText: string;
    imageBase64: string;
  };
};

export default function HeroSection({ initialData }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const [imageSrc, setImageSrc] = useState<string>("/img/image-banner-new.jpg");
  const [dialogOpen, setDialogOpen] = useState(false)

  useEffect(() => {
    if (initialData?.imageBase64 && initialData.imageBase64.startsWith("data:image/")) {
      setImageSrc(initialData.imageBase64);
    }
  }, [initialData?.imageBase64]);

  const handleImageError = () => {
    console.error("Image load error");
    setImageError(true);
    setImageSrc("/img/image-banner-new.jpg");
  };

  return (
    <section className="relative h-screen max-w-full w-full max-h-[1200px] min-h-[600px] text-white">
      <div className="absolute inset-0">
        <Image
          src={imageError ? "/img/image-banner-new.jpg" : imageSrc}
          alt="Hero Banner"
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={75}
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
      </div>
      <div className="absolute inset-0 opacity-75">
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/80"></div>
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/30 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/30 to-transparent"></div>
      </div>
      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 lg:px-10 flex flex-col justify-end">
        <div className="max-w-[800px] pb-16 backdrop-blur-[2px] p-6 rounded-lg bg-black/10">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            {initialData?.title || "Срочный выкуп авто в любом состоянии"}
          </h1>
          <p className="text-lg lg:text-xl mb-10">
            {initialData?.description || "Оценим ваш автомобиль за 5 минут и дадим лучшую цену!"}
          </p>
          <div>
          <Button
              className="flex items-center gap-4 px-8 py-6 bg-white rounded-xl backdrop-blur-sm border border-white/10 hover:bg-white/80"
              onClick={() => setDialogOpen(true)}
            >
              <div>
                <p className="font-medium text-lg text-[#141720]">{initialData?.buttonText || "Узнать цену"}</p>
              </div>
            </Button>
          </div>
        </div>
      </div>
      <CarValuationDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </section>
  );
}
