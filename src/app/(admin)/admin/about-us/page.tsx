import { getAboutSection } from "@/actions/query";
import AboutForm from "./components/about-form";
import AboutContentForm from "./components/about-content-form";
import AboutFeaturesForm from "./components/about-features-form";
import Link from "next/link";

export default async function AboutUsAdminPage() {
  const { section, content, features } = await getAboutSection();

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Управление страницей о компании</h1>
        <p className="text-muted-foreground">Здесь вы можете управлять содержимым страницы</p>
      </div>
      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
      <div className="space-y-10">
        <div>
          <AboutForm section={section} />
        </div>
        <div>
          <AboutContentForm content={content} />
        </div>
        <div>
          <AboutFeaturesForm features={features} />
        </div>
      </div>
    </div>
  );
}
