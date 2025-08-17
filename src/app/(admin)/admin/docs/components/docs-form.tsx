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
import { createDocsSection, updateDocsSection } from "@/actions/inserts";

const formSchema = z.object({
  title: z.string().min(1, "Заголовок обязателен"),
  description: z.string().min(1, "Описание обязательно"),
});

type FormValues = z.infer<typeof formSchema>;

type DocsFormProps = {
  section: {
    id: number;
    title: string;
    description: string;
    createdAt: Date | null;
    updatedAt: Date | null;
  } | null;
};

export default function DocsForm({ section }: DocsFormProps) {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: section?.title || "",
      description: section?.description || "",
    },
  });

  async function onSubmit(data: FormValues) {
    try {
      setIsLoading(true);
      const result = section
        ? await updateDocsSection(section.id, data)
        : await createDocsSection(data);

      if (result.error) {
        toast({
          variant: "destructive",
          title: "Ошибка",
          description: result.error
        });
        return;
      }

      toast({
        title: "Успешно",
        description: section ? "Информация обновлена" : "Информация создана"
      });
    } catch (error) {
      console.error('Failed to save section:', error);
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: "Что-то пошло не так"
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">Основная информация</h2>
        <p className="text-muted-foreground">Управление основным содержимым страницы</p>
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

        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Сохранение..." : (section ? "Сохранить изменения" : "Создать")}
        </Button>
      </form>
    </div>
  );
}
