import { getContactsSection } from "@/actions/query";
import ContactsForm from "./components/contacts-form";
import ContactsOfficesForm from "./components/contacts-offices-form";
import ContactsSocialsForm from "./components/contacts-socials-form";
import Link from "next/link";

export default async function ContactsAdminPage() {
  const { section, offices, socials } = await getContactsSection();

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-3 lg:py-20 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Управление страницей контактов</h1>
        <p className="text-muted-foreground">Здесь вы можете управлять содержимым страницы контактов</p>
      </div>
      <div className="mb-6">
        <Link href="/admin" className="hover:text-blue-800">
          ← Вернуться в админ-панель
        </Link>
      </div>
      <div className="space-y-10">
        <div>
          <ContactsForm section={section} />
        </div>
        <div>
          <ContactsOfficesForm offices={offices} />
        </div>
        <div>
          <ContactsSocialsForm socials={socials} />
        </div>
      </div>
    </div>
  );
}
