"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { Coins } from "lucide-react";
import Image from "next/image";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from "@/components/ui/drawer";

export default function Header() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleClose = () => setIsOpen(false);

  const toggleDropdown = (menu: string) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const menuItems = {
    buyback: [
      { title: "Оценить авто", href: "/rate-car" },
      { title: "Варианты выкупа", href: "/buyout-options" },
      { title: "Регионы выкупа", href: "/regions" },
      // { title: "Выкуп госномеров", href: "/state-numbers" },
    ],
    sale: [],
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
    contacts: [],
  };

  return (
    <header className=" absolute top-0 left-0 right-0 z-50 bg-black rounded-[10px] backdrop-blur-sm max-w-[1440px] mx-auto px-2 py-2 my-5">
      <div className="">
        <nav className="flex items-center justify-between">
          {/* Логотип */}
          <div className="logo">
            <Link href="/" className="flex items-center gap-2 text-white">
              <Image src="/img/logo.svg" alt="Logo" width={250} height={33} className="object-contain" />
            </Link>
          </div>
          <div className="lg:flex hidden items-center gap-4" ref={dropdownRef}>
            <div className="relative">
              <div
                className="bg-[#141720] rounded-[10px] p-2 flex items-center gap-2 cursor-pointer"
                onClick={() => toggleDropdown('buyback')}
              >
                <div className="text-white">
                  <Coins />
                </div>
                <div className="relative group">
                  <span className="flex items-center gap-1 text-white hover:text-gray-200">
                    Выкуп авто
                  </span>
                </div>
                <div className="text-white">
                  <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'buyback' ? 'rotate-180' : ''}`} />
                </div>
              </div>
              {activeDropdown === 'buyback' && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-[#141720] rounded-[10px] py-2 shadow-lg">
                  {menuItems.buyback.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2 text-white hover:bg-[#1f2937]"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <Link
                href="/cars"
                className="bg-[#141720] rounded-[10px] p-2 flex items-center gap-2"
              >
                <div className="text-white">
                  <Coins />
                </div>
                <span className="text-white hover:text-gray-200">
                  Продажа авто
                </span>
              </Link>
            </div>

            {/* <div className="relative">
              <div
                className="bg-[#141720] rounded-[10px] p-2 flex items-center gap-2 cursor-pointer"
                onClick={() => toggleDropdown('services')}
              >
                <div className="text-white">
                  <Coins />
                </div>
                <div className="relative group">
                  <span className="flex items-center gap-1 text-white hover:text-gray-200">
                    Услуги
                  </span>
                </div>
                <div className="text-white">
                  <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
                </div>
              </div>
              {activeDropdown === 'services' && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-[#141720] rounded-[10px] py-2 shadow-lg">
                  {menuItems.services.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2 text-white hover:bg-[#1f2937]"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div> */}

            <div className="relative">
              <div
                className="bg-[#141720] rounded-[10px] p-2 flex items-center gap-2 cursor-pointer"
                onClick={() => toggleDropdown('about')}
              >
                <div className="text-white">
                  <Coins />
                </div>
                <div className="relative group">
                  <span className="flex items-center gap-1 text-white hover:text-gray-200">
                    О нас
                  </span>
                </div>
                <div className="text-white">
                  <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'about' ? 'rotate-180' : ''}`} />
                </div>
              </div>
              {activeDropdown === 'about' && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-[#141720] rounded-[10px] py-2 shadow-lg">
                  {menuItems.about.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2 text-white hover:bg-[#1f2937]"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <Link
                href="/contacts"
                className="bg-[#141720] rounded-[10px] p-2 flex items-center gap-2"
              >
                <div className="text-white">
                  <Coins />
                </div>
                <span className="text-white hover:text-gray-200">
                  Контакты
                </span>
              </Link>
            </div>
          </div>
          <div className="lg:flex hidden items-center bg-white rounded-[10px] p-2">
            <Link href="tel:+79119116697" className="text-black text-lg font-medium hover:text-gray-200">
            +7 (911) 911-66-97
            </Link>
          </div>
          <div className="lg:hidden block">
            <Drawer open={isOpen} onOpenChange={setIsOpen}>
              <DrawerTrigger asChild>
                <button className="flex flex-col items-center justify-center gap-1 p-2">
                  <Menu className="h-6 w-6 text-white" />
                </button>
              </DrawerTrigger>
              <DrawerContent className="h-[100dvh]">
                <DrawerHeader className="border-b pb-4">
                  <DrawerTitle>Меню</DrawerTitle>
                </DrawerHeader>
                <div className="px-6 py-4">
                  <ul className="space-y-6 text-lg">
                    <li className="space-y-2">
                      <span className="text-gray-800 font-medium">Выкуп авто</span>
                      <ul className="pl-4 space-y-2">
                        {menuItems.buyback.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={handleClose}
                              className="text-gray-600 hover:text-gray-800"
                            >
                              {item.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                    <li>
                      <Link href="/cars" onClick={handleClose} className="text-gray-800 hover:text-gray-600">
                        Продажа авто
                      </Link>
                    </li>
                    {/* <li className="space-y-2">
                      <span className="text-gray-800 font-medium">Услуги</span>
                      <ul className="pl-4 space-y-2">
                        {menuItems.services.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={handleClose}
                              className="text-gray-600 hover:text-gray-800"
                            >
                              {item.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li> */}
                    <li className="space-y-2">
                      <span className="text-gray-800 font-medium">О нас</span>
                      <ul className="pl-4 space-y-2">
                        {menuItems.about.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={handleClose}
                              className="text-gray-600 hover:text-gray-800"
                            >
                              {item.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                    <li>
                      <Link href="/contacts" onClick={handleClose} className="text-gray-800 hover:text-gray-600">
                        Контакты
                      </Link>
                    </li>
                  </ul>
                  <div className="mt-8">
                    <a href="tel:+79119116697" className="text-lg font-medium text-gray-800 hover:text-gray-600">
                      +7 (911) 911-66-97
                    </a>
                  </div>
                </div>
                <DrawerFooter className="border-t">
                  <DrawerClose asChild>
                    <button className="absolute top-4 right-4 p-2 text-gray-800 hover:text-gray-600">
                      <X className="h-6 w-6" />
                    </button>
                  </DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </div>
        </nav>
      </div>
    </header>
  );
}
