import { getAboutSection } from "@/actions/query";
import { AboutForm } from "./components/about-form";
import Link from "next/link";

export default async function AboutPage() {
  const { section: aboutData } = await getAboutSection();

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10 hidden">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Редактирование секции &quot;О нас&quot;</h1>
        <p className="text-muted-foreground">
          Здесь вы можете изменить содержимое секции &quot;О нас&quot; на главной странице
        </p>
      </div>

      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>

      <AboutForm initialData={aboutData || null} />
    </div>
  );
}
