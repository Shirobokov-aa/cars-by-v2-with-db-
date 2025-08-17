"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const menuItems = {
    buyback: [
      { title: "Оценить авто", href: "/rate-car" },
      { title: "Варианты выкупа", href: "/buyout-options" },
      { title: "Регионы выкупа", href: "/regions" },
      // { title: "Выкуп госномеров", href: "/state-numbers" },
    ],
    // services: [
    //   { title: "Автострахование", href: "/insurance" },
    //   { title: "Обмен авто", href: "/exchange" },
    //   { title: "Оформление кредита", href: "/credit" },
    //   { title: "Гарантия на авто", href: "/guarantee" },
    // ],
    about: [
      { title: "О компании", href: "/about-us" },
      { title: "Документы", href: "/docs" },
    ],
  };

  return (
    <footer className="relative overflow-hidden bg-[#141720] text-white py-16 px-4 rounded-lg">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-yellow-400 rounded-full opacity-10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-400 rounded-full opacity-10 blur-3xl" />
      </div>

      <div className="container mx-auto max-w-6xl relative">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <Link href="/" className="flex items-center gap-2">
              <Image src="/img/logo.svg" alt="Logo" width={250} height={33} className="object-contain" />
            </Link>
            <p className="text-slate-300">Быстрая и честная оценка вашего автомобиля в любом состоянии.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold">Контакты</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-white/50" />
                <Link href="tel:+79119116697">+7 (911) 911-66-97</Link>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-white/50" />
                <Link href="mailto:goodprice78@yandex.ru">Goodprice78@yandex.ru</Link>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-white/50" />
                <span>
                  наб. Обводного канала,
                  <br /> 199-201В, Санкт-Петербург
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold">Выкуп авто</h4>
            <ul className="space-y-2">
              {menuItems.buyback.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white/70 transition-colors">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold">Услуги</h4>
            <ul className="space-y-2">
              {menuItems.services.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white/70 transition-colors">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div> */}
        </div>
      </div>
    </footer>
  );
}
