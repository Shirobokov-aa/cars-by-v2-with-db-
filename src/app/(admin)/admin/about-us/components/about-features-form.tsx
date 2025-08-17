"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { createAboutFeature, updateAboutFeature, deleteAboutFeature } from "@/actions/inserts";

const formSchema = z.object({
  content: z.string().min(1, "Текст обязателен"),
  order: z.number().optional(),
});

type FormValues = z.infer<typeof formSchema>;

type AboutFeature = {
  id: number;
  content: string;
  order: number;
};

export default function AboutFeaturesForm({ features }: { features: AboutFeature[] }) {
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingFeature, setEditingFeature] = useState<number | undefined>();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: "",
      order: 0,
    }
  });

  async function onSubmit(data: FormValues) {
    try {
      setIsLoading(true);
      const result = editingFeature
        ? await updateAboutFeature(editingFeature, data)
        : await createAboutFeature(data);

      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: "Успешно!",
        description: editingFeature ? "Особенность обновлена" : "Особенность создана",
      });
      resetForm();
    } catch (error) {
      console.error("Failed to save feature:", error);
      toast({
        variant: "destructive",
        title: "Ошибка!",
        description: "Не удалось сохранить особенность",
      });
    } finally {
      setIsLoading(false);
    }
  }

  function resetForm() {
    form.reset();
    setEditingFeature(undefined);
    setShowForm(false);
  }

  function handleEdit(feature: AboutFeature) {
    setEditingFeature(feature.id);
    form.reset({
      content: feature.content,
      order: feature.order,
    });
    setShowForm(true);
  }

  async function handleDelete(id: number) {
    try {
      setIsLoading(true);
      const result = await deleteAboutFeature(id);

      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: "Успешно!",
        description: "Особенность удалена",
      });
    } catch (error) {
      console.error("Failed to delete feature:", error);
      toast({
        variant: "destructive",
        title: "Ошибка!",
        description: "Не удалось удалить особенность",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Особенности компании</h3>
        <Button onClick={() => setShowForm(!showForm)} variant="outline">
          {showForm ? 'Отменить' : 'Добавить особенность'}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label>Текст особенности</Label>
            <Input
              {...form.register("content")}
              placeholder="Введите текст особенности"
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
            {isLoading ? "Сохранение..." : (editingFeature ? "Сохранить изменения" : "Создать")}
          </Button>
        </form>
      )}

      <div className="space-y-2">
        {features.map((feature) => (
          <div key={feature.id} className="flex items-center justify-between p-4 bg-gray-50 rounded">
            <p className="text-sm">{feature.content}</p>
            <div className="flex gap-2">
              <Button
                onClick={() => handleEdit(feature)}
                variant="outline"
                size="sm"
                disabled={isLoading}
              >
                Редактировать
              </Button>
              <Button
                onClick={() => handleDelete(feature.id)}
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
