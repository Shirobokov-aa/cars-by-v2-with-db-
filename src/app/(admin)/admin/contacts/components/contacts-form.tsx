"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { createContactsSection, updateContactsSection } from "@/actions/inserts";

const formSchema = z.object({
  title: z.string().min(1, "Заголовок обязателен"),
  description: z.string().min(1, "Описание обязательно"),
  phone: z.string().min(1, "Телефон обязателен"),
  email: z.string().email("Введите корректный email"),
});

type FormValues = z.infer<typeof formSchema>;

type ContactsFormProps = {
  section: {
    id: number;
    title: string;
    description: string;
    phone: string;
    email: string;
    createdAt: Date | null;
    updatedAt: Date | null;
  } | null | undefined;
};

export default function ContactsForm({ section }: ContactsFormProps) {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: section?.title || "",
      description: section?.description || "",
      phone: section?.phone || "",
      email: section?.email || "",
    },
  });

  async function onSubmit(data: FormValues) {
    try {
      setIsLoading(true);
      const result = section
        ? await updateContactsSection(section.id, data)
        : await createContactsSection(data);

      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: "Успешно!",
        description: section ? "Данные обновлены" : "Данные сохранены",
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Ошибка!",
        description: "Не удалось сохранить данные",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">Основная информация</h2>
        <p className="text-muted-foreground">Управление основной информацией страницы контактов</p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label>Заголовок</Label>
          <Input
            {...form.register("title")}
            placeholder="Заголовок"
            disabled={isLoading}
          />
        </div>

        <div>
          <Label>Описание</Label>
          <Textarea
            {...form.register("description")}
            placeholder="Описание"
            disabled={isLoading}
          />
        </div>

        <div>
          <Label>Телефон</Label>
          <Input
            {...form.register("phone")}
            placeholder="+7 (XXX) XXX-XX-XX"
            disabled={isLoading}
          />
        </div>

        <div>
          <Label>Email</Label>
          <Input
            {...form.register("email")}
            placeholder="example@domain.com"
            disabled={isLoading}
          />
        </div>

        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Сохранение..." : (section ? "Сохранить изменения" : "Создать")}
        </Button>
      </form>
    </div>
  );
}
