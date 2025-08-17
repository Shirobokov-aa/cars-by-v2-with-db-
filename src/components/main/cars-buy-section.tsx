"use client";

import { motion } from "framer-motion";
import Link from "next/link";

type CarsBuySectionProps = {
  data?: {
    section: {
      title: string;
    } | null;
    items: {
      id: number;
      title: string;
      slug: string;
    }[];
  };
};

export default function CarsBuySection({ data }: CarsBuySectionProps) {
  return (
    <section className="bg-gradient-to-r from-[#141720] to-[#1E2028] max-w-[1440px] mx-auto lg:px-10 px-5 lg:py-10 rounded-[10px]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative max-w-[1440px] mx-auto lg:px-10 py-10"
      >
        <div className="absolute -z-20 inset-0 w-full h-full"></div>
        {/* <div className="absolute -z-10 inset-0 bg-white bg-opacity-80"></div> */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center items-center"
        >
          <h3 className="lg:text-5xl text-4xl font-bold mb-8 py-2 px-2 text-white w-fit rounded-md">
            {data?.section?.title || "Какие автомобили мы выкупаем?"}
          </h3>
        </motion.div>
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center justify-center flex-wrap gap-8"
          >
            {(data?.items || []).map((item) => (
              <Link
                key={item.id}
                href={`/buyout-options/${item.slug}`}
              >
                <div className="h3 lg:text-3xl text-base text-white bg-black lg:px-8 px-4 lg:py-4 py-2 rounded-md relative group hover:bg-[#1f2937] transition-all duration-300">
                  {item.title}
                  <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
