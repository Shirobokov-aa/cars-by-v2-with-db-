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
import { createRegion, updateRegion, deleteRegion } from "@/actions/inserts";
import Image from "next/image";
import Link from "next/link";

type FormValues = {
  name: string;
  slug: string;
  description: string;
  advantages: string[];
  image?: File;
  imageBase64?: string;
};

const formSchema = z.object({
  name: z.string().min(1, "Название обязательно"),
  slug: z.string().min(1, "Slug обязателен"),
  description: z.string().optional(),
  advantages: z.array(z.string()).default([]),
  image: z.any().optional(),
  imageBase64: z.string().optional(),
});

type RegionsFormProps = {
  regions: {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    advantages: string[] | null;
    imageBase64: string;
    order: number;
  }[];
};

export function RegionsForm({ regions }: RegionsFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingRegion, setEditingRegion] = useState<number | null>(null);
  const [advantages, setAdvantages] = useState<string[]>([]);
  const [newAdvantage, setNewAdvantage] = useState("");

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      advantages: [],
      imageBase64: "",
    },
  });

  // Функция для конвертации File в base64
  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  function resetForm() {
    form.reset();
    setAdvantages([]);
    setNewAdvantage("");
    setEditingRegion(null);
    setShowForm(false);
  }

  function handleEditRegion(region: RegionsFormProps["regions"][0]) {
    setEditingRegion(region.id);
    form.reset({
      name: region.name,
      slug: region.slug,
      description: region.description || "",
      advantages: region.advantages || [],
      imageBase64: region.imageBase64,
    });
    setAdvantages(region.advantages || []);
    setShowForm(true);
  }

  function addAdvantage() {
    if (newAdvantage.trim()) {
      setAdvantages([...advantages, newAdvantage.trim()]);
      setNewAdvantage("");
    }
  }

  function removeAdvantage(index: number) {
    setAdvantages(advantages.filter((_, i) => i !== index));
  }

  async function onSubmit(data: FormValues) {
    try {
      setIsLoading(true);

      // Подготовим данные для отправки
      const regionData = {
        ...data,
        advantages: advantages,
      };

      // Удалим File объект перед отправкой в Server Action
      // Server Action не может обрабатывать File объекты, только примитивные типы
      delete regionData.image;

      let result;
      if (editingRegion) {
        result = await updateRegion(editingRegion, regionData);
      } else {
        result = await createRegion(regionData);
      }

      if (result.error) {
        toast({
          variant: "destructive",
          title: "Ошибка",
          description: result.error,
        });
        return;
      }

      toast({
        title: "Успешно",
        description: editingRegion ? "Регион обновлен" : "Регион создан",
      });
      resetForm();
    } catch (error) {
      console.error("Failed to save region:", error);
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: "Что-то пошло не так",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDeleteRegion(id: number) {
    try {
      setIsLoading(true);
      const result = await deleteRegion(id);

      if (result.error) {
        toast({
          variant: "destructive",
          title: "Ошибка",
          description: result.error,
        });
        return;
      }

      toast({
        title: "Успешно",
        description: "Регион удален",
      });
    } catch (error) {
      console.error("Failed to delete region:", error);
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: "Что-то пошло не так",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Список регионов</h3>
        <Button onClick={() => setShowForm(!showForm)} variant="outline">
          {showForm ? "Отменить" : "Добавить регион"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="name">Название</Label>
            <Input id="name" {...form.register("name")} placeholder="Введите название региона" disabled={isLoading} />
            {form.formState.errors.name && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.name.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="slug">Slug</Label>
            <Input id="slug" {...form.register("slug")} placeholder="введите-slug-региона" disabled={isLoading} />
            {form.formState.errors.slug && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.slug.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="description">Описание</Label>
            <Textarea
              id="description"
              {...form.register("description")}
              placeholder="Введите описание региона"
              disabled={isLoading}
            />
          </div>

          <div>
            <Label>Изображение</Label>
            <div className="flex items-center gap-4">
              {form.getValues("imageBase64") && (
                <div className="relative w-40 h-24">
                  <Image
                    src={form.getValues("imageBase64") || ""}
                    alt="Preview"
                    fill
                    className="object-cover rounded"
                  />
                </div>
              )}
              <Input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    try {
                      // Сохраняем файл для дальнейшей отправки
                      form.setValue("image", file);

                      // Конвертируем файл в base64 прямо здесь на клиенте
                      const base64 = await convertFileToBase64(file);
                      form.setValue("imageBase64", base64);
                    } catch (error) {
                      console.error("Error converting file to base64:", error);
                      toast({
                        variant: "destructive",
                        title: "Ошибка",
                        description: "Не удалось обработать изображение",
                      });
                    }
                  }
                }}
                disabled={isLoading}
              />
            </div>
          </div>

          <div>
            <Label>Преимущества</Label>
            <div className="flex gap-2 mb-2">
              <Input
                value={newAdvantage}
                onChange={(e) => setNewAdvantage(e.target.value)}
                placeholder="Введите преимущество"
                disabled={isLoading}
              />
              <Button type="button" onClick={addAdvantage} disabled={isLoading || !newAdvantage.trim()}>
                Добавить
              </Button>
            </div>
            <div className="space-y-2">
              {advantages.map((advantage, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span>{advantage}</span>
                  <Button
                    type="button"
                    onClick={() => removeAdvantage(index)}
                    variant="destructive"
                    size="sm"
                    disabled={isLoading}
                  >
                    Удалить
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Сохранение..." : editingRegion ? "Сохранить изменения" : "Создать"}
          </Button>
        </form>
      )}

      <div className="space-y-2">
        {regions.map((region) => (
          <div key={region.id} className="flex items-center justify-between p-4 bg-gray-50 rounded">
            <div>
              <h4 className="font-medium">{region.name}</h4>
              <p className="text-sm text-gray-500">{region.slug}</p>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => handleEditRegion(region)} variant="outline" size="sm" disabled={isLoading}>
                Редактировать
              </Button>
              <Link href={`/admin/main/regions/${region.slug}`}>
                <Button variant="outline" size="sm">
                  Контент
                </Button>
              </Link>
              <Button
                onClick={() => handleDeleteRegion(region.id)}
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
