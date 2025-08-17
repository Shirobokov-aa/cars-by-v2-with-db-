import { Marquee } from "@/components/magicui/marquee";
import Image from "next/image";

const brendsData = [
  "Bmw",
  "Audi",
  "Mercedes",
  "VW",
  "Toyota",
  "Honda",
  "Ford",
  "Lada",
  "Hyundai",
  "Land-Rover",
  "Ferrari",
  "Lamborghini",
  "Bentley",
  "Chevrolet",
  "Citroen",
  "Fiat",
  "Kia",
];

export default function BrandCars() {
  return (
    <section id="logos">
      <div className="container mx-auto px-4 md:px-8 py-12">
        <div className="relative mt-6">
          <Marquee className="max-w-full [--duration:50s]">
            {brendsData.map((logo, idx) => (
              <Image
                key={idx}
                width={112}
                height={40}
                src={`/img/brands/${logo}.png`}
                className="h-44 w-44 mx-6"
                alt={logo}
              />
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 h-full w-1/3 bg-gradient-to-r from-background"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 h-full w-1/3 bg-gradient-to-l from-background"></div>
        </div>
      </div>
    </section>
  )
}

