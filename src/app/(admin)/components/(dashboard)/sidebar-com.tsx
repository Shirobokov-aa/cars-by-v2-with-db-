"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  Home,
  Award,
  Car,
  Info,
  MapPin,
  HelpCircle,
  ClipboardList,
  Users,
  MessageSquare,
  Calculator,
  Repeat,
  FileText,
  Shield,
  CreditCard,
  PhoneCall,
  LayoutGrid,
} from "lucide-react";
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { useState } from "react";
import { useSession } from "next-auth/react";

interface SidebarProps {
  className?: string;
}

interface NavItem {
  title: string;
  href: string;
  icon: React.ReactNode;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

export function Sidebar({ className }: SidebarProps) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const navSections: NavSection[] = [
    {
      title: "Главная страница",
      items: [
        { title: "Баннеры", href: "/admin/main/hero", icon: <Home size={20} /> },
        { title: "Преимущества", href: "/admin/main/advantages", icon: <Award size={20} /> },
        { title: "Услуги", href: "/admin/main/cars-buy", icon: <Car size={20} /> },
        // { title: "О нас", href: "/admin/main/about", icon: <Info size={20} /> },
        { title: "Регионы", href: "/admin/main/regions", icon: <MapPin size={20} /> },
        { title: "FAQ", href: "/admin/main/faq", icon: <HelpCircle size={20} /> },
        { title: "Этапы выкупа", href: "/admin/main/procedure", icon: <ClipboardList size={20} /> },
        { title: "Наша команда", href: "/admin/main/team", icon: <Users size={20} /> },
        { title: "Отзывы", href: "/admin/main/testimonials", icon: <MessageSquare size={20} /> },
        { title: "Оценка автомобиля", href: "/admin/main/car-evaluation", icon: <Calculator size={20} /> },
      ],
    },
    {
      title: "Выкуп автомобилей",
      items: [{ title: "Варианты выкупа", href: "/admin/buyout-options", icon: <Car size={20} /> }],
    },
    // {
    //   title: "Выкуп госномеров",
    //   items: [{ title: "Выкуп госномеров", href: "/admin/state-numbers", icon: <FileText size={20} /> }],
    // },
    // {
    //   title: "Страхование",
    //   items: [{ title: "Страхование", href: "/admin/insurance", icon: <Shield size={20} /> }],
    // },
    // {
    //   title: "Обмен авто",
    //   items: [{ title: "Обмен авто", href: "/admin/exchange", icon: <Repeat size={20} /> }],
    // },
    // {
    //   title: "Кредитование",
    //   items: [{ title: "Кредитование", href: "/admin/credit", icon: <CreditCard size={20} /> }],
    // },
    // {
    //   title: "Гарантия",
    //   items: [{ title: "Гарантия", href: "/admin/guarantee", icon: <Shield size={20} /> }],
    // },
    {
      title: "О нас",
      items: [{ title: "О нас", href: "/admin/about-us", icon: <Info size={20} /> }],
    },
    {
      title: "Документы",
      items: [{ title: "Документы", href: "/admin/docs", icon: <FileText size={20} /> }],
    },
    {
      title: "Контакты",
      items: [{ title: "Контакты", href: "/admin/contacts", icon: <PhoneCall size={20} /> }],
    },
    {
      title: "Каталог автомобилей",
      items: [{ title: "Каталог автомобилей", href: "/admin/cars", icon: <LayoutGrid size={20} /> }],
    },
    {
      title: "Администрирование",
      items: [{ title: "Администраторы", href: "/admin/users", icon: <Users size={20} /> }],
    },
  ];

  return (
    <>
      {/* Мобильный сайдбар */}
      <Sheet>
        <SheetTrigger asChild className="lg:hidden">
          <Button variant="outline" size="icon" className="ml-2">
            <Menu size={20} />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[280px] p-0">
          <div className="py-4">
            <div className="px-4 py-2">
              <h2 className="text-lg font-semibold">Админ панель</h2>
            </div>
            <ScrollArea className="h-[calc(100vh-5rem)]">
              <div className="px-2 py-2">
                {navSections.map((section, i) => (
                  <div key={i} className="mb-4">
                    <h3 className="px-4 text-sm font-medium text-muted-foreground mb-1">{section.title}</h3>
                    {section.items.map((item, index) => (
                      <Link
                        key={index}
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                          pathname === item.href ? "bg-accent text-accent-foreground" : "transparent"
                        )}
                      >
                        {item.icon}
                        <span>{item.title}</span>
                      </Link>
                    ))}
                    {i < navSections.length - 1 && <Separator className="my-2" />}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </SheetContent>
      </Sheet>

      {/* Десктопный сайдбар */}
      <div
        className={cn(
          "hidden lg:flex flex-col h-screen sticky top-0 border-r transition-all",
          collapsed ? "w-[80px]" : "w-[280px]",
          className
        )}
      >
        <div className="flex flex-col">
          <div className="flex items-center justify-between h-14 px-4 border-b">
            {!collapsed && <h2 className="text-lg font-semibold">Админ панель</h2>}
            <Button variant="ghost" size="icon" onClick={() => setCollapsed(!collapsed)} className="ml-auto">
              {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </Button>
          </div>
          <div className="flex items-center justify-between h-14 px-4 border-b">
            {collapsed ? (
              <Link href={"/"} className="mx-auto" title="Вернуться на сайт">
                <ChevronLeft size={20} />
              </Link>
            ) : (
              <Link href={"/"}>← Вернуться на сайт</Link>
            )}
          </div>
        </div>
        <ScrollArea className="flex-1">
          <div className={cn("px-2 py-2", collapsed ? "px-1" : "px-2")}>
            {navSections.map((section, i) => (
              <div key={i} className="mb-4">
                {!collapsed && <h3 className="px-4 text-sm font-medium text-muted-foreground mb-1">{section.title}</h3>}
                {section.items.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                      pathname === item.href ? "bg-accent text-accent-foreground" : "transparent",
                      collapsed && "justify-center px-2"
                    )}
                    title={collapsed ? item.title : undefined}
                  >
                    {item.icon}
                    {!collapsed && <span>{item.title}</span>}
                  </Link>
                ))}
                {i < navSections.length - 1 && !collapsed && <Separator className="my-2" />}
              </div>
            ))}
          </div>
        </ScrollArea>
        <div className="border-t p-4 space-y-4">
          {!collapsed && session?.user && (
            <div className="space-y-1">
              <p className="text-sm font-medium">{session.user.name}</p>
              <p className="text-xs text-muted-foreground">{session.user.email}</p>
            </div>
          )}
          <Button
            variant="ghost"
            className={cn("w-full justify-start", collapsed && "justify-center")}
            onClick={() => signOut({ callbackUrl: "/login" })}
          >
            <LogOut size={20} className="mr-2" />
            {!collapsed && "Выйти"}
          </Button>
        </div>
      </div>
    </>
  );
}
