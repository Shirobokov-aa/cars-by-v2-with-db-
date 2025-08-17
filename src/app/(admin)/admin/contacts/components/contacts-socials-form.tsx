"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { createContactsSocial, updateContactsSocial, deleteContactsSocial } from "@/actions/inserts";

const formSchema = z.object({
  name: z.string().min(1, "Название обязательно"),
  url: z.string().url("Введите корректный URL"),
  icon: z.string().min(1, "Иконка обязательна"),
  order: z.number().optional(),
});

type FormValues = z.infer<typeof formSchema>;

type ContactsSocial = {
  id: number;
  name: string;
  url: string;
  icon: string;
  order: number;
};

export default function ContactsSocialsForm({ socials }: { socials: ContactsSocial[] }) {
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingSocial, setEditingSocial] = useState<number | undefined>();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      url: "",
      icon: "",
      order: 0,
    }
  });

  function resetForm() {
    form.reset();
    setEditingSocial(undefined);
    setShowForm(false);
  }

  function handleEdit(social: ContactsSocial) {
    setEditingSocial(social.id);
    form.reset({
      name: social.name,
      url: social.url,
      icon: social.icon,
      order: social.order,
    });
    setShowForm(true);
  }

  async function onSubmit(data: FormValues) {
    try {
      setIsLoading(true);
      const result = editingSocial
        ? await updateContactsSocial(editingSocial, data)
        : await createContactsSocial(data);

      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: "Успешно!",
        description: editingSocial ? "Соцсеть обновлена" : "Соцсеть создана",
      });
      resetForm();
    } catch (error) {
      console.error("Failed to save social:", error);
      toast({
        variant: "destructive",
        title: "Ошибка!",
        description: "Не удалось сохранить соцсеть",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDelete(id: number) {
    try {
      setIsLoading(true);
      const result = await deleteContactsSocial(id);

      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: "Успешно!",
        description: "Соцсеть удалена",
      });
    } catch (error) {
      console.error("Failed to delete social:", error);
      toast({
        variant: "destructive",
        title: "Ошибка!",
        description: "Не удалось удалить соцсеть",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Социальные сети</h3>
        <Button onClick={() => setShowForm(!showForm)} variant="outline">
          {showForm ? 'Отменить' : 'Добавить соцсеть'}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label>Название</Label>
            <Input
              {...form.register("name")}
              placeholder="Например: Telegram"
              disabled={isLoading}
            />
          </div>

          <div>
            <Label>URL</Label>
            <Input
              {...form.register("url")}
              placeholder="https://t.me/example"
              disabled={isLoading}
            />
          </div>

          <div>
            <Label>Иконка</Label>
            <Input
              {...form.register("icon")}
              placeholder="telegram"
              disabled={isLoading}
            />
          </div>

          <div>
            <Label>Порядок</Label>
            <Input
              type="number"
              {...form.register("order", { valueAsNumber: true })}
              placeholder="Введите порядковый номер"
              disabled={isLoading}
            />
          </div>

          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Сохранение..." : (editingSocial ? "Сохранить изменения" : "Создать")}
          </Button>
        </form>
      )}

      <div className="space-y-2">
        {socials.map((social) => (
          <div key={social.id} className="flex items-center justify-between p-4 bg-gray-50 rounded">
            <div>
              <p className="font-medium">{social.name}</p>
              <p className="text-sm text-gray-500">{social.url}</p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => handleEdit(social)}
                variant="outline"
                size="sm"
                disabled={isLoading}
              >
                Редактировать
              </Button>
              <Button
                onClick={() => handleDelete(social.id)}
                variant="destructive"
                size="sm"
                disabled={isLoading}
              >
                Удалить
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
